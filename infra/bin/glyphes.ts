#!/usr/bin/env node
import { App, Tags, Validations } from "aws-cdk-lib";
import { AwsSolutionsChecks } from "cdk-nag";
import { GithubDeployStack } from "../lib/github-deploy-stack";
import { SiteStack } from "../lib/site-stack";

const app = new App();

// The dedicated Glyphes AWS account. Pinned so that a deploy with credentials
// for another account fails instead of creating the site there.
// Overridable with `-c account=...` / `-c region=...`.
const env = {
  account: app.node.tryGetContext("account") ?? "302659309046",
  region: app.node.tryGetContext("region") ?? "eu-west-3",
};

const site = new SiteStack(app, "GlyphesSite", {
  env,
  description: "Glyphes marketing site: S3 + CloudFront static hosting",
  terminationProtection: true,
});

new GithubDeployStack(app, "GlyphesGithubDeploy", {
  env,
  description: "Glyphes: IAM role for GitHub Actions deploys (OIDC)",
  repository: "hugokonttila/glyphe-webapp",
  githubEnvironment: "production",
  site,
  existingOidcProviderArn: app.node.tryGetContext("githubOidcProviderArn"),
});

Tags.of(app).add("project", "glyphes");
Validations.of(app).addPlugins(new AwsSolutionsChecks(app, { verbose: true }));
