import { describe, it } from "node:test";
import { App } from "aws-cdk-lib";
import { Match, Template } from "aws-cdk-lib/assertions";
import { CertificateStack, type SiteDomain } from "../lib/certificate-stack";
import { GithubDeployStack } from "../lib/github-deploy-stack";
import { NOT_FOUND_PAGE, SiteStack } from "../lib/site-stack";

const env = { account: "111111111111", region: "eu-west-3" };
const domain: SiteDomain = {
  name: "glyphe.example.fi",
  zoneName: "glyphe.example.fi",
  hostedZoneId: "Z0000000000000000000",
};

function synth() {
  const app = new App();
  const certificate = new CertificateStack(app, "Certificate", {
    env: { ...env, region: "us-east-1" },
    domain,
  });
  const site = new SiteStack(app, "Site", {
    env,
    domain,
    certificate: certificate.certificate,
  });
  const deploy = new GithubDeployStack(app, "Deploy", {
    env,
    repository: { owner: "owner", ownerId: 11, name: "repo", id: 22 },
    githubEnvironment: "production",
    site,
  });
  return {
    certificate: Template.fromStack(certificate),
    site: Template.fromStack(site),
    deploy: Template.fromStack(deploy),
  };
}

describe("SiteStack", () => {
  const { site } = synth();

  it("keeps both buckets private", () => {
    site.resourcePropertiesCountIs(
      "AWS::S3::Bucket",
      {
        PublicAccessBlockConfiguration: {
          BlockPublicAcls: true,
          BlockPublicPolicy: true,
          IgnorePublicAcls: true,
          RestrictPublicBuckets: true,
        },
      },
      2,
    );
    site.resourceCountIs("AWS::CloudFront::OriginAccessControl", 2);
  });

  it("retains the PDFs bucket", () => {
    site.hasResource("AWS::S3::Bucket", {
      DeletionPolicy: "Retain",
      Properties: Match.objectLike({
        VersioningConfiguration: { Status: "Enabled" },
      }),
    });
  });

  it("routes requests through the CloudFront Function and serves the 404 page", () => {
    site.hasResourceProperties("AWS::CloudFront::Function", {
      FunctionConfig: Match.objectLike({ Runtime: "cloudfront-js-2.0" }),
    });
    site.hasResourceProperties("AWS::CloudFront::Distribution", {
      DistributionConfig: Match.objectLike({
        DefaultCacheBehavior: Match.objectLike({
          ViewerProtocolPolicy: "redirect-to-https",
          FunctionAssociations: [
            Match.objectLike({ EventType: "viewer-request" }),
          ],
        }),
        CacheBehaviors: [
          Match.objectLike({ PathPattern: "/telechargements/*" }),
        ],
        CustomErrorResponses: [
          Match.objectLike({
            ErrorCode: 403,
            ResponseCode: 404,
            ResponsePagePath: NOT_FOUND_PAGE,
          }),
          Match.objectLike({
            ErrorCode: 404,
            ResponseCode: 404,
            ResponsePagePath: NOT_FOUND_PAGE,
          }),
        ],
      }),
    });
  });
});

describe("Custom domain", () => {
  const { certificate, site } = synth();

  it("issues a DNS-validated certificate for the domain", () => {
    certificate.hasResourceProperties("AWS::CertificateManager::Certificate", {
      DomainName: domain.name,
      ValidationMethod: "DNS",
      DomainValidationOptions: [
        { DomainName: domain.name, HostedZoneId: domain.hostedZoneId },
      ],
    });
  });

  it("serves the domain over TLS 1.2+", () => {
    site.hasResourceProperties("AWS::CloudFront::Distribution", {
      DistributionConfig: Match.objectLike({
        Aliases: [domain.name],
        ViewerCertificate: Match.objectLike({
          MinimumProtocolVersion: "TLSv1.2_2021",
          SslSupportMethod: "sni-only",
        }),
      }),
    });
  });

  it("points IPv4 and IPv6 alias records at the distribution", () => {
    for (const Type of ["A", "AAAA"]) {
      site.hasResourceProperties("AWS::Route53::RecordSet", {
        Name: `${domain.name}.`,
        Type,
        HostedZoneId: domain.hostedZoneId,
        AliasTarget: Match.objectLike({
          DNSName: {
            "Fn::GetAtt": [
              Match.stringLikeRegexp("^Distribution"),
              "DomainName",
            ],
          },
        }),
      });
    }
  });
});

describe("GithubDeployStack", () => {
  const { deploy } = synth();

  // GitHub's immutable subject format: owner and repository IDs, so a
  // recreated repository with the same name does not match.
  it("only trusts the production environment of the repository", () => {
    deploy.hasResourceProperties("AWS::IAM::Role", {
      AssumeRolePolicyDocument: Match.objectLike({
        Statement: [
          Match.objectLike({
            Action: "sts:AssumeRoleWithWebIdentity",
            Condition: {
              StringEquals: {
                "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
                "token.actions.githubusercontent.com:sub":
                  "repo:owner@11/repo@22:environment:production",
              },
            },
          }),
        ],
      }),
    });
  });

  it("creates the GitHub OIDC provider without a custom resource", () => {
    deploy.resourceCountIs("AWS::IAM::OIDCProvider", 1);
    deploy.resourceCountIs("AWS::Lambda::Function", 0);
  });
});
