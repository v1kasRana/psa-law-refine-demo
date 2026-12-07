import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";

export default function PracticesPage() {
  return (
    <>
    <style>{".jsx-inline-style-0 { color: var(--gold2) !important; }"}</style>
    {"\n NAVBAR \n"}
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
              <Link className="nav-link dropdown-toggle active fw-bold jsx-inline-style-0" data-bs-toggle="dropdown" to="/practice-areas">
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
              <Link className="nav-link" to="/#firm">
                {"The Firm"}
              </Link>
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
    {"\n HERO / PAGE HEADER \n "}
    <header className="page-header-band text-center">
      {"\n"}
      <div className="container">
        {"\n"}
        <span className="eyebrow">
          {"LEGAL EXPERTISE"}
        </span>
        {"\n"}
        <h1>
          {"Our Practice Areas"}
        </h1>
        {"\n"}
        <p>
          {"Deep expertise across the legal matters that affect businesses and individuals most. Every case is handled with precision, strategy, and care."}
        </p>
        {"\n"}
      </div>
      {"\n"}
    </header>
    {"\n"}
    <section className="hero hero-modern contact-hero">
      {"\n"}
      <div className="container py-lg-5">
        {"\n"}
        <div className="row align-items-center g-5">
          {"\n"}
          <div className="col-lg-7">
            {"\n"}
            <span className="eyebrow">
              {"LEGAL EXPERTISE"}
            </span>
            {"\n"}
            <h1 className="contact-heading mt-3">
              {"\n            Let's Discuss Your\n            "}
              <span>
                {"Legal Matter."}
              </span>
              {"\n"}
            </h1>
            {"\n"}
            <p className="contact-description mt-4">
              {"\n           Deep expertise across the legal matters that affect businesses and individuals most. Every case is handled with precision, strategy, and care.\n          "}
            </p>
            {"\n"}
            <div className="contact-trust mt-4">
              {"\n"}
              <i className="bi bi-shield-check"></i>
              {"\n            Confidential communication · Professional legal assistance\n          "}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <div className="col-lg-5">
            {"\n"}
          </div>
          {"\n"}
        </div>
        {"\n"}
      </div>
      {"\n"}
    </section>
    {"\n STICKY QUICK JUMP NAVIGATION \n"}
    <div className="pa-filter-bar d-none d-md-block">
      {"\n"}
      <div className="container text-center">
        {"\n"}
        <div className="d-flex justify-content-center flex-wrap gap-2">
          {"\n"}
          <Link className="pa-filter-btn active" to="/practice-areas#corporate-law">
            {"01. Corporate Law"}
          </Link>
          {"\n"}
          <Link className="pa-filter-btn" to="/practice-areas#civil-litigation">
            {"02. Civil Litigation"}
          </Link>
          {"\n"}
          <Link className="pa-filter-btn" to="/practice-areas#family-law">
            {"03. Family Law"}
          </Link>
          {"\n"}
          <Link className="pa-filter-btn" to="/practice-areas#real-estate">
            {"04. Real Estate"}
          </Link>
          {"\n"}
          <Link className="pa-filter-btn" to="/practice-areas#criminal-defense">
            {"05. Criminal Defense"}
          </Link>
          {"\n"}
          <Link className="pa-filter-btn" to="/practice-areas#intellectual-property">
            {"06. Intellectual Property"}
          </Link>
          {"\n"}
        </div>
        {"\n"}
      </div>
      {"\n"}
    </div>
    {"\n PRACTICE AREAS CONTAINER (Populated cleanly via HTML + enhanced with jQuery) \n"}
    <main id="practice-areas-wrapper">
      {"\n"}
      {"\n"}
      <section className="practice-detail-row bg-white" id="corporate-law">
        {"\n"}
        <div className="container">
          {"\n"}
          <div className="row g-5 align-items-start">
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <div className="pa-meta-header">
                {"\n"}
                <span className="pa-num">
                  {"01"}
                </span>
                {"\n"}
                <div className="pa-icon-box">
                  <i className="bi bi-building"></i>
                </div>
                {"\n"}
              </div>
              {"\n"}
              <h2 className="pa-title">
                {"Corporate Law"}
              </h2>
              {"\n"}
              <p className="pa-desc">
                {"We advise businesses at every stage from incorporation and governance to complex mergers, acquisitions, and commercial contracts. Our corporate team understands that legal clarity is the foundation of business success."}
              </p>
              {"\n"}
              <ul className="pa-checklist">
                {"\n"}
                <li>
                  {"Company incorporation and structuring"}
                </li>
                {"\n"}
                <li>
                  {"Mergers, acquisitions & due diligence"}
                </li>
                {"\n"}
                <li>
                  {"Shareholder agreements and governance"}
                </li>
                {"\n"}
                <li>
                  {"Commercial contracts and negotiations"}
                </li>
                {"\n"}
                <li>
                  {"Regulatory compliance and advisory"}
                </li>
                {"\n"}
              </ul>
              {"\n"}
              <div className="case-highlight-box">
                {"\n"}
                <span className="case-highlight-label">
                  {"CASE HIGHLIGHT"}
                </span>
                {"\n"}
                <p>
                  {"Successfully structured a cross-border acquisition for a technology firm, navigating multi-jurisdictional regulatory approvals within a compressed timeline."}
                </p>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <SpotlightCard className="testimonial-card rb-spotlight-card">
                {"\n"}
                <i className="bi bi-quote quote-icon"></i>
                {"\n"}
                <p className="testimonial-text">
                  {"\"PSA Law Office gave us the confidence to close our biggest deal yet. Their corporate team was meticulous and always available.\""}
                </p>
                {"\n"}
                <div className="testimonial-author">
                  {"— Managing Director, Tech Startup"}
                </div>
                {"\n"}
              </SpotlightCard>
              {"\n"}
              <SpotlightCard className="partner-card rb-spotlight-card">
                {"\n"}
                <img alt="Adv. Prabhjot Singh" className="partner-avatar" src="/assets/pic2.webp" width="960" height="1280" decoding="async" loading="lazy" />
                {"\n"}
                <div className="partner-info">
                  {"\n"}
                  <h4>
                    {"Adv. Prabhjot Singh"}
                  </h4>
                  {"\n"}
                  <span className="partner-role">
                    {"Senior Partner, Corporate Practice"}
                  </span>
                  {"\n"}
                  <p className="partner-bio">
                    {"Over 18 years advising startups, SMEs, and listed companies on corporate transactions and governance."}
                  </p>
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
      {"\n"}
      <section className="practice-detail-row bg-ivory" id="civil-litigation">
        {"\n"}
        <div className="container">
          {"\n"}
          <div className="row g-5 align-items-start">
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <div className="pa-meta-header">
                {"\n"}
                <span className="pa-num">
                  {"02"}
                </span>
                {"\n"}
                <div className="pa-icon-box">
                  <i className="bi bi-bank"></i>
                </div>
                {"\n"}
              </div>
              {"\n"}
              <h2 className="pa-title">
                {"Civil Litigation"}
              </h2>
              {"\n"}
              <p className="pa-desc">
                {"Our litigation team brings strategic thinking and courtroom experience to every dispute. We represent clients in civil courts across all levels, pursuing outcomes that protect your rights and interests."}
              </p>
              {"\n"}
              <ul className="pa-checklist">
                {"\n"}
                <li>
                  {"Commercial and contractual disputes"}
                </li>
                {"\n"}
                <li>
                  {"Property and title litigation"}
                </li>
                {"\n"}
                <li>
                  {"Injunctions and urgent relief"}
                </li>
                {"\n"}
                <li>
                  {"Debt recovery and enforcement"}
                </li>
                {"\n"}
                <li>
                  {"Appellate advocacy"}
                </li>
                {"\n"}
              </ul>
              {"\n"}
              <div className="case-highlight-box">
                {"\n"}
                <span className="case-highlight-label">
                  {"CASE HIGHLIGHT"}
                </span>
                {"\n"}
                <p>
                  {"Secured a significant injunction for a client protecting proprietary business assets from misappropriation, with judgment delivered within 30 days of filing."}
                </p>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <SpotlightCard className="testimonial-card rb-spotlight-card">
                {"\n"}
                <i className="bi bi-quote quote-icon"></i>
                {"\n"}
                <p className="testimonial-text">
                  {"\"They fought for us when no one else would. The result exceeded our expectations — professional, thorough, and relentless.\""}
                </p>
                {"\n"}
                <div className="testimonial-author">
                  {"— Business Owner, Delhi"}
                </div>
                {"\n"}
              </SpotlightCard>
              {"\n"}
              <SpotlightCard className="partner-card rb-spotlight-card">
                {"\n"}
                <img alt="Adv. Sahajpal Singh" className="partner-avatar" src="/assets/advocate-portrait.webp" width="329" height="230" decoding="async" loading="lazy" />
                {"\n"}
                <div className="partner-info">
                  {"\n"}
                  <h4>
                    {"Adv. Sahajpal Singh"}
                  </h4>
                  {"\n"}
                  <span className="partner-role">
                    {"Partner, Litigation"}
                  </span>
                  {"\n"}
                  <p className="partner-bio">
                    {"A seasoned litigator with a track record of complex commercial disputes before High Courts and tribunals."}
                  </p>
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
      {"\n"}
      <section className="practice-detail-row bg-white" id="family-law">
        {"\n"}
        <div className="container">
          {"\n"}
          <div className="row g-5 align-items-start">
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <div className="pa-meta-header">
                {"\n"}
                <span className="pa-num">
                  {"03"}
                </span>
                {"\n"}
                <div className="pa-icon-box">
                  <i className="bi bi-people"></i>
                </div>
                {"\n"}
              </div>
              {"\n"}
              <h2 className="pa-title">
                {"Family Law"}
              </h2>
              {"\n"}
              <p className="pa-desc">
                {"Family legal matters require both legal expertise and human sensitivity. We guide clients through divorce, custody, maintenance, and succession with discretion and compassion."}
              </p>
              {"\n"}
              <ul className="pa-checklist">
                {"\n"}
                <li>
                  {"Divorce and judicial separation"}
                </li>
                {"\n"}
                <li>
                  {"Child custody and guardianship"}
                </li>
                {"\n"}
                <li>
                  {"Maintenance and alimony"}
                </li>
                {"\n"}
                <li>
                  {"Domestic violence protection"}
                </li>
                {"\n"}
                <li>
                  {"Succession and inheritance"}
                </li>
                {"\n"}
              </ul>
              {"\n"}
              <div className="case-highlight-box">
                {"\n"}
                <span className="case-highlight-label">
                  {"CASE HIGHLIGHT"}
                </span>
                {"\n"}
                <p>
                  {"Negotiated a comprehensive custody and maintenance settlement for a client, avoiding prolonged litigation and protecting the best interests of the children involved."}
                </p>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <SpotlightCard className="testimonial-card rb-spotlight-card">
                {"\n"}
                <i className="bi bi-quote quote-icon"></i>
                {"\n"}
                <p className="testimonial-text">
                  {"\"During the most difficult time of my life, PSA Law Office was a steady, reassuring presence. I felt heard and supported throughout.\""}
                </p>
                {"\n"}
                <div className="testimonial-author">
                  {"— Client, Family Law Matter"}
                </div>
                {"\n"}
              </SpotlightCard>
              {"\n"}
              <SpotlightCard className="partner-card rb-spotlight-card">
                {"\n"}
                <img alt="Adv. Prabhjot Singh" className="partner-avatar" src="/assets/pic2.webp" width="960" height="1280" decoding="async" loading="lazy" />
                {"\n"}
                <div className="partner-info">
                  {"\n"}
                  <h4>
                    {"Adv. Prabhjot Singh"}
                  </h4>
                  {"\n"}
                  <span className="partner-role">
                    {"Family Law"}
                  </span>
                  {"\n"}
                  <p className="partner-bio">
                    {"Specialises in sensitive family matters, with a focus on achieving amicable resolutions wherever possible."}
                  </p>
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
      {"\n"}
      <section className="practice-detail-row bg-ivory" id="real-estate">
        {"\n"}
        <div className="container">
          {"\n"}
          <div className="row g-5 align-items-start">
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <div className="pa-meta-header">
                {"\n"}
                <span className="pa-num">
                  {"04"}
                </span>
                {"\n"}
                <div className="pa-icon-box">
                  <i className="bi bi-house-door"></i>
                </div>
                {"\n"}
              </div>
              {"\n"}
              <h2 className="pa-title">
                {"Real Estate"}
              </h2>
              {"\n"}
              <p className="pa-desc">
                {"From residential purchases to large-scale commercial developments, our real estate practice covers the full spectrum of property law — ensuring every transaction is secure and every dispute is resolved decisively."}
              </p>
              {"\n"}
              <ul className="pa-checklist">
                {"\n"}
                <li>
                  {"Property purchase and sale agreements"}
                </li>
                {"\n"}
                <li>
                  {"Title verification and due diligence"}
                </li>
                {"\n"}
                <li>
                  {"Builder-buyer disputes"}
                </li>
                {"\n"}
                <li>
                  {"Lease and tenancy agreements"}
                </li>
                {"\n"}
                <li>
                  {"RERA compliance and advisory"}
                </li>
                {"\n"}
              </ul>
              {"\n"}
              <div className="case-highlight-box">
                {"\n"}
                <span className="case-highlight-label">
                  {"CASE HIGHLIGHT"}
                </span>
                {"\n"}
                <p>
                  {"Recovered full investment for a group of homebuyers from a defaulting builder through RERA proceedings, including interest and compensation."}
                </p>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <SpotlightCard className="testimonial-card rb-spotlight-card">
                {"\n"}
                <i className="bi bi-quote quote-icon"></i>
                {"\n"}
                <p className="testimonial-text">
                  {"\"PSA Law Office handled our commercial lease negotiations with expertise and speed. We saved significantly on terms we wouldn't have known to push for.\""}
                </p>
                {"\n"}
                <div className="testimonial-author">
                  {"— Director, Retail Chain"}
                </div>
                {"\n"}
              </SpotlightCard>
              {"\n"}
              <SpotlightCard className="partner-card rb-spotlight-card">
                {"\n"}
                <img alt="Adv. Harshdeep Singh" className="partner-avatar" src="/assets/pic2.webp" width="960" height="1280" decoding="async" loading="lazy" />
                {"\n"}
                <div className="partner-info">
                  {"\n"}
                  <h4>
                    {"Adv. Harshdeep Singh"}
                  </h4>
                  {"\n"}
                  <span className="partner-role">
                    {"Partner, Real Estate"}
                  </span>
                  {"\n"}
                  <p className="partner-bio">
                    {"Extensive experience in residential and commercial real estate transactions, with deep knowledge of RERA regulations."}
                  </p>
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
      {"\n"}
      <section className="practice-detail-row bg-white" id="criminal-defense">
        {"\n"}
        <div className="container">
          {"\n"}
          <div className="row g-5 align-items-start">
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <div className="pa-meta-header">
                {"\n"}
                <span className="pa-num">
                  {"05"}
                </span>
                {"\n"}
                <div className="pa-icon-box">
                  <i className="bi bi-shield-check"></i>
                </div>
                {"\n"}
              </div>
              {"\n"}
              <h2 className="pa-title">
                {"Criminal Defense"}
              </h2>
              {"\n"}
              <p className="pa-desc">
                {"When your liberty is at stake, you need a defense team that is both fearless and meticulous. We provide vigorous representation at every stage of criminal proceedings, from investigation through trial and appeal."}
              </p>
              {"\n"}
              <ul className="pa-checklist">
                {"\n"}
                <li>
                  {"Bail applications and anticipatory bail"}
                </li>
                {"\n"}
                <li>
                  {"Trial defense in Sessions and High Courts"}
                </li>
                {"\n"}
                <li>
                  {"White-collar and economic offences"}
                </li>
                {"\n"}
                <li>
                  {"Cybercrime defense"}
                </li>
                {"\n"}
                <li>
                  {"Appeals and revisions"}
                </li>
                {"\n"}
              </ul>
              {"\n"}
              <div className="case-highlight-box">
                {"\n"}
                <span className="case-highlight-label">
                  {"CASE HIGHLIGHT"}
                </span>
                {"\n"}
                <p>
                  {"Secured acquittal for a client facing serious economic offence charges after a comprehensive trial strategy that dismantled the prosecution's case on evidentiary grounds."}
                </p>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <SpotlightCard className="testimonial-card rb-spotlight-card">
                {"\n"}
                <i className="bi bi-quote quote-icon"></i>
                {"\n"}
                <p className="testimonial-text">
                  {"\"Adv. Prabhjot Singh's command of the courtroom is unmatched. He secured my bail within hours and ultimately my acquittal. I owe him everything.\""}
                </p>
                {"\n"}
                <div className="testimonial-author">
                  {"— Client, Criminal Matter"}
                </div>
                {"\n"}
              </SpotlightCard>
              {"\n"}
              <SpotlightCard className="partner-card rb-spotlight-card">
                {"\n"}
                <img alt="Adv. Prabhjot Singh" className="partner-avatar" src="/assets/pic2.webp" width="960" height="1280" decoding="async" loading="lazy" />
                {"\n"}
                <div className="partner-info">
                  {"\n"}
                  <h4>
                    {"Adv. Prabhjot Singh"}
                  </h4>
                  {"\n"}
                  <span className="partner-role">
                    {"Founding Partner, Criminal Defense"}
                  </span>
                  {"\n"}
                  <p className="partner-bio">
                    {"A formidable criminal defense advocate with over two decades of trial experience across Sessions Courts and High Courts."}
                  </p>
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
      {"\n"}
      <section className="practice-detail-row bg-ivory" id="intellectual-property">
        {"\n"}
        <div className="container">
          {"\n"}
          <div className="row g-5 align-items-start">
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <div className="pa-meta-header">
                {"\n"}
                <span className="pa-num">
                  {"06"}
                </span>
                {"\n"}
                <div className="pa-icon-box">
                  <i className="bi bi-lightbulb"></i>
                </div>
                {"\n"}
              </div>
              {"\n"}
              <h2 className="pa-title">
                {"Intellectual Property"}
              </h2>
              {"\n"}
              <p className="pa-desc">
                {"Your ideas, brand, and creative works are valuable assets. Our IP practice helps you register, protect, and enforce your intellectual property rights in an increasingly competitive and digital marketplace."}
              </p>
              {"\n"}
              <ul className="pa-checklist">
                {"\n"}
                <li>
                  {"Trademark registration and prosecution"}
                </li>
                {"\n"}
                <li>
                  {"Copyright protection and licensing"}
                </li>
                {"\n"}
                <li>
                  {"Patent filing and advisory"}
                </li>
                {"\n"}
                <li>
                  {"IP infringement litigation"}
                </li>
                {"\n"}
                <li>
                  {"Trade secret protection"}
                </li>
                {"\n"}
              </ul>
              {"\n"}
              <div className="case-highlight-box">
                {"\n"}
                <span className="case-highlight-label">
                  {"CASE HIGHLIGHT"}
                </span>
                {"\n"}
                <p>
                  {"Successfully obtained an ex-parte injunction against a competitor using a client's registered trademark, halting infringing activity within 48 hours of filing."}
                </p>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-lg-6">
              {"\n"}
              <SpotlightCard className="testimonial-card rb-spotlight-card">
                {"\n"}
                <i className="bi bi-quote quote-icon"></i>
                {"\n"}
                <p className="testimonial-text">
                  {"\"PSA Law Office protected our brand when a competitor tried to copy us. Fast, effective, and completely professional.\""}
                </p>
                {"\n"}
                <div className="testimonial-author">
                  {"— Founder, Consumer Brand"}
                </div>
                {"\n"}
              </SpotlightCard>
              {"\n"}
              <SpotlightCard className="partner-card rb-spotlight-card">
                {"\n"}
                <img alt="Adv. Sahajpal Singh" className="partner-avatar" src="/assets/advocate-portrait.webp" width="329" height="230" decoding="async" loading="lazy" />
                {"\n"}
                <div className="partner-info">
                  {"\n"}
                  <h4>
                    {"Adv. Sahajpal Singh"}
                  </h4>
                  {"\n"}
                  <span className="partner-role">
                    {"Intellectual Property"}
                  </span>
                  {"\n"}
                  <p className="partner-bio">
                    {"Specialises in trademark and copyright matters for startups, creative professionals, and technology companies."}
                  </p>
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
    </main>
    {"\n CALL TO ACTION BANNER \n"}
    <section className="cta text-center" id="consultation-cta">
      {"\n"}
      <div className="container">
        {"\n"}
        <h2 className="serif fw-bold mb-3">
          {"Discuss Your Legal Matter"}
        </h2>
        {"\n"}
        <p className="mx-auto mb-4" style={{"maxWidth":"580px","color":"#dbe3eb","fontSize":"0.96rem"}}>
          {"\n                Our attorneys are available for confidential consultations. Tell us about your situation and we will advise you on the best path forward.\n            "}
        </p>
        {"\n"}
        <button className="btn gold-btn px-4 py-3 rounded-2" data-bs-target="#consultationModal" data-bs-toggle="modal" type="button">
          {"\n                Schedule a Consultation "}
          <i className="bi bi-chevron-right ms-1"></i>
          {"\n"}
        </button>
        {"\n"}
      </div>
      {"\n"}
    </section>
    {"\n FOOTER \n"}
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
    {"\n CONSULTATION MODAL (Triggered by \"Schedule a Consultation\") \n"}
    <div aria-hidden="true" className="modal fade" id="consultationModal" tabIndex="-1">
      {"\n"}
      <div className="modal-dialog modal-dialog-centered">
        {"\n"}
        <div className="modal-content border-0 shadow-lg">
          {"\n"}
          <div className="modal-header text-white" style={{"background":"var(--navy)"}}>
            {"\n"}
            <h5 className="modal-title serif">
              {"Schedule a Confidential Consultation"}
            </h5>
            {"\n"}
            <button aria-label="Close" className="btn-close btn-close-white" data-bs-dismiss="modal" type="button"></button>
            {"\n"}
          </div>
          {"\n"}
          <div className="modal-body p-4" style={{"background":"var(--ivory)"}}>
            {"\n"}
            <ContactForm className="" formId="consultForm">
              {"\n"}
              <div className="mb-3">
                {"\n"}
                <label className="form-label small fw-bold">
                  {"Full Name"}
                </label>
                {"\n"}
                <input className="form-control" placeholder="Enter your name" required type="text" name="fullName" autoComplete="name" />
                {"\n"}
              </div>
              {"\n"}
              <div className="mb-3">
                {"\n"}
                <label className="form-label small fw-bold">
                  {"Phone / Email"}
                </label>
                {"\n"}
                <input className="form-control" placeholder="+91 XXXXX XXXXX or email" required type="text" name="email" />
                {"\n"}
              </div>
              {"\n"}
              <div className="mb-3">
                {"\n"}
                <label className="form-label small fw-bold">
                  {"Practice Area"}
                </label>
                {"\n"}
                <select className="form-select" id="modalPracticeSelect" name="practiceArea">
                  {"\n"}
                  <option>
                    {"Corporate Law"}
                  </option>
                  {"\n"}
                  <option>
                    {"Civil Litigation"}
                  </option>
                  {"\n"}
                  <option>
                    {"Family Law"}
                  </option>
                  {"\n"}
                  <option>
                    {"Real Estate"}
                  </option>
                  {"\n"}
                  <option>
                    {"Criminal Defense"}
                  </option>
                  {"\n"}
                  <option>
                    {"Intellectual Property"}
                  </option>
                  {"\n"}
                </select>
                {"\n"}
              </div>
              {"\n"}
              <div className="mb-3">
                {"\n"}
                <label className="form-label small fw-bold">
                  {"Brief Summary of Matter"}
                </label>
                {"\n"}
                <textarea className="form-control" placeholder="How can our advocates assist you?" required rows="3" name="message"></textarea>
                {"\n"}
              </div>
              {"\n"}
              <button className="btn gold-btn w-100 py-2" type="submit">
                {"Request Callback"}
              </button>
              {"\n"}
            </ContactForm>
            {"\n"}
            <div className="alert alert-success mt-3 mb-0 d-none small" id="consultSuccess">
              {"\n"}
              <i className="bi bi-check-circle-fill me-1"></i>
              {" Thank you. Our legal team will contact you shortly.\n                    "}
            </div>
            {"\n"}
          </div>
          {"\n"}
        </div>
        {"\n"}
      </div>
      {"\n"}
    </div>
    {"\n SCRIPTS: jQuery + Bootstrap 5.3.3 Bundle \n\n\n\n"}
    </>
  );
}
