const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d.\-\s]+$/;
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
    data.phone.replace(/\D/g, "").length < 7 ||
    !phonePattern.test(data.phone)
  ) {
    return { error: "Enter a valid phone number." };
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
