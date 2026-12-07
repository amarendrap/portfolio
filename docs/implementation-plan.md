# Implementation Plan

## Phase 1 — Foundations
- Create GitHub repository; protect `main`.
- Import repository into Vercel and confirm preview/production deployment.
- Provision self-hosted WordPress with HTTPS, backups, MFA, updates and least-privilege users.
- Install WPGraphQL; verify GraphQL endpoint; configure local and Vercel environment variables.
- Commit `package-lock.json` after the first `npm install`.

Exit: live starter deployment, green CI, reachable CMS endpoint.

## Phase 2 — Content model and editorial workflow
- Start with Pages: About, Journey, Expertise, Community and Contact.
- Add custom post types for Career Roles, Projects, Awards/Certifications and Photography Stories.
- Define required fields, image sizes, alt-text standards, approval process and editor roles.
- Keep source code/schema changes in GitHub; portfolio copy/media in WordPress.

Exit: editors can update approved portfolio content without code changes.

## Phase 3 — Portfolio experience
- Complete premium black-and-gold design system and responsive layouts.
- Build interactive career timeline, project case studies, leadership, DCCC/community, photography/travel and interests sections.
- Add accessible navigation, reduced-motion support, SEO metadata, sitemap and social previews.
- Add approved résumé PDF and secure contact workflow with spam protection.

Exit: all sections reviewed on mobile/tablet/desktop; content signed off.

## Phase 4 — AI portfolio assistant
- Ground answers in approved public portfolio content only.
- Make model calls server-side; keep API keys out of browser code.
- Add rate limits, abuse controls, privacy notice and explicit unknown-answer behaviour.
- Prevent access to drafts/private CMS data; test prompt-injection resistance.

Exit: tested assistant with clear scope and privacy controls.

## Phase 5 — Production hardening and launch
- Add authenticated WordPress publish webhook to revalidate Next.js cache.
- Add monitoring, backups, rollback procedure and uptime checks.
- Run accessibility, performance, SEO, link, security and mobile tests.
- Verify custom domain, DNS, SSL, redirects, sitemap and robots rules.
- Approve career dates, titles, claims, photographs, logos and contact details.

Exit: signed launch checklist and tested rollback.

## Daily workflows
Content: WordPress draft → editorial review → publish → webhook revalidates Next.js cache → live update.
Code: feature branch → PR → Actions lint/typecheck/build → review → merge `main` → Vercel production deployment.
