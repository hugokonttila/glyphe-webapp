# Infrastructure (AWS CDK)

The site is a Next.js **static export** served from a private S3 bucket behind CloudFront. There is no server and no Lambda.

```
GitHub Actions ──▶ cdk deploy GlyphesSite ──▶ CloudFormation
       │
       └─▶ npm run build ─▶ out/ ─▶ aws s3 sync ─▶ SiteBucket ◀──┐
                                                               │ OAC
visitor ──▶ glyphe.taskeli.fi (Route 53 alias)
        ──▶ CloudFront ── CloudFront Function (routing.js) ─────┤
                └── /telechargements/* ─────────▶ DownloadsBucket (PDFs)
```

| Stack | What it holds | Deployed by |
|---|---|---|
| `GlyphesCertificate` (us-east-1) | TLS certificate for the domain, DNS-validated in the hosted zone. CloudFront only accepts certificates from us-east-1. | By hand, rarely changes |
| `GlyphesSite` | Site bucket, downloads bucket (retained), CloudFront distribution on the domain, routing function, security headers policy, A/AAAA alias records | GitHub Actions on every push to `main` (and by hand) |
| `GlyphesGithubDeploy` | GitHub OIDC provider and the deploy role | By hand only, so a workflow can't widen its own permissions |

- **Account and region:** `302659309046` in `eu-west-3` (Paris), pinned in [`bin/glyphes.ts`](bin/glyphes.ts). A deploy with credentials for any other account fails. CloudFront itself is global. Override with `-c account=…` / `-c region=…`.
- **Domain:** `glyphe.taskeli.fi` (temporary MVP domain), served by the public hosted zone `Z00239298FBVLQLIRXJ` in this account, which `taskeli.fi` delegates to. Set in [`bin/glyphes.ts`](bin/glyphes.ts). Changing it replaces the certificate and the DNS records. TLS 1.2 minimum.
- **Routing:** [`functions/routing.js`](functions/routing.js) does what next-intl's middleware did. French has no URL prefix and English is under `/en`. `/fr/…` and trailing slashes redirect. `/aventures` goes to the only adventure. Missing paths get the French 404 page with a 404 status.
- **Tests:** [`test/`](test). `npm run preview` at the repo root serves `out/` through the same function, so you can check the export locally.
- **cdk-nag (AwsSolutions):** runs on every synth and fails it on new findings. The accepted findings are acknowledged in code, with reasons: access logs, WAF and geo restriction.

## One-time setup

Run these with credentials for the target account (`aws login`), from `infra/`. Values in `<…>` are outputs printed by the previous step (also in `cdk-outputs.json`).

```sh
npm ci

# 1. Bootstrap CDK in both regions (once per account and region)
npx cdk bootstrap aws://302659309046/eu-west-3 aws://302659309046/us-east-1

# 2. Create everything: the certificate (us-east-1) first, then the site and the
#    deploy role. Certificate validation usually takes a few minutes.
#    If the account already has a GitHub OIDC provider (only one per account
#    is allowed), add:
#    -c githubOidcProviderArn=arn:aws:iam::302659309046:oidc-provider/token.actions.githubusercontent.com
npx cdk deploy GlyphesCertificate GlyphesSite GlyphesGithubDeploy --outputs-file cdk-outputs.json

# 3. Upload the PDFs (not in git) to the downloads bucket
aws s3 sync ../public/telechargements "s3://<DownloadsBucketName>/telechargements/"
```

Then, on GitHub (repository settings):

1. Create a **`main`** branch. Deploys run on pushes to it.
2. **Environments → New environment → `production`**. Under *Deployment branches and tags*, choose *Selected branches and tags* and add `main`.
   **This restriction is what limits deploys to `main`.** The AWS role trusts any job that runs in the `production` environment.
   The trust uses GitHub's immutable OIDC subject, `repo:hugokonttila@22716866/glyphe-webapp@1502131135:environment:production` (owner and repository IDs), so a repository recreated under the same name can't deploy. Check it with `GET /repos/hugokonttila/glyphe-webapp/actions/oidc/customization/sub`.
3. **Secrets and variables → Actions → Variables**:
   - `AWS_DEPLOY_ROLE_ARN`: the `DeployRoleArn` output of `GlyphesGithubDeploy`
   - `AWS_REGION`: `eu-west-3`
   - `SITE_URL` (optional): overrides the site URL used for canonical URLs and the sitemap. By default it comes from the stack (`https://glyphe.taskeli.fi`).

## Deploying

- **Automatically:** push to `main`. The *Deploy* workflow runs the CI checks, then:
  1. runs `cdk deploy GlyphesSite --exclusively` (the certificate and role stacks are left alone);
  2. builds with the site URL;
  3. uploads with [`scripts/upload-site.sh`](../scripts/upload-site.sh);
  4. invalidates CloudFront.

  The run summary links to the site.
- **By hand**, from the repo root (Git Bash):

  ```sh
  NEXT_PUBLIC_SITE_URL=<SiteUrl> npm run build
  scripts/upload-site.sh <SiteBucketName> <DistributionId>
  ```

Pull requests run the *CI* workflow:
- site: Biome, type check, build;
- infra: type check, tests, synth with cdk-nag.

## Costs

At launch traffic this stays inside the always-free tiers:
- CloudFront: 1 TB and 10M requests a month.
- S3: a few hundred MB. The site is about 30 MB per deploy and the PDFs about 50 MB.
- CloudFront Function invocations: 2M a month free.
- Invalidations: `/*` counts as one path, and 1,000 a month are free.

Expect about $0.50 a month: the Route 53 hosted zone. The ACM certificate is free.

## Later

- **Final domain:** change `domain` in [`bin/glyphes.ts`](bin/glyphes.ts), deploy `GlyphesCertificate` then `GlyphesSite` by hand. To keep the old URL working, add it as a second name on the certificate and distribution, plus a redirect in the routing function.
- **Content-Security-Policy:** add it to the response headers policy once the newsletter provider is known (it needs a `form-action` entry).
- **`cdk diff` on pull requests:** this needs a separate read-only role trusted for `pull_request` events.

## Removing

`GlyphesSite` has termination protection on. Turn it off in the CloudFormation console first. The downloads bucket is retained on purpose. Empty and delete it by hand if you really want it gone.
