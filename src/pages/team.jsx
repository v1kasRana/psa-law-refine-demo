import { Link } from "react-router-dom";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteNavbar from "../components/SiteNavbar.jsx";

const teamMembers = [
  {
    name: "Adv. Prabhjot Singh",
    role: "FOUNDING PARTNER",
    image: "/assets/pic2.png",
    description:
      "Adv. Prabhjot Singh founded PSA Law Offices and supports clients across the firm's corporate, criminal defence, and civil practice areas.",
    areas: ["Corporate Law", "Criminal Defense", "Civil Litigation"]
  },
  {
    name: "Adv. Sahajpal Singh",
    role: "SENIOR ASSOCIATE",
    image: "/assets/pic3.png",
    description:
      "Adv. Sahajpal Singh supports clients in civil litigation and real estate matters.",
    areas: ["Civil Litigation", "Real Estate"]
  },
  {
    name: "Adv. Prabhjot Singh",
    role: "ASSOCIATE — FAMILY LAW",
    image: "/assets/pic4.png",
    description:
      "Adv. Prabhjot Singh assists clients with family law matters, including matrimonial, custody, and succession enquiries.",
    areas: ["Family Law"]
  },
  {
    name: "Adv. Harsdeep Singh",
    role: "ASSOCIATE — INTELLECTUAL PROPERTY",
    image: "/assets/advocate-portrait.webp",
    description:
      "Adv. Harsdeep Singh supports clients with trademark, copyright, and intellectual property enquiries.",
    areas: ["Intellectual Property"]
  }
];

export default function TeamPage() {
  return (
    <>
      <SiteNavbar />
      <main className="psa-team-page">
        <section className="hero hero-modern">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <div className="eyebrow mb-3">Our People</div>
                <h1>Meet the Team</h1>
                <p className="hero-copy mt-4">
                  Our team comprises dedicated advocates and legal professionals with extensive experience across diverse practice areas. We combine legal expertise, strategic thinking, and a client-focused approach to deliver effective representation and practical solutions. Committed to integrity, professionalism, and excellence, we work collaboratively to protect our clients' interests and achieve the best possible legal outcomes.
                </p>
                <Link
                  className="btn gold-btn px-4 mt-3"
                  to="/contact-us#contact-form"
                >
                  Contact Our Team
                </Link>
              </div>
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
                A dedicated team of skilled advocates bringing extensive legal knowledge, practical experience, and strategic insight across diverse practice areas to deliver reliable, client-focused legal representation.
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
                          alt="Portrait of a PSA Law Offices advocate"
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
