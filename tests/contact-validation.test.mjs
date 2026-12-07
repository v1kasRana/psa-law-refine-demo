import assert from "node:assert/strict";
import test from "node:test";
import { validateContactPayload } from "../server/contactValidation.js";

const validPayload = {
  fullName: "  Alex Example  ",
  email: " alex@example.com ",
  phone: "+91 84486 09970",
  practiceArea: "Civil Litigation",
  message: "I would like to discuss a civil matter."
};

test("valid contact submissions are trimmed before email delivery", () => {
  const result = validateContactPayload(validPayload);

  assert.deepEqual(result, {
    data: {
      fullName: "Alex Example",
      email: "alex@example.com",
      phone: "+91 84486 09970",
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

test("phone numbers must be 10 digits starting with 6 through 9", () => {
  for (const phone of [
    "5999999999",
    "123456789",
    "98765432100",
    "98765abc12",
    "987654321a",
    "mobile9876543210"
  ]) {
    assert.match(
      validateContactPayload({ ...validPayload, phone }).error,
      /10-digit|valid phone|numbers only/i
    );
  }

  for (const phone of ["9876543210", "7987654321", "+91 84486 09970", "91-6999999999"]) {
    assert.equal(validateContactPayload({ ...validPayload, phone }).error, undefined);
  }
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
