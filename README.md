# School Information and Resource Portal

A static, multi-page school portal for sharing school information, announcements, and learning materials. It is built with React and Vite, and is hosted on AWS using a private S3 bucket behind CloudFront.

## What the application includes

- **Home**: portal landing page.
- **Announcements**: school notices grouped by category.
- **Resources**: downloadable learning materials in PDF, DOCX, and PPTX formats.
- **About** and **Contact** pages.
- Client-side navigation through React Router.

Announcement and resource entries are currently maintained as JavaScript data in `src/data/`. Downloadable files are stored in `public/resources/` and copied into the production build.

## Technology

- React 19 and React DOM
- Vite 8 with the React plugin
- React Router 7
- Vitest, Testing Library, and jsdom for component tests
- Oxlint for linting
- Terraform with the AWS provider for hosting infrastructure
- GitHub Actions for CI and deployment
- AWS S3 and CloudFront for static hosting and HTTPS delivery

## Requirements

- Node.js 22 (the CI workflow uses Node.js 22; use a current npm version bundled with Node)
- Terraform 1.5 or later, below 2.0, to manage the AWS infrastructure
- AWS credentials with permissions to manage the resources in `terraform/` for infrastructure provisioning
- AWS CLI and an AWS role with S3 sync and CloudFront invalidation permissions for manual deployment

## Run locally

```sh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal. To create and locally preview the production build:

```sh
npm run build
npm run preview
```

Useful project commands:

```sh
npm test       # Run the test suite once
npm run lint   # Run Oxlint
npm run build  # Create the production site in dist/
```

## Reproduce the implementation

1. Clone the repository and install its locked dependencies with `npm ci`.
2. Run `npm run dev` and build the interface in `src/pages/` and shared UI in `src/components/`. `src/App.jsx` defines the routes.
3. Edit announcement and resource content in `src/data/announcements.js` and `src/data/resources.js`. Add resource files under `public/resources/` and reference them with root-relative paths such as `/resources/example.pdf`.
4. Run `npm test` and `npm run build` to check the application and produce its static files in `dist/`.
5. Use the Terraform configuration in `terraform/` to create the AWS hosting infrastructure (details below).
6. Deploy the contents of `dist/` to the S3 bucket and invalidate the CloudFront cache. The included GitHub Actions workflow performs these steps on pushes to `main` after its validation job succeeds.

## AWS infrastructure

Terraform in `terraform/` creates:

- A private S3 bucket for the built site, with public access blocked.
- A CloudFront Origin Access Control and distribution. CloudFront is the only principal allowed to read objects from the bucket.
- HTTPS redirection, compression, the default CloudFront certificate, and SPA fallback behavior for React Router routes (`403`/`404` responses are served as `index.html`).

The defaults are configured in `terraform/variables.tf`: region `eu-west-1`, AWS CLI profile `school-system`, and bucket `nkajja-school-information-portal-2026`. S3 bucket names must be globally unique. Adjust these values for your AWS account before provisioning if needed. The `aws_profile` setting is for local Terraform use; configure that profile in your AWS CLI credentials first. Do not commit credentials or Terraform state files.

From the repository root, initialize and provision the infrastructure:

```sh
terraform -chdir=terraform init
terraform -chdir=terraform fmt -check -recursive
terraform -chdir=terraform validate
terraform -chdir=terraform plan
terraform -chdir=terraform apply
```

Terraform outputs the bucket name and CloudFront website URL. Provisioning is a separate step from the GitHub Actions workflow: CI formats/validates Terraform but does not run `terraform apply`.

## Deployment

The workflow is `.github/workflows/deploy.yml`:

1. Pull requests targeting `main` and pushes to `main` install dependencies with `npm ci`, run `npm test`, build the app, check Terraform formatting, initialize Terraform without a backend, and validate the configuration.
2. The successful build is uploaded as the `school-portal-build` artifact.
3. For a push to `main`, a deployment job downloads that artifact, obtains AWS credentials using GitHub's OIDC, syncs `dist/` to S3 with `--delete`, then invalidates all CloudFront paths (`/*`).

To use this workflow in another repository or AWS account, update the bucket, region, and IAM role ARN in the workflow. Configure the referenced IAM role's GitHub OIDC trust policy to trust this repository and the intended branch/workflow, and grant only the S3 and CloudFront permissions the deployment needs. The configured deployment targets are currently `eu-west-1`, bucket `nkajja-school-information-portal-2026`, role `SchoolInformationPortalGitHubActionsDeploy`, and CloudFront distribution `E1EVYIMHOMJQVR`.

For a manual deployment after building, use the matching bucket and distribution IDs from your AWS setup:

```sh
aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

The `--delete` option removes files from the bucket that are no longer present in `dist/`; verify the target bucket before running the command.

## Repository layout

```text
src/
  components/   Shared navigation, footer, announcement, and resource UI
  data/         Announcement and resource content
  pages/        Home, announcements, resources, about, and contact pages
  test/         Test setup and component tests
public/
  resources/    Downloadable learning materials
terraform/      S3 and CloudFront infrastructure
.github/workflows/deploy.yml  CI and deployment workflow
```
