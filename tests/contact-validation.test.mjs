import assert from "node:assert/strict";
import test from "node:test";
import { validateContactPayload } from "../server/contactValidation.js";

const validPayload = {
  fullName: "  Alex Example  ",
  email: " alex@example.com ",
  phone: "+1 (555) 123-4567",
  practiceArea: "Civil Litigation",
  message: "I would like to discuss a civil matter."
};

test("valid contact submissions are trimmed before email delivery", () => {
  const result = validateContactPayload(validPayload);

  assert.deepEqual(result, {
    data: {
      fullName: "Alex Example",
      email: "alex@example.com",
      phone: "+1 (555) 123-4567",
      practiceArea: "Civil Litigation",
      message: "I would like to discuss a civil matter."
    }
  });
});

test("invalid required fields and email addresses are rejected", () => {
  assert.match(validateContactPayload({}).error, /required fields/i);
  assert.match(
    validateContactPayload({ ...validPayload, email: "not-an-email" }).error,
    /valid email/i
  );
});

test("oversized messages and honeypot submissions are rejected", () => {
  assert.match(
    validateContactPayload({ ...validPayload, message: "x".repeat(5001) }).error,
    /between 5 and 5000/i
  );
  assert.match(
    validateContactPayload({ ...validPayload, website: "spam.example" }).error,
    /could not be verified/i
  );
});
