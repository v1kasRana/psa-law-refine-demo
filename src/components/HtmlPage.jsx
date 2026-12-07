import React from "react";
import parse, { domToReact } from "html-react-parser";
import ContactForm from "./ContactForm.jsx";
import { Link } from "react-router-dom";
import SpotlightCard from "./SpotlightCard.jsx";
import { imageDimensions } from "../data/imageDimensions.js";

function controlName(node) {
  const a = node.attribs || {};
  const placeholder = (a.placeholder || "").toLowerCase();
  if (node.name === "select") return a.name || "practiceArea";
  if (node.name === "textarea") return a.name || "message";
  if (placeholder.includes("phone / email")) return "phoneOrEmail";
  if (a.type === "email" || placeholder.includes("email")) return "email";
  if (a.type === "tel" || placeholder.includes("phone") || placeholder === "+91") return "phone";
  if (placeholder.includes("full name") || placeholder.includes("your name")) return "fullName";
  return a.name || "fullName";
}

const cleanRoutes = {
  "./index.html": "/", "/index.html": "/", "index.html": "/",
  "./aboutUs.html": "/about-us", "aboutUs.html": "/about-us", "/aboutUs.html": "/about-us",
  "./aboutus.html": "/about-us", "aboutus.html": "/about-us", "/aboutus.html": "/about-us",
  "./practicesArea.html": "/practice-areas", "practicesArea.html": "/practice-areas", "/practicesArea.html": "/practice-areas",
  "./praticesArea.html": "/practice-areas", "praticesArea.html": "/practice-areas",
  "./contactus.html": "/contact-us", "contactus.html": "/contact-us", "/contactus.html": "/contact-us"
};

export default function HtmlPage({ markup }) {
  const options = {
    replace(node) {
      if (node.type === "tag" && node.name === "script") return <></>;
      if (node.type === "tag" && node.name === "a") {
        const attrs = { ...(node.attribs || {}) };
        const href = attrs.href || "";
        const to = cleanRoutes[href] || cleanRoutes[href.toLowerCase()] || null;
        if (to) {
          const linkProps = { ...attrs, to, className: attrs.class || undefined };
          delete linkProps.href; delete linkProps.class;
          return <Link {...linkProps}>{domToReact(node.children, options)}</Link>;
        }
        if (href === "#" || (!href && attrs["aria-disabled"] === "true")) {
          const spanProps = { ...attrs, className: attrs.class || undefined, "aria-disabled": "true" };
          delete spanProps.href; delete spanProps.class;
          return <span {...spanProps}>{domToReact(node.children, options)}</span>;
        }
        if (href.startsWith("/") && !href.startsWith("//") && !/\.(xml|txt|pdf|png|jpe?g|webp|svg|ico|webmanifest)$/i.test(href)) {
          const linkProps = { ...attrs, to: href, className: attrs.class || undefined };
          delete linkProps.href; delete linkProps.class;
          return <Link {...linkProps}>{domToReact(node.children, options)}</Link>;
        }
      }
      if (node.type === "tag" && node.name === "div") {
        const cls = (node.attribs?.class || "").toLowerCase();
        if (/(card|practice|service|value)/.test(cls)) {
          const attrs = { ...(node.attribs || {}) };
          const className = `${attrs.class || ""} rb-spotlight-card`;
          delete attrs.class;
          return <SpotlightCard {...attrs} className={className}>{domToReact(node.children, options)}</SpotlightCard>;
        }
      }
      if (node.type === "tag" && node.name === "form") {
        const attrs = node.attribs || {};
        return <ContactForm className={attrs.class || ""} formId={attrs.id || ""}>
          {domToReact(node.children, options)}
        </ContactForm>;
      }
      if (node.type === "tag" && ["input", "select", "textarea"].includes(node.name)) {
        const raw = { ...(node.attribs || {}), name: controlName(node) };
        const attrs = { ...raw, className: raw.class, autoComplete: raw.autocomplete, tabIndex: raw.tabindex };
        delete attrs.class; delete attrs.autocomplete; delete attrs.tabindex;
        for (const key of ["required", "disabled", "multiple", "checked", "selected", "readonly"]) {
          if (key in attrs) attrs[key === "readonly" ? "readOnly" : key] = true;
        }
        if (node.name === "input" && attrs.type === "text" && attrs.name === "fullName") attrs.autoComplete = "name";
        return React.createElement(node.name, attrs, node.name === "select" ? domToReact(node.children, options) : undefined);
      }
      if (node.type === "tag" && node.name === "img") {
        const attrs = { ...(node.attribs || {}) };
        if (attrs.src && attrs.src.startsWith("assets/")) attrs.src = "/" + attrs.src;
        attrs.className = attrs.class; delete attrs.class;
        const dims = imageDimensions[attrs.src];
        if (dims) {
          attrs.width = attrs.width || dims[0];
          attrs.height = attrs.height || dims[1];
        }
        if (!attrs.alt) attrs.alt = attrs.src?.split("/").pop()?.replace(/\.(webp|png|jpe?g|svg)$/i, "").replace(/[-_]/g, " ") || "";
        attrs.decoding = "async";
        if (!attrs.loading) attrs.loading = attrs.className?.includes("brand-logo") ? "eager" : "lazy";
        return <img {...attrs} />;
      }
      return undefined;
    }
  };
  return <>{parse(markup, options)}</>;
}
