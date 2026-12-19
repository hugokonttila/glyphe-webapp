import { CfnOutput, Stack, type StackProps } from "aws-cdk-lib";
import * as acm from "aws-cdk-lib/aws-certificatemanager";
import * as route53 from "aws-cdk-lib/aws-route53";
import type { Construct } from "constructs";

/** The site's domain and the Route 53 public hosted zone that serves it. */
export interface SiteDomain {
  /** e.g. `glyphe.taskeli.fi` */
  readonly name: string;
  readonly hostedZoneId: string;
  /** Name of the hosted zone; the domain itself or a parent of it. */
  readonly zoneName: string;
}

export interface CertificateStackProps extends StackProps {
  readonly domain: SiteDomain;
}

/**
 * The TLS certificate for the site's domain. CloudFront only accepts
 * certificates from us-east-1, so this stack lives there while the rest of the
 * site stays in eu-west-3; SiteStack reads the ARN through CDK cross-region
 * references.
 *
 * Validated through DNS records that CloudFormation creates in the hosted zone
 * (same account), and renewed automatically by ACM.
 */
export class CertificateStack extends Stack {
  readonly certificate: acm.Certificate;

  constructor(scope: Construct, id: string, props: CertificateStackProps) {
    super(scope, id, { ...props, crossRegionReferences: true });

    const zone = route53.HostedZone.fromHostedZoneAttributes(this, "Zone", {
      hostedZoneId: props.domain.hostedZoneId,
      zoneName: props.domain.zoneName,
    });

    this.certificate = new acm.Certificate(this, "Certificate", {
      domainName: props.domain.name,
      validation: acm.CertificateValidation.fromDns(zone),
    });

    new CfnOutput(this, "CertificateArn", {
      value: this.certificate.certificateArn,
    });
  }
}
