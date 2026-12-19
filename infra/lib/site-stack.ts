import * as path from "node:path";
import {
  CfnOutput,
  Duration,
  RemovalPolicy,
  Stack,
  type StackProps,
  Validations,
} from "aws-cdk-lib";
import type * as acm from "aws-cdk-lib/aws-certificatemanager";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";
import * as origins from "aws-cdk-lib/aws-cloudfront-origins";
import * as route53 from "aws-cdk-lib/aws-route53";
import * as targets from "aws-cdk-lib/aws-route53-targets";
import * as s3 from "aws-cdk-lib/aws-s3";
import type { Construct } from "constructs";
import type { SiteDomain } from "./certificate-stack";

/** Path the 404 page is exported to (`src/app/[locale]/introuvable`). */
export const NOT_FOUND_PAGE = "/fr/introuvable.html";

/**
 * The Glyphes site: a Next.js static export in a private S3 bucket behind
 * CloudFront.
 *
 * - `SiteBucket` holds the build output (`out/`). It is filled by the deploy
 *   workflow (`aws s3 sync`), not by CDK, so infrastructure and content deploy
 *   independently. Its content is disposable: it is rebuilt from git.
 * - `DownloadsBucket` holds the PDFs, served at `/telechargements/*`. They are
 *   not in git; upload them once by hand (see infra/README.md). Retained if the
 *   stack is deleted.
 * - A CloudFront Function does the locale routing and redirects that
 *   next-intl's middleware would do on a server (functions/routing.js).
 * - The distribution answers on the custom domain, with the certificate from
 *   CertificateStack (us-east-1), and A/AAAA alias records in the hosted zone.
 */
export interface SiteStackProps extends StackProps {
  readonly domain: SiteDomain;
  /** Certificate for `domain.name`, from us-east-1 (CertificateStack). */
  readonly certificate: acm.ICertificate;
}

export class SiteStack extends Stack {
  readonly siteBucket: s3.Bucket;
  readonly downloadsBucket: s3.Bucket;
  readonly distribution: cloudfront.Distribution;

  constructor(scope: Construct, id: string, props: SiteStackProps) {
    super(scope, id, { ...props, crossRegionReferences: true });

    this.siteBucket = new s3.Bucket(this, "SiteBucket", {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    this.downloadsBucket = new s3.Bucket(this, "DownloadsBucket", {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      versioned: true,
      removalPolicy: RemovalPolicy.RETAIN,
    });

    const routing = new cloudfront.Function(this, "Routing", {
      comment: "Locale routing and redirects for the Next.js static export",
      runtime: cloudfront.FunctionRuntime.JS_2_0,
      code: cloudfront.FunctionCode.fromFile({
        filePath: path.join(__dirname, "..", "functions", "routing.js"),
      }),
    });

    // What next.config.ts `headers()` did before the static export.
    const securityHeaders = new cloudfront.ResponseHeadersPolicy(
      this,
      "SecurityHeaders",
      {
        comment: "Glyphes security headers",
        securityHeadersBehavior: {
          contentTypeOptions: { override: true },
          frameOptions: {
            frameOption: cloudfront.HeadersFrameOption.DENY,
            override: true,
          },
          referrerPolicy: {
            referrerPolicy:
              cloudfront.HeadersReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN,
            override: true,
          },
          strictTransportSecurity: {
            accessControlMaxAge: Duration.days(730),
            includeSubdomains: true,
            override: true,
          },
        },
      },
    );

    // Cache times come from the objects' Cache-Control, set by the deploy
    // workflow: hashed assets for a year, HTML for a year at the edge only
    // (each deploy invalidates the distribution).
    this.distribution = new cloudfront.Distribution(this, "Distribution", {
      comment: "Glyphes site",
      domainNames: [props.domain.name],
      certificate: props.certificate,
      minimumProtocolVersion: cloudfront.SecurityPolicyProtocol.TLS_V1_2_2021,
      priceClass: cloudfront.PriceClass.PRICE_CLASS_100,
      httpVersion: cloudfront.HttpVersion.HTTP2_AND_3,
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(this.siteBucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        responseHeadersPolicy: securityHeaders,
        functionAssociations: [
          {
            function: routing,
            eventType: cloudfront.FunctionEventType.VIEWER_REQUEST,
          },
        ],
      },
      additionalBehaviors: {
        "/telechargements/*": {
          origin: origins.S3BucketOrigin.withOriginAccessControl(
            this.downloadsBucket,
          ),
          viewerProtocolPolicy:
            cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
          responseHeadersPolicy: securityHeaders,
        },
      },
      // S3 answers 403 for missing keys (the origin cannot list the bucket).
      errorResponses: [403, 404].map((httpStatus) => ({
        httpStatus,
        responseHttpStatus: 404,
        responsePagePath: NOT_FOUND_PAGE,
        ttl: Duration.minutes(5),
      })),
    });

    const zone = route53.HostedZone.fromHostedZoneAttributes(this, "Zone", {
      hostedZoneId: props.domain.hostedZoneId,
      zoneName: props.domain.zoneName,
    });
    const alias = route53.RecordTarget.fromAlias(
      new targets.CloudFrontTarget(this.distribution),
    );
    new route53.ARecord(this, "AliasIPv4", {
      zone,
      recordName: props.domain.name,
      target: alias,
    });
    new route53.AaaaRecord(this, "AliasIPv6", {
      zone,
      recordName: props.domain.name,
      target: alias,
    });

    new CfnOutput(this, "SiteUrl", {
      value: `https://${props.domain.name}`,
    });
    new CfnOutput(this, "CloudFrontUrl", {
      value: `https://${this.distribution.distributionDomainName}`,
    });
    new CfnOutput(this, "DistributionId", {
      value: this.distribution.distributionId,
    });
    new CfnOutput(this, "SiteBucketName", {
      value: this.siteBucket.bucketName,
    });
    new CfnOutput(this, "DownloadsBucketName", {
      value: this.downloadsBucket.bucketName,
    });

    for (const bucket of [this.siteBucket, this.downloadsBucket]) {
      Validations.of(bucket).acknowledge({
        id: "AwsSolutions-S1",
        reason:
          "Public static content behind CloudFront; access logs not needed at this traffic level.",
      });
    }
    Validations.of(this.distribution).acknowledge(
      {
        id: "AwsSolutions-CFR1",
        reason: "The site is meant to be reachable from every country.",
      },
      {
        id: "AwsSolutions-CFR2",
        reason:
          "Static, read-only content with no forms or APIs behind CloudFront; WAF cost not justified yet.",
      },
      {
        id: "AwsSolutions-CFR3",
        reason: "Access logging not needed at this traffic level.",
      },
    );
  }
}
