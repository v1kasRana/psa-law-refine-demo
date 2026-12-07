import React, { cloneElement, isValidElement, useState } from "react";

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

export default function ContactForm({
  children,
  className = "",
  formId = "",
  enabled = false
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus({ type: "info", message: "Sending your enquiry…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      let result;
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        result = await response.json();
      } else {
        await response.text();
        if (!response.ok) {
          throw new Error(
            `The contact service returned HTTP ${response.status}. Please try again or email the office directly.`
          );
        }
        throw new Error(
          "The contact service returned an unexpected response. Ensure the site is running with its contact API."
        );
      }

      if (!response.ok) {
        throw new Error(result.error || "Your enquiry could not be sent. Please try again.");
      }
      if (typeof result.message !== "string") {
        throw new Error("The server returned an unexpected response. Please try again.");
      }

      form.reset();
      setStatus({ type: "success", message: result.message });
    } catch (error) {
      setStatus({
        type: "danger",
        message:
          error instanceof TypeError
            ? "We could not reach the enquiry service. Please try again or email the office directly."
            : error instanceof Error
              ? error.message
              : "Your enquiry could not be sent. Please try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!enabled) {
    return (
      <section
        className={className}
        id={formId || undefined}
        aria-label="Contact form unavailable"
      >
        {disableFormControls(children)}
        <div className="alert alert-info mt-3" role="status">
          <strong>Online enquiry submissions are currently disabled.</strong>
          <p className="mb-0">
            No information entered here is submitted or stored. Please contact the office
            directly using the published telephone or email links.
          </p>
        </div>
      </section>
    );
  }

  return (
    <form
      className={className}
      id={formId || undefined}
      aria-label="Contact the office"
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
    >
      <div className="psa-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          autoComplete="off"
          id="contact-website"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </div>
      {status && (
        <div
          className={`alert alert-${status.type} mt-3`}
          role={status.type === "danger" ? "alert" : "status"}
          aria-live="polite"
        >
          {status.message}
        </div>
      )}
      <fieldset disabled={isSubmitting} className="border-0 p-0 m-0">
        {children}
      </fieldset>
    </form>
  );
}
