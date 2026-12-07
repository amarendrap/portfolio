# Amarendra Pattnaik — Personal Portfolio

Premium black-and-gold portfolio starter: Next.js App Router + TypeScript, self-hosted headless WordPress + WPGraphQL, GitHub Actions CI and Vercel deployments.

## Quick start

Requires Node.js 22 LTS. Run `npm install`, copy `.env.example` to `.env.local`, then `npm run dev`. After installing, commit the generated `package-lock.json` because GitHub Actions uses `npm ci`.

## WordPress

1. Provision maintained self-hosted WordPress with HTTPS, backups and MFA.
2. Install and activate WPGraphQL; verify `/graphql`.
3. Create published pages with slugs `about`, `journey`, `expertise`, `community`.
4. Set `WORDPRESS_URL` locally and in Vercel. `WORDPRESS_GRAPHQL_URL` can override the default endpoint.
5. Keep administrator credentials out of the frontend. Public pages should expose only approved published information.

## GitHub + Vercel

1. Push this project to GitHub and import it into Vercel.
2. Set `main` as Vercel's production branch.
3. Configure `NEXT_PUBLIC_SITE_URL` and `WORDPRESS_URL` in Vercel for Preview and Production environments.
4. Let Vercel native Git integration deploy previews for PRs and production on `main`.
5. Require the GitHub Actions `quality-checks` job before merging.

**Hybrid rule:** GitHub Actions tests; Vercel deploys. Do not also run `vercel deploy --prod` in Actions while native Git deployments are enabled.

## Content ownership

WordPress: biography, career roles, projects, awards/certifications, community, photography stories and media. GitHub: application code, design system, navigation, SEO templates, schemas, tests and workflows. Project case-study data can live in WordPress while its page components live in GitHub.

## Next stages

See `docs/implementation-plan.md`, `docs/deployment-workflow.md` and `docs/wordpress-content-model.md`. This is a starter, not a completed production site: it does not yet include the real AI assistant, a contact-form backend, resume PDF, custom post type queries, cache revalidation webhook, analytics or monitoring.
