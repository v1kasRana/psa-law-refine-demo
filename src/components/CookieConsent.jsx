import { useEffect, useState } from "react";
import { disableAnalytics, enableAnalytics } from "../lib/analytics";

const KEY = "psa-cookie-consent";

export default function CookieConsent() {
  const [choice, setChoice] = useState(() => {
    try { return localStorage.getItem(KEY) || "unknown"; }
    catch { return "unknown"; }
  });
  const [visible, setVisible] = useState(choice === "unknown");

  useEffect(() => {
    if (choice === "accepted") enableAnalytics();
  }, [choice]);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener("psa:open-cookie-settings", open);
    return () => window.removeEventListener("psa:open-cookie-settings", open);
  }, []);

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch {}
    setChoice(value);
    setVisible(false);
    if (value === "accepted") enableAnalytics();
    else disableAnalytics();
  }

  return (
    <>
      {visible && (
        <aside className="cookie-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
          <div className="cookie-mark" aria-hidden="true">
            <i className="bi bi-shield-lock"></i>
          </div>
          <div className="cookie-copy">
            <strong id="cookie-title">Your privacy choices</strong>
            <p>We use essential browser storage for site functionality. Optional Google Analytics is loaded only if you accept analytics.</p>
            <a href="/privacy-policy">Read our Privacy Policy</a>
          </div>
          <div className="cookie-actions">
            <button className="btn cookie-reject" onClick={() => save("rejected")}>Reject optional</button>
            <button className="btn gold-btn" onClick={() => save("accepted")}>Accept analytics</button>
          </div>
        </aside>
      )}
      {!visible && (
        <button className="cookie-settings" type="button" onClick={() => setVisible(true)}>
          Cookie settings
        </button>
      )}
    </>
  );
}
