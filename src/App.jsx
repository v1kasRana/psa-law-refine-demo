import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import HomePage from "./pages/home.jsx";
import AboutPage from "./pages/about.jsx";
import TeamPage from "./pages/team.jsx";
import PracticesPage from "./pages/practices.jsx";
import ContactPage from "./pages/contact.jsx";
import DisclaimerController from "./components/DisclaimerController.jsx";
import PracticeFilterController from "./components/PracticeFilterController.jsx";
import GlobalMotion from "./components/GlobalMotion.jsx";
import CookieConsent from "./components/CookieConsent.jsx";
import { PrivacyPolicy, Terms, NotFound } from "./components/LegalPages.jsx";
import { pageMeta, siteConfig } from "./data/siteData.js";
import { trackEvent, trackPageView } from "./lib/analytics";
import "./styles/common.css";
import "./styles/motion.css";
import "./styles/responsive-production.css";
import "./styles/legal.css";

const pageComponents = {
  "/": HomePage,
  "/about-us": AboutPage,
  "/team": TeamPage,
  "/practice-areas": PracticesPage,
  "/contact-us": ContactPage
};

export default function App() {
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const knownPage = Boolean(pageMeta[path]);
  const page = knownPage ? path : "/";
  const PageComponent = pageComponents[path];

  useEffect(() => {
    document.body.dataset.page = knownPage ? (page.slice(1) || "home") : "not-found";
    if (location.hash) {
      const anchor = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }));
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    if (knownPage) trackPageView(location.pathname + location.search);
  }, [knownPage, page, location.pathname, location.search]);

  useEffect(() => {
    const handleClick = (event) => {
      const element = event.target.closest("a, button");
      if (!element) return;
      const href = element.getAttribute("href") || "";
      const label = (element.innerText || element.getAttribute("aria-label") || "").trim().slice(0, 100);
      if (href.startsWith("tel:") || href.startsWith("mailto:")) {
        trackEvent("contact_click", { link_url: href, link_text: label });
      } else if (href.startsWith("https://") || href.startsWith("http://")) {
        try {
          if (new URL(href).origin !== window.location.origin) {
            trackEvent("outbound_click", { link_url: href, link_text: label });
          }
        } catch {}
      } else if (
        element.matches(".gold-btn, .psa-gold-btn, .hero-actions a, [data-track='cta']") ||
        /consult|enquir|contact|call now/i.test(label)
      ) {
        trackEvent("cta_click", { link_url: href || "button", link_text: label });
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const meta = pageMeta[path];
  const canonical = `${siteConfig.website}${path === "/" ? "/" : path}`;
  const imageUrl = `${siteConfig.website}${meta?.image || "/assets/og-psa-law.jpg"}`;
  const title = meta?.title || "Page Not Found | PSA Law Offices";
  const description = meta?.description || "The requested page could not be found. Visit PSA Law Offices homepage for legal information and contact details.";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: siteConfig.name,
    url: siteConfig.website,
    image: imageUrl,
    logo: `${siteConfig.website}/assets/psa-logo.webp`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    areaServed: { "@type": "Country", name: "India" }
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content={knownPage ? "index,follow,max-image-preview:large" : "noindex,nofollow"} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteConfig.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:alt" content={`${siteConfig.name} – legal services`} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />
        {knownPage && <script type="application/ld+json">{JSON.stringify(structuredData)}</script>}
      </Helmet>
      <GlobalMotion>
        {knownPage && PageComponent && <PageComponent />}
        {path === "/privacy-policy" && <PrivacyPolicy />}
        {path === "/terms" && <Terms />}
        {!knownPage && <NotFound />}
        {path === "/" && <DisclaimerController />}
        {path === "/practice-areas" && <PracticeFilterController />}
      </GlobalMotion>
      <CookieConsent />
    </>
  );
}
