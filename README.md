# Abucheri Amateshe — Portfolio

A futuristic personal technology hub built with React, TypeScript, TanStack Start and Tailwind CSS.

## Included experiences

- **Interactive portfolio:** Responsive cyber-tech visual system, motion effects, accessible navigation and project details.
- **Project command centre:** Darasani Enterprise and The Daily Psalmist case-study summaries with direct source-repository links. These links point to code repositories, not live product demos.
- **Developer dashboard:** Public GitHub profile metrics and recently updated public repositories, fetched from GitHub's public API.
- **Services and enquiries:** Structured project enquiry form with project type, indicative budget, timeline and preferred conversation channel. It prepares an email in the visitor's mail application; it does not book appointments or store enquiry submissions.
- **Portfolio assistant:** Assistant interface with a verified local knowledge preview. Configure a secure server-side AI endpoint before describing it as a generative AI service.
- **Developer journal:** Three complete engineering articles with an accessible in-page reading experience; future articles can be added to the journal content.
- **Owner workspace foundation:** /admin is a non-sensitive setup screen only. It is not private until Cloudflare Access is configured to protect the route.
- **Professional profile:** Browser print-to-PDF option, SEO metadata and reduced-motion support.

## Run locally

```bash
npm install
npm run dev
```

## Build and verify

The lint task checks code-quality rules. Formatting can be applied with `bun run format` when intentionally reformatting the repository.

```bash
npm run lint
npm test
npm run build
```

## Environment configuration

- `VITE_PORTFOLIO_ASSISTANT_ENDPOINT`: Optional HTTPS endpoint for the portfolio assistant. The endpoint must validate input, rate-limit requests, and keep all AI provider credentials server-side. Never put a Gemini/OpenAI API key in a VITE_ variable or browser code.
- `VITE_CF_WEB_ANALYTICS_TOKEN`: Optional Cloudflare Web Analytics token. Create the site in Cloudflare Web Analytics, then add the token as a public build variable. Analytics remains inactive until configured.
- No backend contact or booking service is configured. The enquiry form opens the visitor's email application and does not transmit or store data on the site. Meeting times are agreed directly by email.

## Owner workspace security

Before adding private data or management actions to /admin:

1. In Cloudflare Zero Trust, create an Access application for the portfolio hostname and path /admin*.
2. Add an allow policy for the owner's verified email address only; keep the default policy deny.
3. Test the route in a private browser session and confirm unauthorised visitors are blocked at Cloudflare's edge.
4. Only then add authenticated management actions and private analytics.

The current /admin page intentionally contains no private data or edit controls. Hiding a link or checking a password in browser JavaScript is not access control.

## Deployment

The project is configured for a Cloudflare-compatible TanStack Start build. GitHub commits alone do not prove a production deployment. Confirm the latest build and deployment in the Cloudflare dashboard before treating changes as live.

## Content accuracy

Do not add unverified qualifications, years of experience, client claims, certifications, performance metrics or live product URLs. Keep project statuses accurate and update draft insights only when full articles are ready.
