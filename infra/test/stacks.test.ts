import { describe, it } from "node:test";
import { App } from "aws-cdk-lib";
import { Match, Template } from "aws-cdk-lib/assertions";
import { GithubDeployStack } from "../lib/github-deploy-stack";
import { NOT_FOUND_PAGE, SiteStack } from "../lib/site-stack";

const env = { account: "111111111111", region: "eu-west-3" };

function synth() {
  const app = new App();
  const site = new SiteStack(app, "Site", { env });
  const deploy = new GithubDeployStack(app, "Deploy", {
    env,
    repository: "owner/repo",
    githubEnvironment: "production",
    site,
  });
  return {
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

describe("GithubDeployStack", () => {
  const { deploy } = synth();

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
                  "repo:owner/repo:environment:production",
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
