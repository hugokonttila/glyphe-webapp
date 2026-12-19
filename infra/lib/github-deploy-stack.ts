import {
  CfnOutput,
  Duration,
  Stack,
  type StackProps,
  Validations,
} from "aws-cdk-lib";
import * as iam from "aws-cdk-lib/aws-iam";
import type { Construct } from "constructs";
import type { SiteStack } from "./site-stack";

const GITHUB_OIDC_URL = "https://token.actions.githubusercontent.com";
const GITHUB_OIDC_HOST = "token.actions.githubusercontent.com";

export interface GithubDeployStackProps extends StackProps {
  /** `owner/name` of the GitHub repository allowed to deploy. */
  readonly repository: string;
  /** GitHub environment the deploy job runs in; only that job can assume the role. */
  readonly githubEnvironment: string;
  readonly site: SiteStack;
  /**
   * ARN of an existing GitHub OIDC provider. An AWS account can only have one
   * provider per URL: pass this if the account already has one.
   */
  readonly existingOidcProviderArn?: string;
  /** Qualifier of the CDK bootstrap stack. */
  readonly bootstrapQualifier?: string;
}

/**
 * The IAM role GitHub Actions assumes (OIDC, no stored keys) to deploy the site:
 * run `cdk deploy` for the site stack through the CDK bootstrap roles, upload
 * the build to the site bucket and invalidate CloudFront.
 *
 * Deployed by hand (`npx cdk deploy GlyphesGithubDeploy`), never by the
 * pipeline itself, so a workflow cannot widen its own permissions.
 */
export class GithubDeployStack extends Stack {
  readonly role: iam.Role;

  constructor(scope: Construct, id: string, props: GithubDeployStackProps) {
    super(scope, id, props);

    const providerArn =
      props.existingOidcProviderArn ??
      new iam.OidcProviderNative(this, "GithubOidcProvider", {
        url: GITHUB_OIDC_URL,
        clientIds: ["sts.amazonaws.com"],
      }).oidcProviderArn;

    this.role = new iam.Role(this, "DeployRole", {
      description: `GitHub Actions deploy role for ${props.repository}`,
      maxSessionDuration: Duration.hours(1),
      assumedBy: new iam.WebIdentityPrincipal(providerArn, {
        StringEquals: {
          [`${GITHUB_OIDC_HOST}:aud`]: "sts.amazonaws.com",
          [`${GITHUB_OIDC_HOST}:sub`]: `repo:${props.repository}:environment:${props.githubEnvironment}`,
        },
      }),
    });

    // `cdk deploy` from CI: CloudFormation changes go through the bootstrap
    // roles, not through this role's own permissions.
    const qualifier = props.bootstrapQualifier ?? "hnb659fds";
    this.role.addToPolicy(
      new iam.PolicyStatement({
        actions: ["sts:AssumeRole"],
        resources: [
          `arn:${this.partition}:iam::${this.account}:role/cdk-${qualifier}-*-${this.account}-${this.region}`,
        ],
      }),
    );

    // Upload the static export.
    props.site.siteBucket.grantReadWrite(this.role);
    props.site.siteBucket.grantDelete(this.role);

    // Invalidate the cache after an upload.
    this.role.addToPolicy(
      new iam.PolicyStatement({
        actions: [
          "cloudfront:CreateInvalidation",
          "cloudfront:GetInvalidation",
        ],
        resources: [props.site.distribution.distributionArn],
      }),
    );

    new CfnOutput(this, "DeployRoleArn", {
      value: this.role.roleArn,
      description:
        "Set as the AWS_DEPLOY_ROLE_ARN variable of the GitHub repository",
    });

    Validations.of(this.role).acknowledge({
      id: "AwsSolutions-IAM5",
      reason:
        "Wildcards are limited to the CDK bootstrap roles of this account/region and to objects of the site bucket.",
    });
  }
}
