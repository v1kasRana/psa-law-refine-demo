# PSA Law Offices – revised 19-point pre-launch audit

**Audit basis:** the supplied React/Vite project and the revised source package.  
**Scope:** source-code inspection and automated local checks. No live server, domain, certificate or external PageSpeed test was available.

## Updated audit results

| # | Check | Status | Implementation / remaining action |
|---:|---|---|---|
| 1 | Sitemap and robots.txt | PASS | Sitemap contains all six public routes; robots.txt allows public crawling, disallows `/api/`, and references the sitemap. |
| 2 | Unique title, description and canonical | PASS | All six routes have unique titles (50–60 chars), descriptions (150–160 chars), and canonical URLs. Express injects route metadata into the initial HTML response. |
| 3 | Open Graph and X Cards | PASS | Route-specific title, description, URL and 1200×630 social image are included in server-rendered metadata. Verify the live share cards after deployment. |
| 4 | Image alt text | PASS | All source page images have descriptive alt text; the HTML parser also applies fallback alt text and intrinsic dimensions. |
| 5 | Custom 404 page | PASS | Branded React 404 page is rendered for unknown routes; Express returns HTTP 404. |
| 6 | Broken internal links | PASS | Known internal route and fragment links were checked and repaired. Social profile links without confirmed URLs remain disabled rather than guessed. |
| 7 | Force HTTPS and security headers | NEEDS FIX | IIS HTTPS redirect, HSTS and security headers are configured in `public/web.config`; Helmet headers are configured in Express. Bind a valid certificate and verify the redirect/headers on the live IIS host. |
| 8 | Hide secret keys | PASS | No mail credentials are required or present. SMTP/Nodemailer, Turnstile secrets and the email API were removed. `.env*` is ignored. The only optional environment variable is a public GA4 Measurement ID. |
| 9 | Privacy Policy | PASS | `/privacy-policy` exists and accurately states that this build has no online form submission or form-data storage. Firm/legal review is still required. |
| 10 | Terms page | PASS | `/terms` exists and is linked in the footer. Firm/legal review is still required. |
| 11 | Cookie banner | PASS | Accept/reject choice is stored in localStorage; GA4 is not loaded until optional analytics consent is accepted. |
| 12 | Form anti-spam | PASS – no online form | The online form is intentionally disabled; all form controls are disabled, no form data is submitted, and no contact API endpoint exists. This removes the web-form spam attack surface. If a live form is reintroduced, add server-side validation, rate limiting, honeypot and CAPTCHA before enabling it. |
| 13 | Mobile responsiveness | NEEDS FIX | Responsive CSS and small-screen overrides are present. Run the specified browser viewport checks (360–430px, tablet and desktop) locally; source inspection alone cannot confirm there is no visual overlap or horizontal overflow. |
| 14 | Image optimization | PASS | Large duplicate PNGs were converted to WebP; rendered images receive width/height, async decoding and lazy loading where appropriate. |
| 15 | Core Web Vitals / load speed | NEEDS FIX | Font swap, chunk splitting, lazy loading and static-asset caching are configured. Run `npm run build` and Lighthouse/PageSpeed on the local/production build to verify actual performance. |
| 16 | WCAG AA contrast | NEEDS FIX | Several key gold/muted text colors were darkened and focus-visible styles were added. Complete automated and manual contrast checks are still required across every page and interactive state. |
| 17 | Brand favicon | PASS | ICO, SVG, 16×16 PNG, 32×32 PNG, Apple touch icon and web manifest are included and linked. |
| 18 | GA4 setup | NEEDS FIX | Consent-gated GA4 integration is present. Set the optional public `VITE_GA4_MEASUREMENT_ID` if analytics is wanted; leave it blank to keep analytics disabled. |
| 19 | Traffic and conversion events | NEEDS FIX | CTA, phone/email contact and outbound-link events are instrumented. Form-submission conversion tracking is intentionally absent because the online form is disabled. Verify events in GA4 DebugView after configuring the Measurement ID. |

## Email and form handling decision

This package deliberately does not configure email sending.

- No SMTP credentials are requested, stored or shipped.
- No Nodemailer dependency remains.
- No `/api/contact` route remains.
- No online enquiry form can submit or store information.
- Visitors can still click the public phone/email links and use their own communication applications.

This is a deliberate security and scope choice, not a failed email integration. If the firm later wants an online enquiry form, select an approved backend or form provider and security-review it before enabling submissions.

## Local verification performed / available

Run these commands from the extracted project folder in VS Code:

```bash
npm install
npm test
npm run build
npm start
```

Then open `http://localhost:5000`.

The automated test suite checks metadata, sitemap, robots.txt, internal route/fragment references, image alt text and asset paths, legal pages, 404, favicon files, HTTPS/security configuration, absence of SMTP/mail endpoints and disabled form submission.

## External/manual verification still required

1. Bind the valid TLS certificate in IIS and verify HTTP→HTTPS, HSTS, CSP and other headers on the live hostname.
2. Test at 360, 390, 430, 768, 1024 and 1440 CSS pixels in a browser.
3. Run Lighthouse/PageSpeed and correct any measured LCP, INP, CLS or accessibility issues.
4. Review all text/background pairs with axe DevTools or another WCAG contrast checker.
5. Configure GA4 only if wanted, then verify events in DebugView.
6. Confirm the firm's canonical public phone/email and legal text before launch.

**Status labels:** PASS means the source implementation meets the stated check; NEEDS FIX means live credentials, hosting access or browser/measurement evidence remains necessary.


## Verification result for this revised ZIP

- `npm test`: **11 tests passed, 0 failed**.
- `node --check server/index.js`: **passed**.
- XML/JSON files and route metadata were validated by the automated suite.
- A dependency install was attempted but did not complete in this execution environment, so `npm run build` could not be run here. Run `npm install` and `npm run build` on your VS Code machine.

The test suite is included in `tests/prelaunch.test.mjs` and can be rerun with `npm test`.
