import { Link } from "react-router-dom";
import SpotlightCard from "../components/SpotlightCard.jsx";

export default function AboutPage() {
  return (
    <>
    {"\n"}
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
      {"\n"}
      <div className="container">
        {"\n"}
        <Link className="navbar-brand" to="/">
          <img alt="PSA Law Offices" className="brand-logo" src="/assets/psa-logo.webp" width="1619" height="971" decoding="async" loading="eager" />
        </Link>
        {"\n"}
        <button className="navbar-toggler" data-bs-target="#nav" data-bs-toggle="collapse" type="button">
          <span className="navbar-toggler-icon"></span>
        </button>
        {"\n"}
        <div className="collapse navbar-collapse" id="nav">
          {"\n"}
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {"\n"}
            <li className="nav-item">
              <Link className="nav-link" to="/">
                {"Home"}
              </Link>
            </li>
            {"\n"}
            <li className="nav-item dropdown">
              <Link className="nav-link dropdown-toggle" data-bs-toggle="dropdown" to="/practice-areas">
                {"Practice Areas"}
              </Link>
              {"\n"}
              <ul className="dropdown-menu">
                {"\n"}
                <li>
                  <Link className="dropdown-item" to="/practice-areas">
                    {"Writs & Constitutional Remedies"}
                  </Link>
                </li>
                {"\n"}
                <li>
                  <Link className="dropdown-item" to="/#criminal">
                    {"Criminal Defence"}
                  </Link>
                </li>
                {"\n"}
                <li>
                  <Link className="dropdown-item" to="/#civil">
                    {"Civil Litigation"}
                  </Link>
                </li>
                {"\n"}
              </ul>
              {"\n"}
            </li>
            {"\n"}
            <li className="nav-item">
              <Link className="nav-link" to="/about-us">
                {"About Us"}
              </Link>
            </li>
            {"\n"}
            <li className="nav-item">
              <Link className="nav-link" to="/contact-us">
                {"Contact"}
              </Link>
            </li>
            {"\n"}
            <li className="nav-item ms-lg-3">
              <a className="nav-link" href="tel:+918448609970">
                <i className="bi bi-telephone-fill text-warning"></i>
                {" +91 84486 09970"}
              </a>
            </li>
            {"\n"}
            <li className="nav-item ms-lg-2">
              <Link className="btn gold-btn btn-sm px-3" to="/contact-us#contact-form">
                {"Consult Now"}
              </Link>
            </li>
            {"\n"}
          </ul>
          {"\n"}
        </div>
        {"\n"}
      </div>
      {"\n"}
    </nav>
    {"\n ABOUT PAGE CONTENT \n"}
    <div className="psa-about">
      {"\n"}
      <section className="">
        {"\n"}
        {"\n"}
        <section className="hero about-hero hero-modern">
          {"\n"}
          <div className="container">
            {"\n"}
            <div className="row align-items-center g-5">
              {"\n"}
              <div className="col-lg-7 position-relative">
                {"\n"}
                <div className="eyebrow mb-3">
                  {"PSA Law Offices · Advocates & Consultants"}
                </div>
                {"\n"}
                <h1>
                  {"One Dedication Every Legal Need"}
                </h1>
                {"\n"}
                <p className="hero-copy mt-4">
                  {"At PSA Law Offices, we believe every legal challenge deserves thoughtful strategy, dedicated representation and a commitment to protecting your interests.\n                     From complex litigation to personal legal matters, we approach every case with professionalism, integrity and a client-first mindset."}
                </p>
                {"\n"}
                <div className="d-flex flex-wrap gap-2 mt-4 hero-actions">
                  <Link className="btn gold-btn px-4" to="/contact-us#contact-form">
                    <i className="bi bi-calendar3 me-2"></i>
                    {"Schedule Consultation"}
                  </Link>
                  <a className="btn btn-dark px-4" href="tel:+919968382293">
                    <i className="bi bi-telephone me-2"></i>
                    {"Call +91 99683 82293"}
                  </a>
                </div>
                {"\n"}
              </div>
              {"\n"}
              {"\n"}
              {"\n"}
              {"\n"}
              {"\n"}
              {"\n"}
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
        </section>
        {"\n"}
        {"\n"}
        <section className="mt-5" id="firm">
          {"\n"}
          <div className="container">
            {"\n"}
            <div className="row align-items-center">
              {"\n"}
              <div className="col-lg-5">
                {"\n"}
                {"\n"}
                {"\n"}
                {"\n"}
                {"\n"}
                <SpotlightCard className="portrait-card rb-spotlight-card">
                  {"\n"}
                  <img alt="Founder and advocate portrait" src="/assets/pic2.webp" width="960" height="1280" decoding="async" loading="lazy" />
                  {"\n"}
                  <div className="portrait-caption">
                    {"\n"}
                    <small>
                      {"FOUNDER & ADVOCATE"}
                    </small>
                    {"\n"}
                    <h3>
                      {"Prabhjot Singh"}
                    </h3>
                    {"\n"}
                    <span>
                      {"Advocates, Solicitors & Consultants"}
                    </span>
                    {"\n"}
                  </div>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-lg-7">
                {"\n"}
                <div className="eyebrow">
                  {"Our Story"}
                </div>
                {"\n"}
                <h1 className="section-title">
                  {"Built on Trust."}
                  <br />
                  {"\n                        Driven by Justice.\n"}
                  <div className="gold-line"></div>
                  {"\n"}
                  <p>
                    {"\n                        PSA Law Offices is a legal practice dedicated to\n                        delivering effective, practical and strategic legal\n                        solutions for individuals, businesses and institutions.\n                    "}
                  </p>
                  {"\n"}
                  <p>
                    {"\n                        Our practice combines legal knowledge, careful\n                        preparation and a deep understanding of the legal\n                        process to help clients navigate challenging\n                        situations with clarity and confidence.\n                    "}
                  </p>
                  {"\n"}
                  <p>
                    {"\n                        We believe that strong advocacy begins with listening,\n                        understanding the client's objectives and building\n                        a thoughtful legal strategy for every matter.\n                    "}
                  </p>
                  {"\n"}
                  <Link className="btn outline-gold gold-btn mt-3" to="/contact-us#contact-form">
                    {"Get in Touch →"}
                  </Link>
                  {"\n"}
                </h1>
              </div>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
        </section>
        {"\n"}
        {"\n"}
        <section className="psa-approach distinction mt-5">
          {"\n"}
          <div className="container">
            {"\n"}
            <div className="text-center mb-5">
              {"\n"}
              <div className="eyebrow">
                {"Our Approach"}
              </div>
              {"\n"}
              <h1 className="mt-3">
                {"The Principles Behind Our Practice"}
              </h1>
              {"\n"}
              <div className="gold-line mx-auto"></div>
              {"\n"}
              <p className="mx-auto text-secondary" style={{"maxWidth":"650px"}}>
                {"\n                    The Chamber aims to provide clear, concise, and practical advice with time-bound deliverables. Our global perspective — grounded in knowledge of sector-specific local and international laws — allows us to bring the right talent to every matter.\n                "}
              </p>
              {"\n"}
            </div>
            {"\n"}
            <div className="row g-4">
              {"\n"}
              <div className="col-md-6 col-lg-3 approachHover">
                {"\n"}
                <SpotlightCard className="dist-card bg-white rb-spotlight-card">
                  {"\n"}
                  <div className="psa-approach-icon">
                    {"\n"}
                    <i className="bi bi-bank"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Solution-Driven"}
                  </h4>
                  {"\n"}
                  <p>
                    {"\n                            Every engagement begins with understanding the client's objective. We build strategy around outcomes, not process.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-md-6 col-lg-3 approachHover">
                {"\n"}
                <SpotlightCard className="dist-card bg-white rb-spotlight-card">
                  {"\n"}
                  <div className="psa-approach-icon">
                    {"\n"}
                    <i className="bi bi-clock"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Turnaround Time"}
                  </h4>
                  {"\n"}
                  <p>
                    {"\n                            We place a premium on speed without sacrificing rigour. Clients receive clear timelines and we hold ourselves to them.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-md-6 col-lg-3 approachHover">
                {"\n"}
                <SpotlightCard className="dist-card bg-white rb-spotlight-card">
                  {"\n"}
                  <div className="psa-approach-icon">
                    {"\n"}
                    <i className="bi bi-shield-lock"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Strict Confidentiality"}
                  </h4>
                  {"\n"}
                  <p>
                    {"\n                           All client information is handled with utmost discretion, ensuring privacy, trust, and confidentiality in every legal engagement.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-md-6 col-lg-3 approachHover">
                {"\n"}
                <SpotlightCard className="dist-card bg-white rb-spotlight-card">
                  {"\n"}
                  <div className="psa-approach-icon">
                    {"\n"}
                    <i className="bi bi-lightbulb"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Pragmatic Advice"}
                  </h4>
                  {"\n"}
                  <p>
                    {"\n                            Innovative, commercially sound solutions that best suit the client's business needs — not textbook answers.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
        </section>
        {"\n"}
        {"\n"}
        <section className="psa-who mt-5">
          {"\n"}
          <div className="container">
            {"\n"}
            <div className="text-center mb-5">
              {"\n"}
              <div className="eyebrow">
                {"Who We Are"}
              </div>
              {"\n"}
              <h1 className="mt-3">
                {"A Legal Partner You Can Trust"}
              </h1>
              {"\n"}
              <div className="gold-line mx-auto"></div>
              {"\n"}
            </div>
            {"\n"}
            <div className="row g-5">
              {"\n"}
              <div className="col-lg-6">
                {"\n"}
                <SpotlightCard className="psa-who-card rb-spotlight-card">
                  {"\n"}
                  <h4>
                    {"Litigation"}
                  </h4>
                  {"\n"}
                  <p className="text-secondary">
                    {"\n                            We represent clients across civil and criminal litigation, with particular depth in corporate disputes. Our practice covers Suits for Injunctions, Damages, Defamation, and Recovery; Criminal matters; Arbitration; Tax Disputes; Intellectual Property Infringement; Banking issues; Consumer disputes; and other commercial litigation.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-lg-6">
                {"\n"}
                <SpotlightCard className="psa-who-card rb-spotlight-card">
                  {"\n"}
                  <h4>
                    {"Transactional & Advisory"}
                  </h4>
                  {"\n"}
                  <p className="text-secondary">
                    {"\n                           Beyond the courtroom, we assist clients with drafting and vetting commercial contracts, licensing support, corporate policies, and legal opinions. Our transactional practice handles end-to-end corporate needs — from incorporation to the dissolution of firms, companies, trusts, and societies.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
        </section>
        {"\n"}
        {"\n"}
        <section className="firm psa-team mt-5">
          {"\n"}
          <div className="container">
            {"\n"}
            <div className="row align-items-end mb-5">
              {"\n"}
              <div className="col-lg-7">
                {"\n"}
                <div className="eyebrow">
                  {"Our Strength"}
                </div>
                {"\n"}
                <h1 className="mt-3 text-white">
                  {"\n                        The Foundation of"}
                  <br />
                  {"\n                        Our Legal Practice\n                    "}
                </h1>
                {"\n"}
                <div className="gold-line"></div>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-lg-5 text-secondary">
                {"\n"}
                <p>
                  {"\n                        We bring together legal analysis, strategic thinking\n                        and professional commitment to help clients navigate\n                        legal matters with confidence.\n                    "}
                </p>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            <div className="row g-4">
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-team-card rb-spotlight-card">
                  {"\n"}
                  <div className="team-number">
                    {"01 / ADVOCACY"}
                  </div>
                  {"\n"}
                  <div className="psa-team-icon mt-3">
                    {"\n"}
                    <i className="bi bi-hammer"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Strong Representation"}
                  </h4>
                  {"\n"}
                  <p className="mt-4">
                    {"\n                            Dedicated legal representation with a focus\n                            on preparation, strategy and protecting\n                            the client's legal interests.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-team-card rb-spotlight-card">
                  {"\n"}
                  <div className="team-number">
                    {"02 / ADVISORY"}
                  </div>
                  {"\n"}
                  <div className="psa-team-icon mt-3">
                    {"\n"}
                    <i className="bi bi-file-earmark-text"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Practical Advice"}
                  </h4>
                  {"\n"}
                  <p className="mt-4">
                    {"\n                            Clear and practical guidance to help clients\n                            understand legal risks, options and\n                            appropriate courses of action.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-team-card rb-spotlight-card">
                  {"\n"}
                  <div className="team-number">
                    {"03 / STRATEGY"}
                  </div>
                  {"\n"}
                  <div className="psa-team-icon mt-3">
                    {"\n"}
                    <i className="bi bi-diagram-3"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Strategic Approach"}
                  </h4>
                  {"\n"}
                  <p className="mt-4">
                    {"\n                            Careful assessment of legal issues and\n                            development of strategies tailored\n                            to the circumstances of each case.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-team-card rb-spotlight-card">
                  {"\n"}
                  <div className="team-number">
                    {"04 / COMMITMENT"}
                  </div>
                  {"\n"}
                  <div className="psa-team-icon mt-3">
                    {"\n"}
                    <i className="bi bi-person-check"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <h4>
                    {"Client Focus"}
                  </h4>
                  {"\n"}
                  <p className="mt-4">
                    {"\n                            Professional attention, responsible\n                            communication and a commitment to\n                            understanding every client's needs.\n                        "}
                  </p>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
        </section>
        {"\n"}
        {"\n"}
        <section className="psa-people-section">
          {"\n"}
          <div className="container">
            {"\n"}
            <div className="mb-5">
              {"\n"}
              <div className="eyebrow">
                {"OUR PEOPLE"}
              </div>
              {"\n"}
              <h1 className="section-title">
                {"The Team"}
              </h1>
              {"\n"}
              <div className="gold-line"></div>
              {"\n"}
              <p className="psa-people-subtitle">
                {"\n                A focused group of advocates with deep expertise across practice areas.\n            "}
              </p>
              {"\n"}
            </div>
            {"\n"}
            <div className="row g-4 psa-people-grid">
              {"\n"}
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-people-card rb-spotlight-card">
                  {"\n"}
                  <div className="psa-people-avatar">
                    {"\n"}
                    <span>
                      <img alt="Founder and advocate portrait" src="/assets/advocate-portrait.webp" width="329" height="230" decoding="async" loading="lazy" />
                    </span>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div className="psa-people-content">
                    {"\n"}
                    <h4>
                      {"Adv. Prabhjot Singh"}
                    </h4>
                    {"\n"}
                    <div className="psa-people-role">
                      {"FOUNDING PARTNER"}
                    </div>
                    {"\n"}
                    <p>
                      {"\n                            Adv. Prabhjot Singh founded PSA Law Office with a vision to simplify legal access for individuals and businesses alike. He leads the firm's corporate and criminal defence practice and brings a solution-first philosophy to every matter.\n                        "}
                    </p>
                    {"\n"}
                    <div className="psa-people-tags">
                      {"\n"}
                      <span>
                        {"Corporate Law"}
                      </span>
                      {"\n"}
                      <span>
                        {"Criminal Defense"}
                      </span>
                      {"\n"}
                      <span>
                        {"Civil Litigation"}
                      </span>
                      {"\n"}
                    </div>
                    {"\n"}
                  </div>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-people-card rb-spotlight-card">
                  {"\n"}
                  <div className="psa-people-avatar">
                    {"\n"}
                    <span>
                      <img alt="Founder and advocate portrait" src="/assets/advocate-portrait.webp" width="329" height="230" decoding="async" loading="lazy" />
                    </span>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div className="psa-people-content">
                    {"\n"}
                    <h4>
                      {"Adv. Sahajpal Singh"}
                    </h4>
                    {"\n"}
                    <div className="psa-people-role">
                      {"SENIOR ASSOCIATE"}
                    </div>
                    {"\n"}
                    <p>
                      {"\n                            Adv. Sahajpal Singh handles complex civil litigation and real estate matters, with a track record in high-value property disputes and transactional advisory.\n                        "}
                    </p>
                    {"\n"}
                    <div className="psa-people-tags">
                      {"\n"}
                      <span>
                        {"Civil Litigation"}
                      </span>
                      {"\n"}
                      <span>
                        {"Real Estate"}
                      </span>
                      {"\n"}
                    </div>
                    {"\n"}
                  </div>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-people-card rb-spotlight-card">
                  {"\n"}
                  <div className="psa-people-avatar">
                    {"\n"}
                    <span>
                      <img alt="Founder and advocate portrait" src="/assets/pic2.webp" width="960" height="1280" decoding="async" loading="lazy" />
                    </span>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div className="psa-people-content">
                    {"\n"}
                    <h4>
                      {"Adv. Prabhjot Singh"}
                    </h4>
                    {"\n"}
                    <div className="psa-people-role">
                      {"ASSOCIATE — FAMILY LAW"}
                    </div>
                    {"\n"}
                    <p>
                      {"\n                            Specialising in family law matters, Adv. Prabhjot Singh provides sensitive, practical counsel to clients navigating matrimonial disputes, custody proceedings, and succession planning.\n                        "}
                    </p>
                    {"\n"}
                    <div className="psa-people-tags">
                      {"\n"}
                      <span>
                        {"Family Law"}
                      </span>
                      {"\n"}
                    </div>
                    {"\n"}
                  </div>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
              {"\n"}
              <div className="col-md-6 col-lg-3">
                {"\n"}
                <SpotlightCard className="psa-people-card rb-spotlight-card">
                  {"\n"}
                  <div className="psa-people-avatar">
                    {"\n"}
                    <span>
                      <img alt="Founder and advocate portrait" src="/assets/advocate-portrait.webp" width="329" height="230" decoding="async" loading="lazy" />
                    </span>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div className="psa-people-content">
                    {"\n"}
                    <h4>
                      {"Adv. Harsdeep Singh"}
                    </h4>
                    {"\n"}
                    <div className="psa-people-role">
                      {"ASSOCIATE — INTELLECTUAL PROPERTY"}
                    </div>
                    {"\n"}
                    <p>
                      {"\n                            Adv. Harsdeep Singh advises clients on IP strategy, trademark and copyright matters, and infringement disputes, combining legal precision with a commercial understanding of creative and technology industries.\n                        "}
                    </p>
                    {"\n"}
                    <div className="psa-people-tags">
                      {"\n"}
                      <span>
                        {"Intellectual Property"}
                      </span>
                      {"\n"}
                    </div>
                    {"\n"}
                  </div>
                  {"\n"}
                </SpotlightCard>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
        </section>
        {"\n"}
      </section>
      {"\n"}
    </div>
    {"\n"}
    <footer className="footer">
      {"\n"}
      <div className="container">
        {"\n"}
        <div className="row g-4">
          {"\n"}
          <div className="col-lg-3">
            <img alt="PSA Law Offices" className="footer-logo" src="/assets/psa-logo.webp" width="1619" height="971" decoding="async" loading="lazy" />
            {"\n"}
            <p className="mt-3">
              {"A dedicated litigation practice handling writ, criminal, and civil matters before the Supreme Court, High Courts, and trial courts since 2023."}
            </p>
            {"\n"}
            <div className="social">
              <span aria-disabled="true" aria-label="LinkedIn" tabIndex="-1" title="Social profile link not configured">
                <i className="bi bi-linkedin"></i>
              </span>
              <span aria-disabled="true" aria-label="X" tabIndex="-1" title="Social profile link not configured">
                <i className="bi bi-twitter-x"></i>
              </span>
              <span aria-disabled="true" aria-label="YouTube" tabIndex="-1" title="Social profile link not configured">
                <i className="bi bi-youtube"></i>
              </span>
            </div>
            {"\n"}
          </div>
          {"\n"}
          <div className="col-6 col-lg-2">
            {"\n"}
            <h5>
              {"Explore"}
            </h5>
            <Link to="/#firm">
              {"About Us"}
            </Link>
            <Link to="/practice-areas">
              {"Practice Areas"}
            </Link>
            <Link to="/about-us">
              {"The Team"}
            </Link>
            <span aria-disabled="true" tabIndex="-1" title="Insights section not published">
              {"Insights & Updates"}
            </span>
          </div>
          {"\n"}
          <div className="col-6 col-lg-3">
            {"\n"}
            <h5>
              {"Practice Areas"}
            </h5>
            <Link to="/practice-areas">
              {"Writs & Constitutional Remedies"}
            </Link>
            <Link to="/#criminal">
              {"Criminal Defence"}
            </Link>
            <Link to="/#civil">
              {"Civil Litigation"}
            </Link>
            <Link to="/practice-areas">
              {"Other Practice Areas"}
            </Link>
          </div>
          {"\n"}
          <div className="col-lg-4">
            {"\n"}
            <h5>
              {"Contact Us"}
            </h5>
            {"\n"}
            <p>
              <i className="bi bi-geo-alt-fill text-warning me-2"></i>
              {"Greater Noida (Head Office)\n                        "}
              <br />
              {"Noida, Uttar Pradesh — 201310"}
            </p>
            {"\n"}
            <p>
              <i className="bi bi-telephone-fill text-warning me-2"></i>
              {"+91 84486 09970"}
            </p>
            {"\n"}
            <p>
              <i className="bi bi-envelope-fill text-warning me-2"></i>
              {"prabhjotsingh@psalawoffice.com"}
            </p>
            {"\n"}
            <p>
              <i className="bi bi-clock-fill text-warning me-2"></i>
              {"Mon–Sat: 10:00 AM – 7:00 PM"}
            </p>
            {"\n"}
          </div>
          {"\n"}
        </div>
        {"\n"}
        <div className="footer-bottom d-flex flex-wrap justify-content-between gap-2">
          <span>
            {"© 2026 PSA Law Offices — Advocates, Solicitors & Consultants. All rights reserved."}
          </span>
          <span>
            <Link className="d-inline" to="/terms#bar-council-disclaimer">
              {"Bar Council Disclaimer"}
            </Link>
            {"  |  "}
            <Link className="d-inline" to="/privacy-policy">
              {"Privacy Policy"}
            </Link>
            {"  |  "}
            <Link className="d-inline" to="/terms">
              {"Terms of Use"}
            </Link>
            {"  |  "}
            <a className="d-inline" href="/sitemap.xml">
              {"Sitemap"}
            </a>
          </span>
        </div>
        {"\n"}
      </div>
      {"\n"}
    </footer>
    {"\n"}
    </>
  );
}
