const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d\-\s]+$/;
const indianMobilePattern = /^[6-9]\d{9}$/;
const controlCharacters = /[\u0000-\u001f\u007f]/;

export function validateContactPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { error: "Please provide valid enquiry details." };
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return { error: "Submission could not be verified." };
  }

  const data = {
    fullName: typeof payload.fullName === "string" ? payload.fullName.trim() : "",
    email: typeof payload.email === "string" ? payload.email.trim() : "",
    phone: typeof payload.phone === "string" ? payload.phone.trim() : "",
    practiceArea:
      typeof payload.practiceArea === "string" ? payload.practiceArea.trim() : "",
    message: typeof payload.message === "string" ? payload.message.trim() : ""
  };

  if (!data.fullName || !data.email || !data.phone || !data.message) {
    return { error: "Complete the required fields and try again." };
  }
  if (data.fullName.length > 120 || controlCharacters.test(data.fullName)) {
    return { error: "Enter a valid name of up to 120 characters." };
  }
  if (
    data.email.length > 254 ||
    controlCharacters.test(data.email) ||
    !emailPattern.test(data.email)
  ) {
    return { error: "Enter a valid email address." };
  }
  if (
    data.phone.length > 30 ||
    !phonePattern.test(data.phone)
  ) {
    return { error: "Phone number must contain numbers only." };
  }
  const phoneDigits = data.phone.replace(/\D/g, "");
  const mobileDigits =
    phoneDigits.length === 12 && phoneDigits.startsWith("91")
      ? phoneDigits.slice(2)
      : phoneDigits;
  if (!indianMobilePattern.test(mobileDigits)) {
    return { error: "Enter a 10-digit phone number starting with 6, 7, 8, or 9." };
  }
  if (data.practiceArea.length > 100 || controlCharacters.test(data.practiceArea)) {
    return { error: "Select a valid practice area." };
  }
  if (
    data.message.length < 5 ||
    data.message.length > 5000 ||
    controlCharacters.test(data.message.replace(/\n/g, "").replace(/\r/g, ""))
  ) {
    return { error: "Your message must be between 5 and 5000 characters." };
  }

  return { data };
}
