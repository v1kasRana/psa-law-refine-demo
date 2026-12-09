import dotenv from "dotenv";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import nodemailer from "nodemailer";
import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pageMeta, siteConfig } from "../src/data/siteData.js";
import { validateContactPayload } from "./contactValidation.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });
const app = express();
const PORT = Number(process.env.PORT || 5000);
const dist = path.resolve(__dirname, "../dist");
const contactRecipient = "prabhjotsingh@psalawoffice.com";
let smtpTransport;

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      formAction: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://www.googletagmanager.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc: ["'self'", "data:", "blob:", "https:"],
      connectSrc: ["'self'", "https://www.google-analytics.com", "https://region1.google-analytics.com"],
      upgradeInsecureRequests: []
    }
  },
  crossOriginEmbedderPolicy: false,
  hsts: { maxAge: 31536000, includeSubDomains: false, preload: false },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" }
}));
app.use((req, res, next) => {
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
  next();
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many enquiries were submitted. Please try again later." }
});

function getSmtpTransport() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 587);
  const secureSetting = process.env.SMTP_SECURE?.trim().toLowerCase();

  if (
    !host ||
    !user ||
    !pass ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    (secureSetting && !["true", "false"].includes(secureSetting))
  ) {
    return null;
  }

  if (!smtpTransport) {
    smtpTransport = nodemailer.createTransport({
      host,
      port,
      secure: secureSetting ? secureSetting === "true" : port === 465,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000
    });
  }

  return smtpTransport;
}

app.post(
  "/api/contact",
  contactLimiter,
  express.json({ limit: "10kb" }),
  async (req, res) => {
    const result = validateContactPayload(req.body);
    if (result.error) {
      return res.status(400).json({ error: result.error });
    }

    const transport = getSmtpTransport();
    if (!transport) {
      return res.status(503).json({
        error: "Enquiry email is temporarily unavailable. Please email the office directly."
      });
    }

    const { fullName, email, phone, practiceArea, message } = result.data;
    try {
      await transport.sendMail({
        from: {
          name: "PSA Law Offices Website",
          address: process.env.SMTP_FROM?.trim() || process.env.SMTP_USER.trim()
        },
        to: contactRecipient,
        replyTo: email,
        subject: "New website enquiry",
        text: [
          "A new enquiry was submitted through the PSA Law Offices website.",
          "",
          `Name: ${fullName}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Practice area: ${practiceArea || "Not specified"}`,
          "",
          "Message:",
          message
        ].join("\n")
      });
    } catch (error) {
      console.error("Contact form email delivery failed:", error?.code || "SMTP_ERROR");
      return res.status(502).json({
        error: "Your enquiry could not be sent. Please try again or email the office directly."
      });
    }

    return res.status(200).json({
      message: "Your enquiry has been sent. The office will be in touch."
    });
  }
);

app.use((error, req, res, next) => {
  if (req.path === "/api/contact" && error?.type === "entity.too.large") {
    return res.status(413).json({ error: "Your enquiry is too large to submit." });
  }
  if (req.path === "/api/contact" && error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ error: "Submit your enquiry using a valid form." });
  }
  return next(error);
});

// Permanent redirects from the legacy static .html URLs.
const legacyRedirects = {
  "/index.html": "/",
  "/aboutUs.html": "/about-us",
  "/aboutus.html": "/about-us",
  "/practicesArea.html": "/practice-areas",
  "/praticesArea.html": "/practice-areas",
  "/contactus.html": "/contact-us"
};
app.get(Object.keys(legacyRedirects), (req, res) => res.redirect(301, legacyRedirects[req.path]));

// Static assets are cached for one year; HTML is revalidated.
app.use(express.static(dist, {
  index: false,
  maxAge: "1h",
  setHeaders(res, filePath) {
    if (filePath.includes(`${path.sep}assets${path.sep}`)) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    }
  }
}));

const templatePath = path.join(dist, "index.html");
let htmlTemplate;
async function getTemplate() {
  if (!htmlTemplate) htmlTemplate = await fs.readFile(templatePath, "utf8");
  return htmlTemplate;
}
function replaceTag(html, regex, replacement) {
  return html.replace(regex, replacement);
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}
function renderSeo(template, route, meta, isNotFound = false) {
  const title = meta?.title || "Page Not Found | PSA Law Offices";
  const description = meta?.description || "The requested page could not be found. Visit the PSA Law Offices homepage.";
  const canonical = `${siteConfig.website}${route === "/" ? "/" : route}`;
  const image = `${siteConfig.website}${meta?.image || "/assets/og-psa-law.jpg"}`;
  let result = template;
  result = replaceTag(result, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  result = replaceTag(result, /<meta name="description" content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
  result = replaceTag(result, /<meta name="robots" content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${isNotFound ? "noindex,nofollow" : "index,follow,max-image-preview:large"}" />`);
  result = replaceTag(result, /<link rel="canonical" href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${escapeHtml(canonical)}" />`);
  result = replaceTag(result, /<meta property="og:title" content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  result = replaceTag(result, /<meta property="og:description" content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
  result = replaceTag(result, /<meta property="og:url" content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escapeHtml(canonical)}" />`);
  result = replaceTag(result, /<meta property="og:image" content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${escapeHtml(image)}" />`);
  result = replaceTag(result, /<meta name="twitter:title" content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  result = replaceTag(result, /<meta name="twitter:description" content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  result = replaceTag(result, /<meta name="twitter:image" content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${escapeHtml(image)}" />`);
  return result;
}

app.get("*", async (req, res, next) => {
  try {
    const route = req.path.replace(/\/+$/, "") || "/";
    const isKnown = Object.prototype.hasOwnProperty.call(pageMeta, route);
    const meta = pageMeta[route];
    const template = await getTemplate();
    const html = renderSeo(template, route, meta, !isKnown);
    res.status(isKnown ? 200 : 404).type("html").send(html);
  } catch (error) {
    next(error);
  }
});

app.listen(PORT, () => {
  console.log(`PSA Law Offices server listening on port ${PORT}`);
  console.log("Contact email delivery requires SMTP_HOST, SMTP_USER, and SMTP_PASS configuration.");
});
