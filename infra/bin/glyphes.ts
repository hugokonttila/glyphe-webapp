#!/usr/bin/env node
import { App, Tags, Validations } from "aws-cdk-lib";
import { AwsSolutionsChecks } from "cdk-nag";
import { CertificateStack, type SiteDomain } from "../lib/certificate-stack";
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

// Temporary MVP domain, delegated from taskeli.fi to a hosted zone in this
// account. Changing it later replaces the certificate and the DNS records.
const domain: SiteDomain = {
  name: "glyphe.taskeli.fi",
  zoneName: "glyphe.taskeli.fi",
  hostedZoneId: "Z00239298FBVLQLIRXJ",
};

// CloudFront only accepts certificates from us-east-1.
const certificate = new CertificateStack(app, "GlyphesCertificate", {
  env: { account: env.account, region: "us-east-1" },
  description: `Glyphes: TLS certificate for ${domain.name} (CloudFront)`,
  domain,
});

const site = new SiteStack(app, "GlyphesSite", {
  env,
  description: "Glyphes marketing site: S3 + CloudFront static hosting",
  terminationProtection: true,
  domain,
  certificate: certificate.certificate,
});

new GithubDeployStack(app, "GlyphesGithubDeploy", {
  env,
  description: "Glyphes: IAM role for GitHub Actions deploys (OIDC)",
  repository: {
    owner: "hugokonttila",
    ownerId: 22716866,
    name: "glyphe-webapp",
    id: 1502131135,
  },
  githubEnvironment: "production",
  site,
  existingOidcProviderArn: app.node.tryGetContext("githubOidcProviderArn"),
});

Tags.of(app).add("project", "glyphes");
Validations.of(app).addPlugins(new AwsSolutionsChecks(app, { verbose: true }));
