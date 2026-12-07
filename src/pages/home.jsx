import { Link } from "react-router-dom";
import SpotlightCard from "../components/SpotlightCard.jsx";

const criminalAreas = [
  {
    icon: "bi-unlock",
    title: "Bail & Pre-Arrest Protection",
    description:
      "Legal representation for anticipatory and regular bail applications before trial courts, High Courts, and the Supreme Court, safeguarding your liberty and legal rights."
  },
  {
    icon: "bi-hammer",
    title: "Criminal Trial Representation",
    description:
      "Strategic defence throughout criminal proceedings, from framing of charges to final judgment, supported by meticulous evidence analysis and courtroom advocacy."
  },
  {
    icon: "bi-file-earmark-text",
    title: "Quashing of FIRs & Proceedings",
    description:
      "We represent clients seeking the quashing of FIRs and criminal proceedings arising from false allegations, misuse of legal process, or matters lacking sufficient legal grounds."
  },
  {
    icon: "bi-arrow-repeat",
    title: "Post-Trial Remedies",
    description:
      "We handle criminal appeals, revision petitions, and challenges to convictions, sentences, and judicial orders."
  },
  {
    icon: "bi-person-badge",
    title: "Economic & Financial Crimes",
    description:
      "Legal representation in matters involving fraud, cheating, criminal breach of trust, financial irregularities, and other economic offences."
  },
  {
    icon: "bi-search",
    title: "Legal Assistance During Investigations",
    description:
      "Timely legal guidance on investigative notices, questioning, procedural safeguards, and individual rights."
  }
];

const civilAreas = [
  {
    icon: "bi-file-text",
    title: "Contract & Commercial Disputes",
    description:
      "Representation in disputes arising from agreements, dealings and commercial relationships."
  },
  {
    icon: "bi-house",
    title: "Property & Title Disputes",
    description:
      "Suits and defences concerning ownership, possession, partition and title to immovable property."
  },
  {
    icon: "bi-shield",
    title: "Recovery Suits & Injunctions",
    description:
      "Money recovery and urgent injunctive relief to preserve your position while a case is pending."
  },
  {
    icon: "bi-file-earmark-check",
    title: "Declaratory Relief & Damages",
    description:
      "Declarations of right and claims for compensation, pleaded and proved with precision."
  },
  {
    icon: "bi-hammer",
    title: "Civil Appeals & Revisions",
    description:
      "First and second appeals, revisions and review of civil orders and decrees."
  },
  {
    icon: "bi-gear",
    title: "Execution & Enforcement",
    description:
      "Executing decrees and enforcing orders so that a favourable judgment becomes a real outcome."
  }
];

const familyAreas = [
  {
    icon: "bi-heartbreak",
    title: "Divorce & Judicial Separation",
    description:
      "We help clients navigate divorce and judicial separation with compassionate guidance, clear advice and dedicated legal support."
  },
  {
    icon: "bi-person-hearts",
    title: "Child Custody & Guardianship",
    description:
      "Legal representation in child custody and guardianship matters, focusing on the child's best interests and parental rights."
  },
  {
    icon: "bi-cash-coin",
    title: "Maintenance and Alimony",
    description:
      "Legal assistance in maintenance and alimony matters, including financial support claims, spousal maintenance and interim relief."
  },
  {
    icon: "bi-shield-fill-check",
    title: "Domestic Violence Protection",
    description:
      "Legal support in domestic violence matters, including protection orders, legal remedies and representation."
  },
  {
    icon: "bi-house-check",
    title: "Succession and Inheritance",
    description:
      "Legal guidance in succession and inheritance matters, including property rights, wills and inheritance disputes."
  },
  {
    icon: "bi-people",
    title: "Mediation & Family Settlement",
    description:
      "We assist families in resolving disputes through mediation and negotiated settlements."
  }
];

const distinctions = [
  {
    icon: "bi-bullseye",
    title: "Specialized Legal Expertise",
    description:
      "We concentrate on key litigation areas, delivering specialized legal expertise, strategic insight, and dedicated representation."
  },
  {
    icon: "bi-person-check",
    title: "Principal Advocate",
    description:
      "Personalized legal guidance and direct engagement with the principal advocate overseeing your matter."
  },
  {
    icon: "bi-geo-alt",
    title: "Nationwide Legal Network",
    description:
      "With a head office and a network of branch and associate offices across India, we provide legal support nationwide."
  },
  {
    icon: "bi-bank",
    title: "Commitment to Ethics",
    description:
      "We uphold professional integrity, ethics, and conduct in every client engagement, in accordance with applicable regulations."
  }
];

function PracticeSection({ id, number, title, description, areas, band = false }) {
  return (
    <section className={band ? "practice-band" : "section"} id={id}>
      <div className="container">
        <div className="row align-items-end practice-heading">
          <div className="col-md-6">
            <div className="eyebrow">Practice Areas — {number}</div>
            <h2 className="section-title">{title}</h2>
          </div>

          <div className="col-md-6">
            <p className="text-secondary">{description}</p>
          </div>
        </div>

        <div className="practice-grid">
          {areas.map((item, index) => (
            <div className="practice-card" key={index}>
              <div className="practice-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a className="learn" href="#contact">
                  LEARN MORE →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              className="brand-logo"
              src="/assets/psa-logo.webp"
              alt="PSA Law Offices"
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
            aria-controls="nav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/practice-areas">
                  Practice Areas
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#firm">The Firm</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about-us">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact-us">Contact</Link>
              </li>
              <li className="nav-item ms-lg-3">
                <a className="nav-link" href="tel:+918448609970">
                  <i className="bi bi-telephone-fill text-warning"></i>
                  {" "}+91 84486 09970
                </a>
              </li>
              <li className="nav-item ms-lg-2">
                <Link to="/contact-us#contact-form" className="btn gold-btn btn-sm px-3">
                  Consult Now
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero hero-modern">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7 position-relative">
              <div className="eyebrow mb-3">
                Expert Legal Representation &nbsp; • &nbsp; Since 2023
              </div>

              <h1>Trusted Legal Counsel for Every Challenge</h1>

              <p className="hero-copy mt-4">
                We bring clarity, strategy, and resolve to every matter —
                from complex corporate disputes to personal legal needs.
              </p>

              <div className="d-flex flex-wrap gap-2 mt-4 hero-actions">
                <a href="#contact" className="btn gold-btn px-4">
                  <i className="bi bi-calendar3 me-2"></i>
                  Schedule Consultation
                </a>

                <a href="tel:+919968382293" className="btn btn-dark px-4">
                  <i className="bi bi-telephone me-2"></i>
                  Call +91 99683 82293
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="container">
          <div className="row text-center">
            {[
              ["2023", "FOUNDED"],
              ["3", "CORE PRACTICE AREAS"],
              ["3", "OFFICES ACROSS INDIA"],
              ["5", "APEX & HIGH COURTS"]
            ].map(([number, label]) => (
              <div className="col-6 col-md-3 stat" key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <PracticeSection
        id="criminal"
        number="One"
        title="Criminal Law"
        description="We advise and represent clients at every stage of criminal proceedings, providing strategic legal solutions and focused courtroom advocacy."
        areas={criminalAreas}
        band
      />

      <PracticeSection
        id="civil"
        number="Two"
        title="Civil Litigation"
        description="Our litigation team brings strategic thinking and courtroom experience to every dispute. We represent clients in civil courts across all levels."
        areas={civilAreas}
      />

      <PracticeSection
        id="family"
        number="Three"
        title="Family Law"
        description="Family legal matters require both legal expertise and human sensitivity. We guide clients through divorce, custody, maintenance, and succession with discretion and compassion."
        areas={familyAreas}
        band
      />

      {/* THE FIRM */}
      <section className="firm" id="firm">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="eyebrow">The Firm</div>

              <h2 className="section-title">
                We don't just practice law — we stand beside our clients
                through every challenge, every decision, every outcome.
              </h2>

              <p className="mt-3">
                PSA Law Office was founded on a simple conviction: every
                client deserves the highest standard of legal representation,
                regardless of the complexity of their case. Our attorneys
                bring decades of combined experience across corporate,
                civil, and personal legal matters.
              </p>

              <a className="btn outline-gold mt-3" href="#contact">
                ABOUT THE FIRM →
              </a>
            </div>

            <div className="col-lg-5">
              <div className="portrait-card">
                <img
                  src="/assets/pic2.webp"
                  alt="Founder and advocate portrait"
                />

                <div className="portrait-caption">
                  <small>FOUNDER &amp; ADVOCATE</small>
                  <h3 className="mt-1 mb-1">Prabhjot Singh</h3>
                  <span>Advocates, Solicitors &amp; Consultants</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section distinction">
        <div className="container">
          <div className="eyebrow">What Sets Us Apart</div>
          <h2 className="section-title mb-4">
            Why Clients Trust PSA Law Offices
          </h2>

          <div className="row g-4">
            {distinctions.map((item) => (
              <div className="col-md-3" key={item.title}>
                <div className="dist-card">
                  <i className={`bi ${item.icon}`}></i>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="cta" id="contact">
        <div className="container text-center">
          <div className="eyebrow mb-3">Consult With Our Advocates</div>

          <h2>
            Need Expert Legal Guidance on a{" "}
            <span>writ, criminal or civil</span> matter?
          </h2>

          <p className="mt-3">
            Contact us for a confidential consultation regarding your legal matter.
          </p>

          <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
            <a
              className="btn gold-btn px-4"
              href="mailto:office.psalaw@gmail.com"
            >
              <i className="bi bi-calendar-check me-2"></i>
              Schedule Consultation
            </a>

            <a
              className="btn outline-gold px-4"
              href="tel:+919968382293"
            >
              <i className="bi bi-telephone me-2"></i>
              Call +91 99683 82293
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3">
              <img
                src="/assets/psa-logo.webp"
                className="footer-logo"
                alt="PSA Law Offices"
                width="1619"
                height="971"
                decoding="async"
                loading="lazy"
              />

              <p className="mt-3">
                A dedicated litigation practice handling writ, criminal,
                and civil matters before the Supreme Court, High Courts,
                and trial courts since 2023.
              </p>

              <div className="social">
                <span aria-disabled="true" aria-label="LinkedIn" tabIndex={-1} title="Social profile link not configured">
                  <i className="bi bi-linkedin"></i>
                </span>
                <span aria-disabled="true" aria-label="X" tabIndex={-1} title="Social profile link not configured">
                  <i className="bi bi-twitter-x"></i>
                </span>
                <span aria-disabled="true" aria-label="YouTube" tabIndex={-1} title="Social profile link not configured">
                  <i className="bi bi-youtube"></i>
                </span>
              </div>
            </div>

            <div className="col-6 col-lg-2">
              <h5>Explore</h5>
              <Link to="/about-us">About Us</Link>
              <Link to="/practice-areas">Practice Areas</Link>
              <Link to="/about-us">The Team</Link>
              <span aria-disabled="true" title="Insights section not published">Insights &amp; Updates</span>
            </div>

            <div className="col-6 col-lg-3">
              <h5>Practice Areas</h5>
              <Link to="/#criminal">Criminal Defence</Link>
              <Link to="/#civil">Civil Litigation</Link>
              <Link to="/#family">Family Law</Link>
            </div>

            <div className="col-lg-4">
              <h5>Contact Us</h5>
              <p>
                <i className="bi bi-geo-alt-fill text-warning me-2"></i>
                Greater Noida (Head Office)
                <br />
                Noida, Uttar Pradesh — 201310
              </p>

              <p>
                <i className="bi bi-telephone-fill text-warning me-2"></i>
                +91 84486 09970
              </p>

              <p>
                <i className="bi bi-envelope-fill text-warning me-2"></i>
                prabhjotsingh@psalawoffice.com
              </p>

              <p>
                <i className="bi bi-clock-fill text-warning me-2"></i>
                Mon–Sat: 10:00 AM – 7:00 PM
              </p>
            </div>
          </div>

          <div className="footer-bottom d-flex flex-wrap justify-content-between gap-2">
            <span>
              © 2026 PSA Law Offices — Advocates, Solicitors &amp;
              Consultants. All rights reserved.
            </span>

            <span>
              <Link className="d-inline" to="/terms#bar-council-disclaimer">Bar Council Disclaimer</Link>
              {" | "}
              <Link className="d-inline" to="/privacy-policy">Privacy Policy</Link>
              {" | "}
              <Link className="d-inline" to="/terms">Terms of Use</Link>
              {" | "}
              <a className="d-inline" href="/sitemap.xml">Sitemap</a>
            </span>
          </div>
        </div>
      </footer>

      <div id="disclaimerModal" className="disclaimer-overlay">
    <div className="disclaimer-box">

        {/* <!-- Company Logo --> */}
        <div className="disclaimer-logo">
            <img src="/assets/psa-logo1.webp" alt="PSA Law Offices" width="2048" height="1454" decoding="async" loading="lazy" />
        </div>

        <div className="disclaimer-heading">
            <span></span>
            DISCLAIMER
        </div>

        <h2>Bar Council of India Disclaimer</h2>

        <p>
			The Bar Council of India rules prohibit advocates from advertising or 
			soliciting work, whether directly or indirectly, in any manner or form.
			By accessing this website,<strong> www.psalawfirm.com</strong>, you acknowledge and confirm
			that you are visiting this website voluntarily and solely for the purpose of
			obtaining general information about PSA Law Offices. Your access to this
			website is entirely at your own initiative and does not arise from any 
			form of solicitation, advertisement, inducement, or invitation by PSA Law Offices,
			its advocates, or any of its representatives.
			
        </p>

        <p>
            The content of this website is intended solely for general informational purposes and does not constitute legal advice, advertisement, or solicitation. PSA Law Offices shall not be responsible for any loss or consequences arising from reliance on the information provided herein.
        </p>

        <div className="disclaimer-accept">
            <input type="checkbox" id="acceptDisclaimer"/>

            <label htmlFor="acceptDisclaimer">
                I have read and accept the above disclaimer, and I am
                voluntarily seeking information about PSA Law Offices.
            </label>
        </div>

        <button id="enterWebsite" disabled>
            AGREE<i className="bi bi-arrow-right"></i>
        </button>

    </div>
</div>
    </>
  );
}




