# PSA Law Offices – local pre-launch project

This package is prepared for local inspection and testing in Visual Studio Code.

## Contact enquiry email

The Contact Us form sends enquiries through the Express API and server-side SMTP to the firm's configured recipient. SMTP credentials must only be set in a private `.env` file or the deployment environment; never put them in frontend code or a `VITE_` variable. The tracked `.env.example` contains placeholders and is not loaded by the server.

## Requirements

- Node.js 20 or later
- npm
- Visual Studio Code (recommended)

## Open and test in VS Code

1. Download and extract `psa-law-offices-local-test.zip`.
2. Open the extracted folder in Visual Studio Code (`File > Open Folder`).
3. Open the integrated terminal (`Terminal > New Terminal`).
4. Check the Node.js version:

   ```bash
   node --version
   npm --version
   ```

5. Install dependencies:

   ```bash
   npm install
   ```

6. Run the automated pre-launch checks:

   ```bash
   npm test
   ```

7. Create the production build:

   ```bash
   npm run build
   ```

8. For development, copy `.env.example` to `.env`, set the SMTP credentials, then start both the API and Vite:

   ```bash
   cp .env.example .env
   npm run dev
   ```

   Open the Vite URL shown in the terminal (normally `http://localhost:5173`). `npm run dev` starts the API on port 5000 and proxies `/api` requests to it. Do not start only `npm run dev:web` if you need form submissions.

For production, build the frontend with `npm run build`, set SMTP environment variables in the hosting provider, and run `npm start` behind the web server/reverse proxy.

## Automated checks

`npm test` runs Node's built-in test runner. It checks:

- all six public routes have unique title, description and canonical metadata;
- title and description lengths meet the requested character ranges;
- sitemap routes match the public route list;
- robots.txt references the sitemap;
- source page images have alt text and valid local asset paths;
- internal routes and anchor fragments resolve;
- 404, legal pages, favicon files and social preview image exist;
- HTTPS and security headers are configured;
- SMTP settings stay on the server and contact requests are rate limited;
- contact submissions validate before attempting email delivery.

The included test suite currently passes 11/11 tests in the source-check environment. The dependency installation did not complete in this environment, so the Vite production build still needs to be run locally. These source-level checks do not replace browser visual testing, a live TLS test or PageSpeed Insights.

## Environment variables

Copy `.env.example` to `.env` for local development. Set SMTP values in `.env` or your hosting provider's secret environment configuration:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-account
SMTP_PASS=your-smtp-app-password
```

`SMTP_FROM` is optional and defaults to `SMTP_USER`. `VITE_GA4_MEASUREMENT_ID` is optional and public; analytics loads only after a visitor accepts optional analytics cookies. Never commit `.env` or put SMTP passwords/private keys in `VITE_` variables.

## Routes

- `/`
- `/about-us`
- `/practice-areas`
- `/contact-us`
- `/privacy-policy`
- `/terms`

Unknown paths return the branded 404 page with HTTP status 404. Legacy `.html` URLs redirect to the clean routes.

## IIS / HTTPS deployment notes

The `public/web.config` file includes an HTTP-to-HTTPS redirect and security headers. The Express server also uses Helmet.

Before deploying:
1. Install and bind a valid TLS certificate in IIS.
2. Install IIS URL Rewrite and Application Request Routing (ARR) if IIS is proxying to the Node process.
3. Run the Node server as a Windows service or under an approved process manager.
4. Confirm that the public hostname and `siteConfig.website` match.
5. Verify the redirect and HSTS response on the actual domain.

HSTS is configured without `includeSubDomains` to avoid forcing HTTPS on unrelated or not-yet-secured subdomains.

## Contact and legal content confirmation

The supplied source pages contain different public phone numbers and email addresses. This package has not guessed which is authoritative. Confirm the firm's preferred public contact details and align the header, footer, contact page, Privacy Policy, Terms and `src/data/siteData.js` before launch.

The Privacy Policy and Terms are website-content templates. The firm should review and approve them before publication.

## Remaining checks before going live

- Complete browser testing at 360, 390, 430, 768, 1024 and 1440 CSS pixels.
- Check text/button/form contrast with axe DevTools or Lighthouse Accessibility.
- Run Lighthouse/PageSpeed Insights against the production build.
- Verify HTTPS redirect, HSTS, CSP and 404 status on the live IIS host.
- Confirm social profile URLs before enabling any social links.
- If an online enquiry form is needed later, choose an approved secure backend/provider first; do not put mail credentials in frontend code.
