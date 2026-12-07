import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";

export default function ContactPage() {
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
    {"\n CONTACT PAGE CONTENT - NO HEADER / NO FOOTER \n"}
    <section className="psa-contact-page">
      {"\n"}
      {"\n"}
      <section className="hero hero-modern contact-hero">
        {"\n"}
        <div className="container py-lg-5">
          {"\n"}
          <div className="row align-items-center g-5">
            {"\n"}
            <div className="col-lg-7">
              {"\n"}
              <span className="contact-label">
                {"GET IN TOUCH WITH PSA LAW OFFICES"}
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
                {"\n            Whether you need legal representation, advice or assistance\n            with a legal matter, our team is here to help you navigate\n            your next step with clarity and confidence.\n          "}
              </p>
              {"\n"}
              <div className="d-flex flex-wrap gap-3 mt-4">
                {"\n"}
                <a className="btn psa-gold-btn" href="#contact-form">
                  {"\n              Send an Enquiry "}
                  <i className="bi bi-arrow-right"></i>
                  {"\n"}
                </a>
                {"\n"}
                <a className="btn psa-dark-btn" href="tel:+918448609970">
                  {"\n"}
                  <i className="bi bi-telephone"></i>
                  {"\n              Call +91 84486 09970\n            "}
                </a>
                {"\n"}
              </div>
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
      {"\n"}
      {"\n"}
      <section className="contact-main py-5">
        {"\n"}
        <div className="container py-lg-4">
          {"\n"}
          <div className="row g-4">
            {"\n"}
            {"\n"}
            <div className="col-lg-5">
              {"\n"}
              <div className="contact-info-panel">
                {"\n"}
                <span className="contact-label">
                  {"CONTACT INFORMATION"}
                </span>
                {"\n"}
                <h2>
                  {"We're Here to"}
                  <br />
                  {"Assist You."}
                </h2>
                {"\n"}
                <p className="contact-info-text">
                  {"\n              Connect with PSA Law Offices for legal consultations,\n              professional guidance or enquiries regarding our services.\n            "}
                </p>
                {"\n"}
                <div className="contact-info-item">
                  {"\n"}
                  <div className="contact-icon">
                    {"\n"}
                    <i className="bi bi-telephone"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div>
                    {"\n"}
                    <h5>
                      {"Call Us"}
                    </h5>
                    {"\n"}
                    <p>
                      {"\n"}
                      <a href="tel:+918448609970">
                        {"+91 84486 09970"}
                      </a>
                      <br />
                      {"\n"}
                      <a href="tel:+919968382293">
                        {"+91 84486 09970"}
                      </a>
                      {"\n"}
                    </p>
                    {"\n"}
                  </div>
                  {"\n"}
                </div>
                {"\n"}
                <div className="contact-info-item">
                  {"\n"}
                  <div className="contact-icon">
                    {"\n"}
                    <i className="bi bi-envelope"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div>
                    {"\n"}
                    <h5>
                      {"Email Us"}
                    </h5>
                    {"\n"}
                    <p>
                      {"\n"}
                      <a href="mailto:office.psalaw@gmail.com">
                        {"\n                    office.psalaw@gmail.com\n                  "}
                      </a>
                      {"\n"}
                    </p>
                    {"\n"}
                  </div>
                  {"\n"}
                </div>
                {"\n"}
                <div className="contact-info-item">
                  {"\n"}
                  <div className="contact-icon">
                    {"\n"}
                    <i className="bi bi-clock"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div>
                    {"\n"}
                    <h5>
                      {"Office Hours"}
                    </h5>
                    {"\n"}
                    <p>
                      {"Monday – Saturday"}
                      <br />
                      {"10:00 AM – 7:00 PM"}
                    </p>
                    {"\n"}
                  </div>
                  {"\n"}
                </div>
                {"\n"}
                <div className="contact-info-item">
                  {"\n"}
                  <div className="contact-icon">
                    {"\n"}
                    <i className="bi bi-geo-alt"></i>
                    {"\n"}
                  </div>
                  {"\n"}
                  <div>
                    {"\n"}
                    <h5>
                      {"Office Locations"}
                    </h5>
                    {"\n"}
                    <p>
                      {"Delhi · Noida · Uttar Pradesh"}
                    </p>
                    {"\n"}
                  </div>
                  {"\n"}
                </div>
                {"\n"}
                <div className="contact-social mt-4">
                  {"\n"}
                  <span aria-disabled="true" aria-label="LinkedIn" tabIndex="-1" title="Social profile link not configured">
                    {"\n"}
                    <i className="bi bi-linkedin"></i>
                    {"\n"}
                  </span>
                  {"\n"}
                  <span aria-disabled="true" aria-label="Facebook" tabIndex="-1" title="Social profile link not configured">
                    {"\n"}
                    <i className="bi bi-facebook"></i>
                    {"\n"}
                  </span>
                  {"\n"}
                  <span aria-disabled="true" aria-label="YouTube" tabIndex="-1" title="Social profile link not configured">
                    {"\n"}
                    <i className="bi bi-youtube"></i>
                    {"\n"}
                  </span>
                  {"\n"}
                </div>
                {"\n"}
              </div>
              {"\n"}
            </div>
            {"\n"}
            {"\n"}
            <div className="col-lg-7" id="contact-form">
              {"\n"}
              <SpotlightCard className="contact-form-card rb-spotlight-card">
                {"\n"}
                <span className="contact-label">
                  {"SEND US A MESSAGE"}
                </span>
                {"\n"}
                <h2>
                  {"Request a Consultation"}
                </h2>
                {"\n"}
                <p className="form-description">
                  {"\n              Please provide a few details about your enquiry.\n              Our team will get in touch with you.\n            "}
                </p>
                {"\n"}
                <ContactForm className="" formId="">
                  {"\n"}
                  <div className="row g-3">
                    {"\n"}
                    <div className="col-md-6">
                      {"\n"}
                      <label className="form-label">
                        {"Full Name *"}
                      </label>
                      {"\n"}
                      <input className="form-control" placeholder="Enter your full name" required type="text" name="fullName" autoComplete="name" />
                      {"\n"}
                    </div>
                    {"\n"}
                    <div className="col-md-6">
                      {"\n"}
                      <label className="form-label">
                        {"Email Address *"}
                      </label>
                      {"\n"}
                      <input className="form-control" placeholder="Enter your email" required type="email" name="email" />
                      {"\n"}
                    </div>
                    {"\n"}
                    <div className="col-md-6">
                      {"\n"}
                      <label className="form-label">
                        {"Phone Number *"}
                      </label>
                      {"\n"}
                      <input className="form-control" placeholder="+91" required type="tel" name="phone" />
                      {"\n"}
                    </div>
                    {"\n"}
                    <div className="col-md-6">
                      {"\n"}
                      <label className="form-label">
                        {"Legal Practice Area"}
                      </label>
                      {"\n"}
                      <select className="form-select" name="practiceArea" defaultValue="Select practice area">
                        {"\n"}
                        <option disabled>
                          {"Select practice area"}
                        </option>
                        {"\n"}
                        <option>
                          {"Writs & Constitutional Remedies"}
                        </option>
                        {"\n"}
                        <option>
                          {"Criminal Defence"}
                        </option>
                        {"\n"}
                        <option>
                          {"Civil Litigation"}
                        </option>
                        {"\n"}
                        <option>
                          {"Corporate & Commercial Law"}
                        </option>
                        {"\n"}
                        <option>
                          {"Property & Real Estate"}
                        </option>
                        {"\n"}
                        <option>
                          {"Family Law"}
                        </option>
                        {"\n"}
                        <option>
                          {"Arbitration & Mediation"}
                        </option>
                        {"\n"}
                        <option>
                          {"Other Legal Enquiry"}
                        </option>
                        {"\n"}
                      </select>
                      {"\n"}
                    </div>
                    {"\n"}
                    <div className="col-12">
                      {"\n"}
                      <label className="form-label">
                        {"Describe Your Matter *"}
                      </label>
                      {"\n"}
                      <textarea className="form-control" placeholder="Briefly describe your legal matter..." required rows="5" name="message"></textarea>
                      {"\n"}
                    </div>
                    {"\n"}
                    <div className="col-12">
                      {"\n"}
                      <button className="btn psa-gold-btn w-100" type="submit">
                        {"\n                    Submit Enquiry\n                    "}
                        <i className="bi bi-arrow-right"></i>
                        {"\n"}
                      </button>
                      {"\n"}
                    </div>
                    {"\n"}
                  </div>
                  {"\n"}
                </ContactForm>
                {"\n"}
                <div className="form-privacy mt-3">
                  {"\n"}
                  <i className="bi bi-shield-lock"></i>
                  {"\n              Your enquiry will be treated with appropriate confidentiality.\n            "}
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
      <section className="contact-offices py-5 distinction">
        {"\n"}
        <div className="container">
          {"\n"}
          <div className="text-center mb-5">
            {"\n"}
            <span className="contact-label">
              {"OUR LOCATIONS"}
            </span>
            {"\n"}
            <h2 className="offices-heading mt-2">
              {"Visit Our Offices"}
            </h2>
            {"\n"}
            <p>
              {"Connect with our team at one of our office locations."}
            </p>
            {"\n"}
            <div className="gold-line mx-auto"></div>
            {"\n"}
          </div>
          {"\n"}
          <div className="row g-4">
            {"\n"}
            <div className="col-md-6 col-lg-4">
              {"\n"}
              <SpotlightCard className="office-card rb-spotlight-card">
                {"\n"}
                <div className="office-icon">
                  {"\n"}
                  <i className="bi bi-geo-alt"></i>
                  {" "}
                  <span className="office-tag">
                    {"DELHI OFFICE"}
                  </span>
                  {"\n"}
                </div>
                {"\n"}
                <h4>
                  {"New Delhi"}
                </h4>
                {"\n"}
                <p>
                  {"\n              New Lawyer Chamber,"}
                  <br />
                  {"\n              Supreme Court of India,"}
                  <br />
                  {"\n              New Delhi\n            "}
                </p>
                {"\n"}
                <a className="office-link" href="https://www.google.com/maps/search/?api=1&query=New+Lawyer+Chamber%2C+Supreme+Court+of+India%2C+New+Delhi%2C+India" rel="noopener noreferrer" target="_blank">
                  {"\n              View Location "}
                  <i className="bi bi-arrow-right"></i>
                  {"\n"}
                </a>
                {"\n"}
              </SpotlightCard>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-md-6 col-lg-4">
              {"\n"}
              <SpotlightCard className="office-card rb-spotlight-card">
                {"\n"}
                <div className="office-icon">
                  {"\n"}
                  <i className="bi bi-geo-alt"></i>
                  {"\n"}
                  <span className="office-tag">
                    {"NOIDA OFFICE"}
                  </span>
                  {"\n"}
                </div>
                {"\n"}
                <h4>
                  {"Noida"}
                </h4>
                {"\n"}
                <p>
                  {"\n              Office No. 1064, Galaxy Diamond Plaza,"}
                  <br />
                  {"\n              Sector-62, Noida West\n            "}
                </p>
                {"\n"}
                <a className="office-link" href="https://www.google.com/maps/search/?api=1&query=Office+No.+1064%2C+Galaxy+Diamond+Plaza%2C+Sector+62%2C+Noida%2C+Uttar+Pradesh%2C+India" rel="noopener noreferrer" target="_blank">
                  {"\n              View Location "}
                  <i className="bi bi-arrow-right"></i>
                  {"\n"}
                </a>
                {"\n"}
              </SpotlightCard>
              {"\n"}
            </div>
            {"\n"}
            <div className="col-md-6 col-lg-4">
              {"\n"}
              <SpotlightCard className="office-card rb-spotlight-card">
                {"\n"}
                <div className="office-icon">
                  {"\n"}
                  <i className="bi bi-geo-alt"></i>
                  {"\n"}
                  <span className="office-tag">
                    {"UTTAR PRADESH OFFICE"}
                  </span>
                  {"\n"}
                </div>
                {"\n"}
                <h4>
                  {"Banda"}
                </h4>
                {"\n"}
                <p>
                  {"\n              C-12, Naini Colony,"}
                  <br />
                  {"\n              Banda, Uttar Pradesh\n            "}
                </p>
                {"\n"}
                <a className="office-link" href="https://www.google.com/maps/search/?api=1&query=C-12%2C+Naini+Colony%2C+Banda%2C+Uttar+Pradesh%2C+India" rel="noopener noreferrer" target="_blank">
                  {"\n              View Location "}
                  <i className="bi bi-arrow-right"></i>
                  {"\n"}
                </a>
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
