# Deployment Workflow

```text
Feature branch → Pull request → GitHub Actions CI → Review/merge main → Vercel production
```

GitHub Actions is the quality gate: install lockfile dependencies, lint, type-check and build. Vercel is the deployment controller: Preview Deployments for pull requests/branches and Production Deployment from `main`.

1. Commit `package-lock.json`; `npm ci` requires it.
2. Connect the repository in Vercel and set `main` as production branch.
3. Add `NEXT_PUBLIC_SITE_URL` and `WORDPRESS_URL` to Vercel Preview and Production environments.
4. Require `quality-checks` before merging PRs.
5. Do not deploy the same commit using both native Vercel Git integration and a GitHub Actions `vercel deploy --prod` job. If Actions must own deployment later, disable native Git deployments intentionally and document the change.
