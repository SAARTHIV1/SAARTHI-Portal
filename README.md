# SAARTHI v1.0 — static website starter

A responsive, static-first website for SAARTHI. Includes homepage, tools directory, two working client-side calculators, product and content landing pages, draft legal pages, and a separate Docker Compose deployment for n8n on a Linux VPS.

## What works in this version

- Responsive navigation and layout.
- Cloud cost calculator with USD/EUR/GBP/INR display and CSV export.
- Automation ROI scenario calculator with CSV export.
- Static product, automation, intelligence, newsletter, about, contact and Pro pages.
- Cloudflare Pages-compatible static structure.
- Separate VPS n8n + Caddy deployment files.

## Important placeholders — do before public launch

1. Choose and register a domain after checking live registrar availability and trademark conflicts. `saarthi.ai` appears to be an existing registered brand/domain; do not assume it is available or affiliated with this project. Availability of `saarthi.digital` was not conclusively verified in this build.
2. Replace `YOUR-DOMAIN.example` in `index.html`, `robots.txt` and `sitemap.xml` with your registered domain.
3. Add a verified founder bio and business contact email.
4. Replace the newsletter demo with a server-side Brevo integration. Never expose API keys in browser JavaScript.
5. Configure a payment provider and verified webhook before selling products. No checkout or paid product delivery is active in this version.
6. Have privacy, terms, refund and tax disclosures reviewed for the countries you serve.
7. Add analytics only after configuring consent/privacy requirements applicable to your audience.

## Local preview

From this directory run:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy to Cloudflare Pages

1. Create a GitHub repository, for example `saarthi-site`.
2. Push the contents of this directory to the repository root.
3. In Cloudflare Dashboard, go to Workers & Pages → Create → Pages → Connect to Git.
4. Select the repository. Framework preset: None. Build command: leave blank. Build output directory: `.` (repository root).
5. Deploy. Cloudflare will provide a `*.pages.dev` preview URL.
6. Test the preview. Then add your registered custom domain in the Pages project and follow Cloudflare's DNS instructions.
7. Update canonical URL, robots and sitemap before connecting the custom domain.

Cloudflare Pages static assets can be served without a separate app server. The n8n VPS is not needed for the website to load.

## Linux VPS: n8n + Caddy

Use a separate VPS with at least 2 GB RAM for a small, low-volume start; 4 GB is more comfortable if you add other services. Do not use a company server without explicit written authorisation.

1. Provision Ubuntu 24.04 LTS (or a currently supported Ubuntu LTS), add an SSH key, disable password SSH after confirming key access, enable firewall, and apply updates.
2. Point `automation.YOUR-DOMAIN` DNS A/AAAA records to the VPS IP. If using Cloudflare proxy, configure TLS mode appropriately; DNS-only during initial certificate issuance is simplest.
3. Install Docker Engine and Docker Compose plugin from Docker's official Ubuntu instructions.
4. Copy `deploy/` to the VPS and enter that directory.
5. Copy `.env.example` to `.env`, set `N8N_HOST`, `ACME_EMAIL`, and generate a unique key using `openssl rand -hex 32`.
6. Run `docker compose up -d`.
7. Visit `https://automation.YOUR-DOMAIN`. Create the n8n owner account. Enable MFA if available. Do not expose port 5678 publicly; only ports 80 and 443 should be open.
8. Set up encrypted off-server backups of the n8n volume and test restoration. Keep the encryption key in a separate secure password manager.
9. Update n8n regularly, but back up and test before upgrades. Pin a tested image version for production rather than relying indefinitely on `latest`.

## Security notes

- Do not commit `.env`, credentials, API keys or customer data.
- Restrict SSH to keys and trusted IPs where practical.
- Use a unique n8n encryption key and strong owner password.
- Keep n8n behind Caddy HTTPS; do not publish port 5678.
- Configure rate limits, backups, monitoring and access controls before production use.
- For business workflows, add human approval for sensitive actions and retain execution logs.

## Functional test checklist

- [ ] Homepage and all nav links load on desktop and mobile.
- [ ] Mobile menu opens/closes and `aria-expanded` changes.
- [ ] Cloud calculator totals update for all four currencies.
- [ ] Cloud calculator rejects negative values by clamping them to zero.
- [ ] Cloud estimate CSV downloads and contains input values and totals.
- [ ] ROI calculator recalculates as inputs change.
- [ ] ROI CSV downloads and includes assumptions.
- [ ] Product pages clearly state checkout is not active.
- [ ] Newsletter form clearly states it is a demo and does not claim to subscribe anyone.
- [ ] Privacy/terms placeholders are replaced and reviewed before collecting data.
- [ ] Search Console verifies the correct domain and sitemap after launch.
- [ ] n8n is reachable only over HTTPS and port 5678 is not publicly exposed.

## Scope boundary

This is a deployable website starter, not a fully connected commerce platform. Email collection, payment processing, customer accounts, affiliate tracking, analytics consent management and automatic social publishing require provider credentials and additional backend configuration. The website intentionally does not pretend those integrations are active.
