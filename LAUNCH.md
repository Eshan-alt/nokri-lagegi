# Nokri Lagegi release guide

This repository builds a Cloudflare Worker for ChatGPT Sites. The revision on GitHub and the matching deployment are separate operations. A push to GitHub alone does not upgrade the running Site.

## Deployment

1. Use Node.js 24. Run `npm test` from the repository root. It rebuilds the Worker, runs the study tools, checks both tiers, exercises SQLite account flows and simulates supplier responses.
2. Run `npm run test:scale` for an additional sequential SQLite check with 10,000 profiles. Use a separate staging environment for real load tests. The local check does not establish a concurrent user limit.
3. In the Sites project identified by `.openai/hosting.json`, keep the existing D1 binding named DB. The build packages ordered SQL migrations in `dist/drizzle`. Back up any existing production data before migration. Do not edit an applied migration.
4. Build with `npm run build` and publish the matching source revision and `dist` bundle through Sites. Preserve the site's access settings when updating it. Check the owner-only deployment first.
5. Inspect `/api/health` on the signed-in site. A healthy database returns a 200 response with ready set to true. Check the homepage quiz, profile save after reload, exam calendar, news refresh, application tracker, sign-out and free versus Pro views.
6. Review the intended audience. For a public launch, set public access in Sites and repeat the guest checks in a signed-out browser. No existing student records are imported by deploying this repository to a new project. Cross-site account IDs may differ.

**Hosting boundary.** This app uses the authenticated identity headers supplied by the Sites gateway and its built-in sign-in and sign-out routes. Do not serve the Worker through a raw public workers.dev endpoint, static host, GitHub Pages or a proxy that lets visitors supply those headers. A different host needs its own verified identity integration first. Never put server secrets into web files, a commit, or a client bundle.

## Domain

- Add the purchased hostname to the selected live project in Sites. Copy the DNS records returned for that exact hostname into the registrar. Keep existing mail records intact.
- Wait for domain verification and TLS, then check the root, sign-in callback, referrals, job links, calendar downloads and account sync on that hostname.
- Set SITE_ORIGIN to the canonical HTTPS origin without a trailing slash. Update any configured provider callbacks and webhook destinations. Old browser-local guest progress is specific to its original origin.
- Previous projects and their databases are separate. Keep old links available until a tested migration and redirect are in place.

## Optional services

Keep optional services off until an operator is ready. Use server-side environment variables. The names are listed in `.env.example`.

| Service | Activation and checks |
| --- | --- |
| Referral Pro | Five qualifying new registrations earn 30 days. Check unique accounts, the invitation flow and expiry. Set PREMIUM_USER_IDS only for intentional grants. |
| Daily news | On-demand public refresh. The app shares one D1 snapshot across visitors. The normal refresh interval is 15 minutes, with a five-minute retry after a total outage. Delayed job results expire after six hours and release snapshots after two days. Check source timestamps and original notices. |
| Reminders | Configure the verified sender, Resend key and canonical origin. Set a separate REMINDER_SECRET and schedule a protected POST to /api/reminders/run with a bearer token if needed. A run processes up to 100 eligible accounts. Monitor delivery, failures and opt-outs. |
| AI coaching | Supply an API key and approved model only after setting spending limits, rate controls and user disclosures. Standard quizzes and interview checklists work independently. |
| Requests and forum | Assign responsible JOB_ADMIN_IDS and check moderation, abuse reports and service fulfilment before advertising monitored help. Do not promise hiring, job verification or guaranteed placement. |
| Public channels | Only publish approved recruiter contacts, Telegram and WhatsApp URLs. |

## Optional payments

The default experience is free with referral unlocks. The optional Razorpay integration offers one ₹499 pass lasting 30 days. A recurring mandate is not created. Keep the test and live merchant environments separate. Do not collect actual payments while the site is private.

1. Verify the merchant account and publish the actual business identity, customer support, fulfilment, privacy, cancellation and refund terms. Set SUPPORT_URL and POLICY_URL to those published HTTPS pages.
2. Configure SITE_ORIGIN, CHECKOUT_MODE=test, the matching test key pair and a separate webhook secret. Make sure only testers can reach test checkout. Browser requests must use the configured origin.
3. Configure the provider to send payment_link.paid and refund.processed to /api/billing/webhook. The webhook must be accessible to the provider. Confirm delivery without a login redirect. Verify a successful test pass, cancellation, incomplete payment, duplicate notification, refund and recovery from the Check payment button before going live.
4. Checkout links expire after 45 minutes. The server binds the order to the signed-in account and checks currency, amount, order, capture state and webhook signature. The payment status button reconciles with Razorpay directly. A processed refund, even a partial one, revokes that pass. Review this rule against your published refund terms before accepting money.
5. After approval, change to CHECKOUT_MODE=live and live credentials on the public origin. Monitor order reconciliation and support. Test orders cannot grant live access. To pause new orders without removing existing live access, remove the checkout key and retain the live mode or set RETAIN_PAID_ACCESS=1. Reconcile refunds manually while webhooks are disabled.

The repository is public. The hosted Worker gates access to Pro routes and restricted response content, but exercises distributed in the public repository are visible to readers. Keep future proprietary material in private storage before relying on content exclusivity.

## Operational checks

- Review the dated notices, exam calendar and outgoing URLs in web/jobs.js and web/explore.js regularly. The news feed does not rewrite the curated calendar or verify eligibility.
- Serve only the static files named in scripts/build.mjs and web/index.html. Check that the identity gateway strips inbound user identity headers.
- Monitor errors, D1 usage, rate limits and account size. The current sync endpoint accepts a bounded JSON payload. Check multi-device changes before large campaigns. The most recent successful progress write wins.
- Keep a documented contact and account deletion process. Review the privacy and retention practices for saved resumes, study notes, AI inputs and forum posts before onboarding real users.
- For rollback, republish the last verified Site version. Check the schema separately because application rollback does not undo data migrations.
