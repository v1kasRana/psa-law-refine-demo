import { Link } from "react-router-dom";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteNavbar from "../components/SiteNavbar.jsx";

const approachPrinciples = [
  {
    icon: "bi-bank",
    title: "Solution-Driven",
    description:
      "Every engagement begins with understanding the client's objective. We build strategy around outcomes, not process."
  },
  {
    icon: "bi-clock",
    title: "Turnaround Time",
    description:
      "We place a premium on speed without sacrificing rigour. Clients receive clear timelines and we hold ourselves to them."
  },
  {
    icon: "bi-shield-lock",
    title: "Strict Confidentiality",
    description:
      "All client information is handled with utmost discretion, ensuring privacy, trust, and confidentiality in every legal engagement."
  },
  {
    icon: "bi-lightbulb",
    title: "Pragmatic Advice",
    description:
      "Innovative, commercially sound solutions that best suit the client's business needs — not textbook answers."
  }
];

const practiceStrengths = [
  {
    number: "01 / ADVOCACY",
    icon: "bi-hammer",
    title: "Strong Representation",
    description:
      "Dedicated legal representation with a focus on preparation, strategy and protecting the client's legal interests."
  },
  {
    number: "02 / ADVISORY",
    icon: "bi-file-earmark-text",
    title: "Practical Advice",
    description:
      "Clear and practical guidance to help clients understand legal risks, options and appropriate courses of action."
  },
  {
    number: "03 / STRATEGY",
    icon: "bi-diagram-3",
    title: "Strategic Approach",
    description:
      "Careful assessment of legal issues and development of strategies tailored to the circumstances of each case."
  },
  {
    number: "04 / COMMITMENT",
    icon: "bi-person-check",
    title: "Client Focus",
    description:
      "Professional attention, responsible communication and a commitment to understanding every client's needs."
  }
];

const teamMembers = [
  {
    name: "Adv. Prabhjot Singh",
    role: "FOUNDING PARTNER",
    image: "/assets/advocate-portrait.webp",
    description:
      "Adv. Prabhjot Singh founded PSA Law Office with a vision to simplify legal access for individuals and businesses alike. He leads the firm's corporate and criminal defence practice and brings a solution-first philosophy to every matter.",
    areas: ["Corporate Law", "Criminal Defense", "Civil Litigation"]
  },
  {
    name: "Adv. Sahajpal Singh",
    role: "SENIOR ASSOCIATE",
    image: "/assets/advocate-portrait.webp",
    description:
      "Adv. Sahajpal Singh handles complex civil litigation and real estate matters, with a track record in high-value property disputes and transactional advisory.",
    areas: ["Civil Litigation", "Real Estate"]
  },
  {
    name: "Adv. Prabhjot Singh",
    role: "ASSOCIATE — FAMILY LAW",
    image: "/assets/pic2.webp",
    description:
      "Specialising in family law matters, Adv. Prabhjot Singh provides sensitive, practical counsel to clients navigating matrimonial disputes, custody proceedings, and succession planning.",
    areas: ["Family Law"]
  },
  {
    name: "Adv. Harsdeep Singh",
    role: "ASSOCIATE — INTELLECTUAL PROPERTY",
    image: "/assets/advocate-portrait.webp",
    description:
      "Adv. Harsdeep Singh advises clients on IP strategy, trademark and copyright matters, and infringement disputes, combining legal precision with a commercial understanding of creative and technology industries.",
    areas: ["Intellectual Property"]
  }
];

export default function AboutPage() {
  return (
    <>
      <SiteNavbar />
      <main className="psa-about">
        <section className="hero about-hero hero-modern">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-7 position-relative">
                <div className="eyebrow mb-3">
                  PSA Law Offices · Advocates &amp; Consultants
                </div>
                <h1>One Dedication Every Legal Need</h1>
                <p className="hero-copy mt-4">
                  At PSA Law Offices, we believe every legal challenge deserves
                  thoughtful strategy, dedicated representation and a commitment
                  to protecting your interests. From complex litigation to
                  personal legal matters, we approach every case with
                  professionalism, integrity and a client-first mindset.
                </p>
                <div className="d-flex flex-wrap gap-2 mt-4 hero-actions">
                  <Link
                    className="btn gold-btn px-4"
                    to="/contact-us#contact-form"
                  >
                    <i className="bi bi-calendar3 me-2"></i>
                    Schedule Consultation
                  </Link>
                  <a
                    className="btn btn-dark px-4"
                    href="tel:+919968382293"
                  >
                    <i className="bi bi-telephone me-2"></i>
                    Call +91 99683 82293
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5" id="firm">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <div className="portrait-card">
                  <img
                    src="/assets/pic2.webp"
                    alt="Founder and advocate Prabhjot Singh"
                    width="329"
                    height="230"
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="portrait-caption">
                    <small>FOUNDER &amp; ADVOCATE</small>
                    <h3>Prabhjot Singh</h3>
                    <span>Advocates, Solicitors &amp; Consultants</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="eyebrow">Our Story</div>
                <h2 className="section-title">
                  Built on Trust.
                  <br />
                  Driven by Justice.
                </h2>
                <div className="gold-line"></div>
                <p>
                  PSA Law Offices is a legal practice dedicated to delivering
                  effective, practical and strategic legal solutions for
                  individuals, businesses and institutions.
                </p>
                <p>
                  Our practice combines legal knowledge, careful preparation
                  and a deep understanding of the legal process to help clients
                  navigate challenging situations with clarity and confidence.
                </p>
                <p>
                  We believe that strong advocacy begins with listening,
                  understanding the client&apos;s objectives and building a
                  thoughtful legal strategy for every matter.
                </p>
                <Link
                  className="btn outline-gold gold-btn mt-3"
                  to="/contact-us"
                >
                  Get in Touch →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="psa-approach distinction mt-5">
          <div className="container">
            <div className="text-center mb-5">
              <div className="eyebrow">Our Approach</div>
              <h2 className="mt-3">The Principles Behind Our Practice</h2>
              <div className="gold-line mx-auto"></div>
              <p className="mx-auto text-secondary" style={{ maxWidth: 650 }}>
                The Chamber aims to provide clear, concise, and practical advice
                with time-bound deliverables. Our global perspective — grounded
                in knowledge of sector-specific local and international laws —
                allows us to bring the right talent to every matter.
              </p>
            </div>

            <div className="row g-4">
              {approachPrinciples.map(({ icon, title, description }) => (
                <div
                  className="col-md-6 col-lg-3 approachHover"
                  key={title}
                >
                  <div className="dist-card bg-white">
                    <div className="psa-approach-icon">
                      <i className={`bi ${icon}`}></i>
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="psa-who mt-5">
          <div className="container">
            <div className="text-center mb-5">
              <div className="eyebrow">Who We Are</div>
              <h2 className="mt-3">A Legal Partner You Can Trust</h2>
              <div className="gold-line mx-auto"></div>
            </div>

            <div className="row g-5">
              <div className="col-lg-6">
                <div className="psa-who-card">
                  <h3>Litigation</h3>
                  <p className="text-secondary">
                    We represent clients across civil and criminal litigation,
                    with particular depth in corporate disputes. Our practice
                    covers Suits for Injunctions, Damages, Defamation, and
                    Recovery; Criminal matters; Arbitration; Tax Disputes;
                    Intellectual Property Infringement; Banking issues;
                    Consumer disputes; and other commercial litigation.
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="psa-who-card">
                  <h3>Transactional &amp; Advisory</h3>
                  <p className="text-secondary">
                    Beyond the courtroom, we assist clients with drafting and
                    vetting commercial contracts, licensing support, corporate
                    policies, and legal opinions. Our transactional practice
                    handles end-to-end corporate needs — from incorporation to
                    the dissolution of firms, companies, trusts, and societies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="firm psa-team mt-5">
          <div className="container">
            <div className="row align-items-end mb-5">
              <div className="col-lg-7">
                <div className="eyebrow">Our Strength</div>
                <h2 className="mt-3 text-white">
                  The Foundation of
                  <br />
                  Our Legal Practice
                </h2>
                <div className="gold-line"></div>
              </div>
              <div className="col-lg-5 text-secondary">
                <p>
                  We bring together legal analysis, strategic thinking and
                  professional commitment to help clients navigate legal
                  matters with confidence.
                </p>
              </div>
            </div>

            <div className="row g-4">
              {practiceStrengths.map(({ number, icon, title, description }) => (
                <div className="col-md-6 col-lg-3" key={number}>
                  <div className="psa-team-card">
                    <div className="team-number">{number}</div>
                    <div className="psa-team-icon mt-3">
                      <i className={`bi ${icon}`}></i>
                    </div>
                    <h3>{title}</h3>
                    <p className="mt-4">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="psa-people-section">
          <div className="container">
            <div className="mb-5">
              <div className="eyebrow">Our People</div>
              <h2 className="section-title">The Team</h2>
              <div className="gold-line"></div>
              <p className="psa-people-subtitle">
                A focused group of advocates with deep expertise across
                practice areas.
              </p>
            </div>

            <div className="row g-4 psa-people-grid">
              {teamMembers.map(({ name, role, image, description, areas }) => (
                <div className="col-md-6 col-lg-3" key={role}>
                  <article className="psa-people-card">
                    <div className="psa-people-avatar">
                      <span>
                        <img
                          src={image}
                          alt="Portrait of an advocate"
                          loading="lazy"
                        />
                      </span>
                    </div>
                    <div className="psa-people-content">
                      <h3>{name}</h3>
                      <div className="psa-people-role">{role}</div>
                      <p>{description}</p>
                      <div className="psa-people-tags">
                        {areas.map((area) => (
                          <span key={area}>{area}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
