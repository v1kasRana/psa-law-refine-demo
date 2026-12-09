import { Link, NavLink } from "react-router-dom";

export default function SiteNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img
            className="brand-logo"
            src="/assets/psa_log_removebg.png"
            alt="PSA Law Offices"
            width="1619"
            height="971"
            decoding="async"
            loading="eager"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#site-nav"
          aria-controls="site-nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="site-nav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
              <li className="nav-item">
              <NavLink className="nav-link" to="/practice-areas">Practice Areas</NavLink>
            </li>
            {/* <li className="nav-item dropdown">
              <NavLink
                className={({ isActive }) =>
                  `nav-link dropdown-toggle${isActive ? " active fw-bold" : ""}`
                }
                data-bs-toggle="dropdown"
                to="/practice-areas"
              >
                Practice Areas
              </NavLink>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/practice-areas">
                    Writs &amp; Constitutional Remedies
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/#criminal">
                    Criminal Defence
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/#civil">
                    Civil Litigation
                  </Link>
                </li>
              </ul>
            </li> */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/about-us">About Us</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/team">THE TEAM</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact-us">Contact</NavLink>
            </li>
            <li className="nav-item ms-lg-3">
              <a className="nav-link" href="tel:+918448609970">
                <i className="bi bi-telephone-fill text-warning"></i>
                {" +91 84486 09970"}
              </a>
            </li>
            <li className="nav-item ms-lg-2">
              <Link className="btn gold-btn btn-sm px-3" to="/contact-us#contact-form">
                Consult Now
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
