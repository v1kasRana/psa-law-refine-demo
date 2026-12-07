import { Link } from "react-router-dom";

function LegalLayout({ eyebrow, title, intro, children }) {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
          <p className="legal-updated">Last updated: 6 December 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container legal-content">{children}</div>
      </section>
    </main>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout
      eyebrow="Website information"
      title="Privacy Policy"
      intro="This policy explains how PSA Law Offices handles information submitted through this website and how optional analytics are controlled."
    >
      <h2>1. Information we collect</h2>
      <p>This website does not currently provide an active online enquiry form and does not collect enquiry details through form submissions. If you choose to contact the firm using a telephone or email link, the information you share is handled through your own telephone or email service and may be processed by the relevant service provider.</p>
      <h2>2. How we use enquiry information</h2>
      <p>Information you choose to share by telephone or email may be used by the firm to respond to you and assess any requested next steps. Initial contact does not by itself create an advocate-client relationship.</p>
      <h2>3. Email and service providers</h2>
      <p>The website does not send enquiry information to an email service or store form submissions. If you use an email link, your email application and email provider process that communication. Website hosting providers may process technical request data needed to deliver and secure the site.</p>
      <h2>4. Cookies, local storage and analytics</h2>
      <p>This website uses session storage to remember your Bar Council disclaimer acknowledgement and local storage to remember your cookie-consent choice. Google Analytics 4 is configured to load only after you accept optional analytics and only if a Measurement ID is configured. If you reject analytics, the analytics script is not loaded. If you later withdraw a previous acceptance, analytics tracking is disabled and visible Google Analytics cookies are cleared where possible. You can change your choice using the Cookie Settings control. The site also requests web fonts from Google Fonts; your browser connects to Google's font service to retrieve them.</p>
      <h2>5. Security and retention</h2>
      <p>The website does not accept or retain online enquiry submissions. The hosting environment uses security headers and HTTPS configuration; however, no internet transmission or storage system can be guaranteed completely secure.</p>
      <h2>6. Your choices and requests</h2>
      <p>For requests concerning information you have shared directly with the firm by telephone or email, contact the firm using the published contact details, subject to applicable legal and professional record-retention requirements.</p>
      <h2>7. Third-party links</h2>
      <p>This website may link to external websites, including map or social platforms. Their privacy practices are governed by their own policies, and PSA Law Offices does not control those services.</p>
      <h2>8. Contact</h2>
      <p>For privacy-related questions, contact <a href="mailto:office.psalaw@gmail.com">office.psalaw@gmail.com</a> or call <a href="tel:+918448609970">+91 84486 09970</a>.</p>
      <p className="legal-note">This is a website privacy notice template based on the functionality present in this codebase. The firm should review it for its actual data flows, retention practices and applicable legal obligations before publication.</p>
    </LegalLayout>
  );
}

export function Terms() {
  return (
    <LegalLayout
      eyebrow="Website information"
      title="Terms of Use"
      intro="These terms apply to your access to and use of the PSA Law Offices website."
    >
      <h2>1. Website information</h2>
      <p>The content on this website is provided for general informational purposes. It is not legal advice and should not be relied upon as a substitute for advice on the facts and circumstances of a specific matter.</p>
      <h2>2. No advocate-client relationship</h2>
      <p>Visiting this website or making an initial contact by telephone or email does not by itself create an advocate-client relationship. Such a relationship arises only after the firm has completed its acceptance procedures and expressly agreed to act.</p>
      <h2>3. No confidential submissions through the website</h2>
      <p>Please do not send original documents, privileged material, passwords or sensitive case details by ordinary email unless the firm has specifically instructed you to do so using an agreed secure channel.</p>
      <h2>4. Permitted use</h2>
      <p>You may use this website for lawful personal and informational purposes. You must not attempt to disrupt the website, bypass security controls, submit malicious code, impersonate another person or use the enquiry form for spam or unlawful activity.</p>
      <h2>5. Intellectual property</h2>
      <p>Unless otherwise stated, website text, branding, design and other materials are owned by or used with permission by PSA Law Offices. You may not reproduce or commercially exploit website materials without prior written permission, except where permitted by law.</p>
      <h2>6. External links and availability</h2>
      <p>External links are provided for convenience. We do not control third-party content or services. We may update, suspend or remove website content without notice and do not guarantee uninterrupted availability.</p>
      <h2>7. Limitation</h2>
      <p>To the extent permitted by applicable law, PSA Law Offices is not responsible for loss arising solely from reliance on general website information or temporary unavailability of the website. Nothing in these terms excludes liability that cannot lawfully be excluded.</p>
      <h2 id="bar-council-disclaimer">8. Bar Council of India disclaimer</h2>
      <p>The Bar Council of India does not permit advocates to advertise or solicit work. By accessing this website, you acknowledge that you are seeking information about PSA Law Offices on your own initiative and that no advertisement, solicitation or inducement has been made by the firm or its members.</p>
      <h2>9. Changes and contact</h2>
      <p>These terms may be updated when the website or applicable requirements change. Questions may be sent to <a href="mailto:office.psalaw@gmail.com">office.psalaw@gmail.com</a>.</p>
      <p className="legal-note">These terms are a general website-use template, not a substitute for review by the firm's legal counsel before publication.</p>
    </LegalLayout>
  );
}

export function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container text-center">
        <span className="eyebrow">404 · PAGE NOT FOUND</span>
        <h1>We couldn't find that page.</h1>
        <p>The address may have changed or the page may no longer be available.</p>
        <Link className="btn gold-btn px-4 py-3" to="/">Return to homepage</Link>
      </div>
    </main>
  );
}
