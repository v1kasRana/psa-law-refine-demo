const CONSENT_KEY = "psa-cookie-consent";
const GA_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID;

export function hasAnalyticsConsent() {
  try { return localStorage.getItem(CONSENT_KEY) === "accepted"; }
  catch { return false; }
}

let analyticsPromise;
export function enableAnalytics() {
  if (!GA_ID || !hasAnalyticsConsent()) return Promise.resolve(false);
  if (window.gtag) {
    window[`ga-disable-${GA_ID}`] = false;
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("event", "page_view", {
      page_path: window.location.pathname + window.location.search,
      page_location: window.location.href,
      page_title: document.title
    });
    return Promise.resolve(true);
  }
  if (analyticsPromise) return analyticsPromise;

  analyticsPromise = new Promise((resolve) => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(){ window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "granted" });
    window[`ga-disable-${GA_ID}`] = false;
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { send_page_view: false, anonymize_ip: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    script.onload = () => {
      window.gtag("event", "page_view", {
        page_path: window.location.pathname + window.location.search,
        page_location: window.location.href,
        page_title: document.title
      });
      resolve(true);
    };
    script.onerror = () => { analyticsPromise = undefined; resolve(false); };
    document.head.appendChild(script);
  });
  return analyticsPromise;
}

export function trackEvent(eventName, parameters = {}) {
  if (!GA_ID || !hasAnalyticsConsent() || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, parameters);
}

export function trackPageView(path) {
  if (!GA_ID || !hasAnalyticsConsent() || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title
  });
}


export function disableAnalytics() {
  if (!GA_ID) return;
  window[`ga-disable-${GA_ID}`] = true;
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  }
  // Remove GA cookies visible to this origin when consent is withdrawn.
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (name && name.startsWith("_ga")) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    }
  });
}
