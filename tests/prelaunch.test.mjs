import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pageMeta, siteConfig } from "../src/data/siteData.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => readFile(path.join(root, relative), "utf8");
const publicRoutes = Object.keys(pageMeta);
const pageFiles = [
  ["src/pages/home.jsx", "/"],
  ["src/pages/about.jsx", "/about-us"],
  ["src/pages/team.jsx", "/team"],
  ["src/pages/practices.jsx", "/practice-areas"],
  ["src/pages/contact.jsx", "/contact-us"]
];

async function exists(relative) {
  try { await access(path.join(root, relative)); return true; }
  catch { return false; }
}

test("all public routes have unique SEO titles and descriptions in requested ranges", () => {
  const titles = [];
  const descriptions = [];
  for (const route of publicRoutes) {
    const meta = pageMeta[route];
    assert.ok(meta.title.length >= 50 && meta.title.length <= 60, `${route} title length ${meta.title.length}`);
    assert.ok(meta.description.length >= 150 && meta.description.length <= 160, `${route} description length ${meta.description.length}`);
    titles.push(meta.title);
    descriptions.push(meta.description);
  }
  assert.equal(new Set(titles).size, titles.length, "titles must be unique");
  assert.equal(new Set(descriptions).size, descriptions.length, "descriptions must be unique");
  assert.ok(siteConfig.website.startsWith("https://"), "canonical website must use HTTPS");
});

test("sitemap contains exactly the public routes", async () => {
  const xml = await read("public/sitemap.xml");
  const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const sitemapRoutes = locations.map((url) => url.replace(siteConfig.website, "") || "/");
  assert.deepEqual(new Set(sitemapRoutes), new Set(publicRoutes));
});

test("robots.txt allows public crawling and references sitemap", async () => {
  const robots = await read("public/robots.txt");
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Allow:\s*\//);
  assert.match(robots, new RegExp(`Sitemap:\\s*${siteConfig.website.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\/sitemap\\.xml`));
});

test("team section is on its own page and linked from the navbar", async () => {
  const about = await read("src/pages/about.jsx");
  const team = await read("src/pages/team.jsx");
  const navbar = await read("src/components/SiteNavbar.jsx");
  assert.doesNotMatch(about, /psa-people-section/);
  assert.match(team, /psa-people-section/);
  assert.match(navbar, /to="\/team">THE TEAM<\/NavLink>/);
});

test("all page images have alt text and existing local assets", async () => {
  for (const [file] of pageFiles) {
    const markup = await read(file);
    const images = [...markup.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
    for (const image of images) {
      assert.match(image, /\balt\s*=\s*["'][^"']*["']/i, `${file}: image needs alt text`);
      const src = image.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
      assert.ok(src || /\bsrc\s*=\s*\{/.test(image), `${file}: image needs src`);
      if (src && (src.startsWith("assets/") || src.startsWith("/assets/"))) {
        const relative = src.replace(/^\/?/, "public/");
        assert.ok(await exists(relative), `${file}: missing asset ${src}`);
      }
    }
  }
});

test("internal routes and page fragments resolve", async () => {
  const routeIds = new Map();
  const pageMarkup = new Map();
  for (const [file, route] of pageFiles) {
    const markup = await read(file);
    pageMarkup.set(route, markup);
    routeIds.set(route, new Set([...markup.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1])));
  }

  const validStatic = new Set(["/sitemap.xml", "/robots.txt"]);
  for (const [route, markup] of pageMarkup) {
    const hrefs = [...markup.matchAll(/\b(?:href|to)=["']([^"']*)["']/g)].map((m) => m[1]);
    for (const href of hrefs) {
      assert.notEqual(href, "#", `${route}: empty anchor`);
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const [pathname, fragment] = href.split("#");
      const target = pathname || route;
      assert.ok(publicRoutes.includes(target) || validStatic.has(target), `${route}: unknown internal path ${href}`);
      if (fragment && routeIds.has(target)) {
        assert.ok(routeIds.get(target).has(fragment), `${route}: missing fragment ${href}`);
      }
    }
  }
});

test("legal pages, 404 and favicon suite exist", async () => {
  for (const file of [
    "src/components/LegalPages.jsx",
    "src/components/CookieConsent.jsx",
    "public/favicon.ico",
    "public/favicon.svg",
    "public/favicon-16x16.png",
    "public/favicon-32x32.png",
    "public/apple-touch-icon.png",
    "public/site.webmanifest",
    "public/assets/og-psa-law.jpg"
  ]) assert.ok(await exists(file), `missing ${file}`);

  const app = await read("src/App.jsx");
  assert.match(app, /PrivacyPolicy/);
  assert.match(app, /Terms/);
  assert.match(app, /NotFound/);
});

test("HTTPS and security headers are configured", async () => {
  const webConfig = await read("public/web.config");
  const server = await read("server/index.js");
  assert.match(webConfig, /Force HTTPS/);
  assert.match(webConfig, /Strict-Transport-Security/);
  assert.match(webConfig, /X-Content-Type-Options/);
  assert.match(server, /helmet\(/);
  assert.match(server, /hsts:/);
  assert.match(server, /Content-Security-Policy|contentSecurityPolicy/);
});

test("contact SMTP credentials remain server-side and submissions are rate limited", async () => {
  const server = await read("server/index.js");
  const packageJson = JSON.parse(await read("package.json"));
  const envExample = await read(".env.example");
  assert.match(server, /nodemailer/);
  assert.match(server, /\/api\/contact/);
  assert.match(server, /contactRecipient = "prabhjotsingh@psalawoffice\.com"/);
  assert.match(server, /contactLimiter/);
  assert.match(envExample, /SMTP_HOST=/);
  assert.match(envExample, /SMTP_USER=/);
  assert.match(envExample, /SMTP_PASS=/);
  assert.doesNotMatch(envExample, /VITE_SMTP_/);
  assert.ok("nodemailer" in packageJson.dependencies);
  assert.ok("dotenv" in packageJson.dependencies);
  assert.ok("express-rate-limit" in packageJson.dependencies);
});

test("contact page submits enquiries while the consultation modal stays disabled", async () => {
  const component = await read("src/components/ContactForm.jsx");
  const contactPage = await read("src/pages/contact.jsx");
  const practicesPage = await read("src/pages/practices.jsx");
  assert.match(component, /disabled:\s*true/);
  assert.match(component, /Online enquiry submissions are currently disabled/);
  assert.match(component, /fetch\("\/api\/contact"/);
  assert.match(contactPage, /<ContactForm enabled>/);
  assert.match(practicesPage, /<ContactForm className="" formId="consultForm">/);
});

test("analytics is consent-gated and key click events are instrumented", async () => {
  const analytics = await read("src/lib/analytics.js");
  const cookie = await read("src/components/CookieConsent.jsx");
  const app = await read("src/App.jsx");
  assert.match(analytics, /hasAnalyticsConsent/);
  assert.match(cookie, /Accept analytics/);
  assert.match(cookie, /Reject optional/);
  assert.match(app, /cta_click/);
  assert.match(app, /contact_click/);
  assert.match(app, /outbound_click/);
});

test("source files and server configuration are syntactically present", async () => {
  for (const file of ["index.html", "vite.config.js", "server/index.js", "src/main.jsx", "src/App.jsx"]) {
    assert.ok(await exists(file), `missing ${file}`);
  }
});
