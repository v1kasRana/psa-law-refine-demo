import ContactForm from "../components/ContactForm.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import SiteNavbar from "../components/SiteNavbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export default function ContactPage() {
  return (
    <>
      <SiteNavbar />
      <main className="psa-contact-page">
        <section className="hero hero-modern contact-hero">
          <div className="container py-lg-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="contact-label">
                  GET IN TOUCH WITH PSA LAW OFFICES
                </span>
                <h1 className="contact-heading mt-3">
                  Let&apos;s Discuss Your <span>Legal Matter.</span>
                </h1>
                <p className="contact-description mt-4">
                  Whether you need legal representation, advice or assistance
                  with a legal matter, our team is here to help you navigate
                  your next step with clarity and confidence.
                </p>
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <a className="btn psa-gold-btn" href="#contact-form">
                    Send an Enquiry <i className="bi bi-arrow-right"></i>
                  </a>
                  <a className="btn psa-dark-btn" href="tel:+918448609970">
                    <i className="bi bi-telephone me-2"></i>
                    Call +91 84486 09970
                  </a>
                </div>
                <div className="contact-trust mt-4">
                  <i className="bi bi-shield-check me-2"></i>
                  Confidential communication · Professional legal assistance
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-main py-5">
        <div className="container py-lg-4">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="contact-info-panel">
                <span className="contact-label">
                  {"CONTACT INFORMATION"}
                </span>
                <h2>
                  {"We're Here to"}
                  <br />
                  {"Assist You."}
                </h2>
                <p className="contact-info-text">
                  {" Connect with PSA Law Offices for legal consultations, professional guidance or enquiries regarding our services. "}
                </p>
                <div className="contact-info-item">
                  <div className="contact-icon">
                    <i className="bi bi-telephone"></i>
                  </div>
                  <div>
                    <h5>
                      {"Call Us"}
                    </h5>
                    <p>
                      <a href="tel:+918448609970">
                        {"+91 84486 09970"}
                      </a>
                      <br />
                      <a href="tel:+919968382293">+91 99683 82293</a>
                    </p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-icon">
                    <i className="bi bi-envelope"></i>
                  </div>
                  <div>
                    <h5>
                      {"Email Us"}
                    </h5>
                    <p>
                      <a href="mailto:office.psalaw@gmail.com">
                        {" office.psalaw@gmail.com "}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-icon">
                    <i className="bi bi-clock"></i>
                  </div>
                  <div>
                    <h5>
                      {"Office Hours"}
                    </h5>
                    <p>
                      {"Monday – Saturday"}
                      <br />
                      {"10:00 AM – 7:00 PM"}
                    </p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-icon">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div>
                    <h5>
                      {"Office Locations"}
                    </h5>
                    <p>
                      {"Delhi · Noida · Uttar Pradesh"}
                    </p>
                  </div>
                </div>
                <div className="social mt-4">
                  <a
                    aria-disabled="true"
                    aria-label="LinkedIn profile not configured"
                    tabIndex={-1}
                    title="Social profile link not configured"
                  >
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a
                    aria-disabled="true"
                    aria-label="X profile not configured"
                    tabIndex={-1}
                    title="Social profile link not configured"
                  >
                    <i className="bi bi-twitter-x"></i>
                  </a>
                  <a
                    aria-disabled="true"
                    aria-label="YouTube profile not configured"
                    tabIndex={-1}
                    title="Social profile link not configured"
                  >
                    <i className="bi bi-youtube"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-7" id="contact-form">
              <SpotlightCard className="contact-form-card rb-spotlight-card">
                <span className="contact-label">
                  {"SEND US A MESSAGE"}
                </span>
                <h2>
                  {"Request a Consultation"}
                </h2>
                <p className="form-description">
                  {" Please provide a few details about your enquiry. Our team will get in touch with you. "}
                </p>
                <ContactForm enabled>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contact-name">
                        Full Name *
                      </label>
                      <input
                        autoComplete="name"
                        className="form-control"
                        id="contact-name"
                        name="fullName"
                        placeholder="Enter your full name"
                        required
                        type="text"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contact-email">
                        Email Address *
                      </label>
                      <input
                        autoComplete="email"
                        className="form-control"
                        id="contact-email"
                        name="email"
                        placeholder="Enter your email"
                        required
                        type="email"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contact-phone">
                        Phone Number *
                      </label>
                      <input
                        autoComplete="tel"
                        className="form-control"
                        id="contact-phone"
                        name="phone"
                        placeholder="+91"
                        required
                        type="tel"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contact-area">
                        Legal Practice Area
                      </label>
                      <select
                        className="form-select"
                        defaultValue="Select practice area"
                        id="contact-area"
                        name="practiceArea"
                      >
                        <option disabled>
                          {"Select practice area"}
                        </option>
                        <option>
                          {"Writs & Constitutional Remedies"}
                        </option>
                        <option>
                          {"Criminal Defence"}
                        </option>
                        <option>
                          {"Civil Litigation"}
                        </option>
                        <option>
                          {"Corporate & Commercial Law"}
                        </option>
                        <option>
                          {"Property & Real Estate"}
                        </option>
                        <option>
                          {"Family Law"}
                        </option>
                        <option>
                          {"Arbitration & Mediation"}
                        </option>
                        <option>
                          {"Other Legal Enquiry"}
                        </option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="contact-message">
                        Describe Your Matter *
                      </label>
                      <textarea
                        className="form-control"
                        id="contact-message"
                        name="message"
                        placeholder="Briefly describe your legal matter..."
                        required
                        rows={5}
                      />
                    </div>
                    <div className="col-12">
                      <button className="btn psa-gold-btn w-100" type="submit">
                        {" Submit Enquiry "}
                        <i className="bi bi-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </ContactForm>
                <div className="form-privacy mt-3">
                  <i className="bi bi-shield-lock"></i>
                  {" Your enquiry will be treated with appropriate confidentiality. "}
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-offices py-5 distinction">
        <div className="container">
          <div className="text-center mb-5">
            <span className="contact-label">
              {"OUR LOCATIONS"}
            </span>
            <h2 className="offices-heading mt-2">
              {"Visit Our Offices"}
            </h2>
            <p>
              {"Connect with our team at one of our office locations."}
            </p>
            <div className="gold-line mx-auto"></div>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <SpotlightCard className="office-card rb-spotlight-card">
                <div className="office-icon">
                  <i className="bi bi-geo-alt"></i>
                  {" "}
                  <span className="office-tag">
                    {"DELHI OFFICE"}
                  </span>
                </div>
                <h4>
                  {"New Delhi"}
                </h4>
                <p>
                  {" New Lawyer Chamber,"}
                  <br />
                  {" Supreme Court of India,"}
                  <br />
                  {" New Delhi "}
                </p>
                <a className="office-link" href="https://www.google.com/maps/search/?api=1&query=New+Lawyer+Chamber%2C+Supreme+Court+of+India%2C+New+Delhi%2C+India" rel="noopener noreferrer" target="_blank">
                  {" View Location "}
                  <i className="bi bi-arrow-right"></i>
                </a>
              </SpotlightCard>
            </div>
            <div className="col-md-6 col-lg-4">
              <SpotlightCard className="office-card rb-spotlight-card">
                <div className="office-icon">
                  <i className="bi bi-geo-alt"></i>
                  <span className="office-tag">
                    {"NOIDA OFFICE"}
                  </span>
                </div>
                <h4>
                  {"Noida"}
                </h4>
                <p>
                  {" Office No. 1064, Galaxy Diamond Plaza,"}
                  <br />
                  {" Sector-62, Noida West "}
                </p>
                <a className="office-link" href="https://www.google.com/maps/search/?api=1&query=Office+No.+1064%2C+Galaxy+Diamond+Plaza%2C+Sector+62%2C+Noida%2C+Uttar+Pradesh%2C+India" rel="noopener noreferrer" target="_blank">
                  {" View Location "}
                  <i className="bi bi-arrow-right"></i>
                </a>
              </SpotlightCard>
            </div>
            <div className="col-md-6 col-lg-4">
              <SpotlightCard className="office-card rb-spotlight-card">
                <div className="office-icon">
                  <i className="bi bi-geo-alt"></i>
                  <span className="office-tag">
                    {"UTTAR PRADESH OFFICE"}
                  </span>
                </div>
                <h4>
                  {"Banda"}
                </h4>
                <p>
                  {" C-12, Naini Colony,"}
                  <br />
                  {" Banda, Uttar Pradesh "}
                </p>
                <a className="office-link" href="https://www.google.com/maps/search/?api=1&query=C-12%2C+Naini+Colony%2C+Banda%2C+Uttar+Pradesh%2C+India" rel="noopener noreferrer" target="_blank">
                  {" View Location "}
                  <i className="bi bi-arrow-right"></i>
                </a>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>
      </main>
    <SiteFooter />
    </>
  );
}
