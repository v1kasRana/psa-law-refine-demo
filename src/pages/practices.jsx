import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import SiteNavbar from "../components/SiteNavbar.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export default function PracticesPage() {
  return (
    <>
      <SiteNavbar />
      <main id="practice-areas-wrapper">
        <section className="hero hero-modern contact-hero">
          <div className="container py-lg-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="eyebrow">{"LEGAL EXPERTISE"}</span>
                <h2 className="contact-heading mt-3">
                  {" Let's Discuss Your "}
                  <span>{"Legal Matter."}</span>
                </h2>
                <p className="contact-description mt-4">
                  {
                    " Deep expertise across the legal matters that affect businesses and individuals most. Every case is handled with precision, strategy, and care. "
                  }
                </p>
                <div className="contact-trust mt-4">
                  <i className="bi bi-shield-check"></i>
                  {
                    " Confidential communication · Professional legal assistance "
                  }
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="pa-filter-bar d-none d-md-block">
          <div className="container text-center">
            <div className="d-flex justify-content-center flex-wrap gap-2">
              <Link
                className="pa-filter-btn active"
                to="/practice-areas#corporate-law"
              >
                {"01. Corporate Law"}
              </Link>
              <Link
                className="pa-filter-btn"
                to="/practice-areas#civil-litigation"
              >
                {"02. Civil Litigation"}
              </Link>
              <Link className="pa-filter-btn" to="/practice-areas#family-law">
                {"03. Family Law"}
              </Link>
              <Link className="pa-filter-btn" to="/practice-areas#real-estate">
                {"04. Real Estate"}
              </Link>
              <Link
                className="pa-filter-btn"
                to="/practice-areas#criminal-defense"
              >
                {"05. Criminal Defense"}
              </Link>
              <Link
                className="pa-filter-btn"
                to="/practice-areas#intellectual-property"
              >
                {"06. Intellectual Property"}
              </Link>
            </div>
          </div>
        </div>
        <section className="practice-detail-row bg-white" id="corporate-law">
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <div className="pa-meta-header">
                  <span className="pa-num">{"01"}</span>
                  <div className="pa-icon-box">
                    <i className="bi bi-building"></i>
                  </div>
                </div>
                <h2 className="pa-title">{"Corporate Law"}</h2>
                <p className="pa-desc">
                  {
                    "We advise businesses at every stage from incorporation and governance to complex mergers, acquisitions, and commercial contracts. Our corporate team understands that legal clarity is the foundation of business success."
                  }
                </p>
                <ul className="pa-checklist">
                  <li>{"Company incorporation and structuring"}</li>
                  <li>{"Mergers, acquisitions & due diligence"}</li>
                  <li>{"Shareholder agreements and governance"}</li>
                  <li>{"Commercial contracts and negotiations"}</li>
                  <li>{"Regulatory compliance and advisory"}</li>
                </ul>
                <div className="case-highlight-box">
                  <span className="case-highlight-label">
                    {"CASE HIGHLIGHT"}
                  </span>
                  <p>
                    {
                      "Successfully structured a cross-border acquisition for a technology firm, navigating multi-jurisdictional regulatory approvals within a compressed timeline."
                    }
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <SpotlightCard className="testimonial-card rb-spotlight-card">
                  <i className="bi bi-quote quote-icon"></i>
                  <p className="testimonial-text">
                    {
                      '"PSA Law Office gave us the confidence to close our biggest deal yet. Their corporate team was meticulous and always available."'
                    }
                  </p>
                  <div className="testimonial-author">
                    {"— Managing Director, Tech Startup"}
                  </div>
                </SpotlightCard>
                <SpotlightCard className="partner-card rb-spotlight-card">
                  <img
                    alt="Adv. Prabhjot Singh"
                    className="partner-avatar"
                    src="/assets/pic2.webp"
                    width="960"
                    height="1280"
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="partner-info">
                    <h4>{"Adv. Prabhjot Singh"}</h4>
                    <span className="partner-role">
                      {"Senior Partner, Corporate Practice"}
                    </span>
                    <p className="partner-bio">
                      {
                        "Over 18 years advising startups, SMEs, and listed companies on corporate transactions and governance."
                      }
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>
        <section className="practice-detail-row bg-ivory" id="civil-litigation">
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <div className="pa-meta-header">
                  <span className="pa-num">{"02"}</span>
                  <div className="pa-icon-box">
                    <i className="bi bi-bank"></i>
                  </div>
                </div>
                <h2 className="pa-title">{"Civil Litigation"}</h2>
                <p className="pa-desc">
                  {
                    "Our litigation team brings strategic thinking and courtroom experience to every dispute. We represent clients in civil courts across all levels, pursuing outcomes that protect your rights and interests."
                  }
                </p>
                <ul className="pa-checklist">
                  <li>{"Commercial and contractual disputes"}</li>
                  <li>{"Property and title litigation"}</li>
                  <li>{"Injunctions and urgent relief"}</li>
                  <li>{"Debt recovery and enforcement"}</li>
                  <li>{"Appellate advocacy"}</li>
                </ul>
                <div className="case-highlight-box">
                  <span className="case-highlight-label">
                    {"CASE HIGHLIGHT"}
                  </span>
                  <p>
                    {
                      "Secured a significant injunction for a client protecting proprietary business assets from misappropriation, with judgment delivered within 30 days of filing."
                    }
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <SpotlightCard className="testimonial-card rb-spotlight-card">
                  <i className="bi bi-quote quote-icon"></i>
                  <p className="testimonial-text">
                    {
                      '"They fought for us when no one else would. The result exceeded our expectations — professional, thorough, and relentless."'
                    }
                  </p>
                  <div className="testimonial-author">
                    {"— Business Owner, Delhi"}
                  </div>
                </SpotlightCard>
                <SpotlightCard className="partner-card rb-spotlight-card">
                  <img
                    alt="Adv. Sahajpal Singh"
                    className="partner-avatar"
                    src="/assets/advocate-portrait.webp"
                    width="329"
                    height="230"
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="partner-info">
                    <h4>{"Adv. Sahajpal Singh"}</h4>
                    <span className="partner-role">
                      {"Partner, Litigation"}
                    </span>
                    <p className="partner-bio">
                      {
                        "A seasoned litigator with a track record of complex commercial disputes before High Courts and tribunals."
                      }
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>
        <section className="practice-detail-row bg-white" id="family-law">
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <div className="pa-meta-header">
                  <span className="pa-num">{"03"}</span>
                  <div className="pa-icon-box">
                    <i className="bi bi-people"></i>
                  </div>
                </div>
                <h2 className="pa-title">{"Family Law"}</h2>
                <p className="pa-desc">
                  {
                    "Family legal matters require both legal expertise and human sensitivity. We guide clients through divorce, custody, maintenance, and succession with discretion and compassion."
                  }
                </p>
                <ul className="pa-checklist">
                  <li>{"Divorce and judicial separation"}</li>
                  <li>{"Child custody and guardianship"}</li>
                  <li>{"Maintenance and alimony"}</li>
                  <li>{"Domestic violence protection"}</li>
                  <li>{"Succession and inheritance"}</li>
                </ul>
                <div className="case-highlight-box">
                  <span className="case-highlight-label">
                    {"CASE HIGHLIGHT"}
                  </span>
                  <p>
                    {
                      "Negotiated a comprehensive custody and maintenance settlement for a client, avoiding prolonged litigation and protecting the best interests of the children involved."
                    }
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <SpotlightCard className="testimonial-card rb-spotlight-card">
                  <i className="bi bi-quote quote-icon"></i>
                  <p className="testimonial-text">
                    {
                      '"During the most difficult time of my life, PSA Law Office was a steady, reassuring presence. I felt heard and supported throughout."'
                    }
                  </p>
                  <div className="testimonial-author">
                    {"— Client, Family Law Matter"}
                  </div>
                </SpotlightCard>
                <SpotlightCard className="partner-card rb-spotlight-card">
                  <img
                    alt="Adv. Prabhjot Singh"
                    className="partner-avatar"
                    src="/assets/pic2.webp"
                    width="960"
                    height="1280"
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="partner-info">
                    <h4>{"Adv. Prabhjot Singh"}</h4>
                    <span className="partner-role">{"Family Law"}</span>
                    <p className="partner-bio">
                      {
                        "Specialises in sensitive family matters, with a focus on achieving amicable resolutions wherever possible."
                      }
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>
        <section className="practice-detail-row bg-ivory" id="real-estate">
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <div className="pa-meta-header">
                  <span className="pa-num">{"04"}</span>
                  <div className="pa-icon-box">
                    <i className="bi bi-house-door"></i>
                  </div>
                </div>
                <h2 className="pa-title">{"Real Estate"}</h2>
                <p className="pa-desc">
                  {
                    "From residential purchases to large-scale commercial developments, our real estate practice covers the full spectrum of property law — ensuring every transaction is secure and every dispute is resolved decisively."
                  }
                </p>
                <ul className="pa-checklist">
                  <li>{"Property purchase and sale agreements"}</li>
                  <li>{"Title verification and due diligence"}</li>
                  <li>{"Builder-buyer disputes"}</li>
                  <li>{"Lease and tenancy agreements"}</li>
                  <li>{"RERA compliance and advisory"}</li>
                </ul>
                <div className="case-highlight-box">
                  <span className="case-highlight-label">
                    {"CASE HIGHLIGHT"}
                  </span>
                  <p>
                    {
                      "Recovered full investment for a group of homebuyers from a defaulting builder through RERA proceedings, including interest and compensation."
                    }
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <SpotlightCard className="testimonial-card rb-spotlight-card">
                  <i className="bi bi-quote quote-icon"></i>
                  <p className="testimonial-text">
                    {
                      '"PSA Law Office handled our commercial lease negotiations with expertise and speed. We saved significantly on terms we wouldn\'t have known to push for."'
                    }
                  </p>
                  <div className="testimonial-author">
                    {"— Director, Retail Chain"}
                  </div>
                </SpotlightCard>
                <SpotlightCard className="partner-card rb-spotlight-card">
                  <img
                    alt="Adv. Harshdeep Singh"
                    className="partner-avatar"
                    src="/assets/pic2.webp"
                    width="960"
                    height="1280"
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="partner-info">
                    <h4>{"Adv. Harshdeep Singh"}</h4>
                    <span className="partner-role">
                      {"Partner, Real Estate"}
                    </span>
                    <p className="partner-bio">
                      {
                        "Extensive experience in residential and commercial real estate transactions, with deep knowledge of RERA regulations."
                      }
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>
        <section className="practice-detail-row bg-white" id="criminal-defense">
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <div className="pa-meta-header">
                  <span className="pa-num">{"05"}</span>
                  <div className="pa-icon-box">
                    <i className="bi bi-shield-check"></i>
                  </div>
                </div>
                <h2 className="pa-title">{"Criminal Defense"}</h2>
                <p className="pa-desc">
                  {
                    "When your liberty is at stake, you need a defense team that is both fearless and meticulous. We provide vigorous representation at every stage of criminal proceedings, from investigation through trial and appeal."
                  }
                </p>
                <ul className="pa-checklist">
                  <li>{"Bail applications and anticipatory bail"}</li>
                  <li>{"Trial defense in Sessions and High Courts"}</li>
                  <li>{"White-collar and economic offences"}</li>
                  <li>{"Cybercrime defense"}</li>
                  <li>{"Appeals and revisions"}</li>
                </ul>
                <div className="case-highlight-box">
                  <span className="case-highlight-label">
                    {"CASE HIGHLIGHT"}
                  </span>
                  <p>
                    {
                      "Secured acquittal for a client facing serious economic offence charges after a comprehensive trial strategy that dismantled the prosecution's case on evidentiary grounds."
                    }
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <SpotlightCard className="testimonial-card rb-spotlight-card">
                  <i className="bi bi-quote quote-icon"></i>
                  <p className="testimonial-text">
                    {
                      '"Adv. Prabhjot Singh\'s command of the courtroom is unmatched. He secured my bail within hours and ultimately my acquittal. I owe him everything."'
                    }
                  </p>
                  <div className="testimonial-author">
                    {"— Client, Criminal Matter"}
                  </div>
                </SpotlightCard>
                <SpotlightCard className="partner-card rb-spotlight-card">
                  <img
                    alt="Adv. Prabhjot Singh"
                    className="partner-avatar"
                    src="/assets/pic2.webp"
                    width="960"
                    height="1280"
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="partner-info">
                    <h4>{"Adv. Prabhjot Singh"}</h4>
                    <span className="partner-role">
                      {"Founding Partner, Criminal Defense"}
                    </span>
                    <p className="partner-bio">
                      {
                        "A formidable criminal defense advocate with over two decades of trial experience across Sessions Courts and High Courts."
                      }
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>
        <section
          className="practice-detail-row bg-ivory"
          id="intellectual-property"
        >
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <div className="pa-meta-header">
                  <span className="pa-num">{"06"}</span>
                  <div className="pa-icon-box">
                    <i className="bi bi-lightbulb"></i>
                  </div>
                </div>
                <h2 className="pa-title">{"Intellectual Property"}</h2>
                <p className="pa-desc">
                  {
                    "Your ideas, brand, and creative works are valuable assets. Our IP practice helps you register, protect, and enforce your intellectual property rights in an increasingly competitive and digital marketplace."
                  }
                </p>
                <ul className="pa-checklist">
                  <li>{"Trademark registration and prosecution"}</li>
                  <li>{"Copyright protection and licensing"}</li>
                  <li>{"Patent filing and advisory"}</li>
                  <li>{"IP infringement litigation"}</li>
                  <li>{"Trade secret protection"}</li>
                </ul>
                <div className="case-highlight-box">
                  <span className="case-highlight-label">
                    {"CASE HIGHLIGHT"}
                  </span>
                  <p>
                    {
                      "Successfully obtained an ex-parte injunction against a competitor using a client's registered trademark, halting infringing activity within 48 hours of filing."
                    }
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <SpotlightCard className="testimonial-card rb-spotlight-card">
                  <i className="bi bi-quote quote-icon"></i>
                  <p className="testimonial-text">
                    {
                      '"PSA Law Office protected our brand when a competitor tried to copy us. Fast, effective, and completely professional."'
                    }
                  </p>
                  <div className="testimonial-author">
                    {"— Founder, Consumer Brand"}
                  </div>
                </SpotlightCard>
                <SpotlightCard className="partner-card rb-spotlight-card">
                  <img
                    alt="Adv. Sahajpal Singh"
                    className="partner-avatar"
                    src="/assets/advocate-portrait.webp"
                    width="329"
                    height="230"
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="partner-info">
                    <h4>{"Adv. Sahajpal Singh"}</h4>
                    <span className="partner-role">
                      {"Intellectual Property"}
                    </span>
                    <p className="partner-bio">
                      {
                        "Specialises in trademark and copyright matters for startups, creative professionals, and technology companies."
                      }
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>
        <section className="cta text-center" id="consultation-cta">
          <div className="container">
            <h2 className="serif fw-bold mb-3">
              {"Discuss Your Legal Matter"}
            </h2>
            <p
              className="mx-auto mb-4"
              style={{
                maxWidth: "580px",
                color: "#dbe3eb",
                fontSize: "0.96rem",
              }}
            >
              {
                " Our attorneys are available for confidential consultations. Tell us about your situation and we will advise you on the best path forward. "
              }
            </p>
            <button
              className="btn gold-btn px-4 py-3 rounded-2"
              data-bs-target="#consultationModal"
              data-bs-toggle="modal"
              type="button"
            >
              {" Schedule a Consultation "}
              <i className="bi bi-chevron-right ms-1"></i>
            </button>
          </div>
        </section>
      </main>
      <SiteFooter />
      <div
        aria-hidden="true"
        className="modal fade"
        id="consultationModal"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg">
            <div
              className="modal-header text-white"
              style={{ background: "var(--navy)" }}
            >
              <h5 className="modal-title serif">
                {"Schedule a Confidential Consultation"}
              </h5>
              <button
                aria-label="Close"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                type="button"
              ></button>
            </div>
            <div
              className="modal-body p-4"
              style={{ background: "var(--ivory)" }}
            >
              <ContactForm className="" formId="consultForm">
                <div className="mb-3">
                  <label
                    className="form-label small fw-bold"
                    htmlFor="consult-name"
                  >
                    {"Full Name"}
                  </label>
                  <input
                    autoComplete="name"
                    className="form-control"
                    id="consult-name"
                    name="fullName"
                    placeholder="Enter your name"
                    required
                    type="text"
                  />
                </div>
                <div className="mb-3">
                  <label
                    className="form-label small fw-bold"
                    htmlFor="consult-contact"
                  >
                    {"Phone / Email"}
                  </label>
                  <input
                    className="form-control"
                    id="consult-contact"
                    name="contactDetails"
                    placeholder="+91 XXXXX XXXXX or email"
                    required
                    type="text"
                  />
                </div>
                <div className="mb-3">
                  <label
                    className="form-label small fw-bold"
                    htmlFor="modalPracticeSelect"
                  >
                    {"Practice Area"}
                  </label>
                  <select
                    className="form-select"
                    id="modalPracticeSelect"
                    name="practiceArea"
                  >
                    <option>{"Corporate Law"}</option>
                    <option>{"Civil Litigation"}</option>
                    <option>{"Family Law"}</option>
                    <option>{"Real Estate"}</option>
                    <option>{"Criminal Defense"}</option>
                    <option>{"Intellectual Property"}</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label
                    className="form-label small fw-bold"
                    htmlFor="consult-message"
                  >
                    {"Brief Summary of Matter"}
                  </label>
                  <textarea
                    className="form-control"
                    id="consult-message"
                    name="message"
                    placeholder="How can our advocates assist you?"
                    required
                    rows={3}
                  />
                </div>
                <button className="btn gold-btn w-100 py-2" type="submit">
                  {"Request Callback"}
                </button>
              </ContactForm>
              <div
                className="alert alert-success mt-3 mb-0 d-none small"
                id="consultSuccess"
              >
                <i className="bi bi-check-circle-fill me-1"></i>
                {" Thank you. Our legal team will contact you shortly. "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
