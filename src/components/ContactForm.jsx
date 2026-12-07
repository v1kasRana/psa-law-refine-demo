import React, { cloneElement, isValidElement } from "react";

function disableFormControls(node) {
  if (Array.isArray(node)) return node.map((child, index) => (
    <React.Fragment key={index}>{disableFormControls(child)}</React.Fragment>
  ));
  if (!isValidElement(node)) return node;

  const children = node.props?.children;
  const nextChildren = children ? disableFormControls(children) : children;
  const isControl = ["input", "select", "textarea", "button"].includes(
    typeof node.type === "string" ? node.type : ""
  );

  return cloneElement(node, {
    ...(isControl ? { disabled: true, "aria-disabled": "true" } : {}),
    ...(nextChildren !== undefined ? { children: nextChildren } : {})
  });
}

export default function ContactForm({ children, className = "", formId = "" }) {
  return (
    <section className={className} id={formId || undefined} aria-label="Contact form unavailable">
      {disableFormControls(children)}
      <div className="alert alert-info mt-3" role="status">
        <strong>Online enquiry submissions are currently disabled.</strong>
        <p className="mb-2">
          No information entered on this page is submitted or stored. Please contact the office
          directly using the published telephone or email links.
        </p>
        <p className="mb-0">
          This website does not ask for or store SMTP credentials.
        </p>
      </div>
    </section>
  );
}
