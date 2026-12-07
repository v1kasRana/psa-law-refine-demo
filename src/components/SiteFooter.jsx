import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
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
                <a href="mailto:prabhjotsingh@psalawoffice.com" aria-label="Email PSA Law Offices">
                    <i className="bi bi-envelope"></i>
                </a>
                <a href="tel:+918448609970" aria-label="Call PSA Law Offices">
                    <i className="bi bi-telephone"></i>
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Greater+Noida+Office+Noida+Uttar+Pradesh+201310"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View office location"
                >
                    <i className="bi bi-geo-alt"></i>
                </a>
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
  );
}
