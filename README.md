# PSA Law Offices – local pre-launch project

This package is prepared for local inspection and testing in Visual Studio Code.

## Important: no email credentials or email backend

This version does **not** send website enquiries by email.

- No SMTP username or password is required.
- No mail API or mail provider is configured.
- No email-sending endpoint exists.
- Nodemailer, dotenv and the contact API rate-limit dependency have been removed.
- The contact form fields are disabled and display a clear notice.
- Visitors can still use the published `tel:` and `mailto:` links to contact the firm using their own phone/email application.
- The website does not store form submissions.

The public email address shown on the website is ordinary contact information, not an application credential. It is separate from SMTP credentials.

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

8. Start the production server locally:

   ```bash
   npm start
   ```

9. Open `http://localhost:5000` in your browser.

For hot-reload development instead, use `npm run dev` and open the Vite URL shown in the terminal (normally `http://localhost:5173`). The Express production server is used to test clean routes, server-generated SEO metadata and HTTP status codes.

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
- no SMTP/mail credentials, Nodemailer dependency or `/api/contact` endpoint remains;
- the contact form is disabled and does not submit data.

The included test suite currently passes 11/11 tests in the source-check environment. The dependency installation did not complete in this environment, so the Vite production build still needs to be run locally. These source-level checks do not replace browser visual testing, a live TLS test or PageSpeed Insights.

## Public environment variable (optional)

You do not need to create a `.env` file to run this website.

If you want Google Analytics 4, copy `.env.example` to `.env` and set:

```env
VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
```

This is a public GA4 Measurement ID, not a secret. Analytics is loaded only after a visitor accepts optional analytics cookies. Leave it blank to keep analytics disabled.

Never add SMTP passwords, private API keys or other secrets to a `VITE_` variable. Vite exposes `VITE_` variables to the browser.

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
