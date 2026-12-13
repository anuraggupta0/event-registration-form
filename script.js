const form = document.querySelector("#registration-form");
const confirmation = document.querySelector("#confirmation");
const summary = document.querySelector("#summary");
const status = document.querySelector("#form-status");

const fields = {
  fullName: document.querySelector("#full-name"),
  email: document.querySelector("#email"),
  phone: document.querySelector("#phone"),
  year: document.querySelector("#year"),
  terms: document.querySelector("#terms")
};

const errorIds = {
  fullName: "name-error",
  email: "email-error",
  phone: "phone-error",
  year: "year-error",
  workshop: "workshop-error",
  terms: "terms-error"
};

function setError(key, message) {
  document.getElementById(errorIds[key]).textContent = message;
  const control = fields[key];
  if (control) control.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateField(key) {
  const value = fields[key].value.trim();
  let message = "";

  if (key === "fullName" && !value) message = "Please enter your full name.";
  if (key === "email") {
    if (!value) message = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Enter a valid email address (for example, name@example.com).";
  }
  if (key === "phone") {
    if (!value) message = "Please enter your phone number.";
    else if (!/^\d{10}$/.test(value)) message = "Phone number must contain exactly 10 digits.";
  }
  if (key === "year" && !value) message = "Please select your year of study.";
  if (key === "terms" && !fields.terms.checked) message = "You must agree before submitting.";

  setError(key, message);
  return !message;
}

function validateWorkshop() {
  const selected = form.querySelector('input[name="workshop"]:checked');
  const message = selected ? "" : "Please choose one workshop.";
  setError("workshop", message);
  return Boolean(selected);
}

Object.keys(fields).forEach((key) => {
  const control = fields[key];
  const eventName = control.type === "checkbox" || control.tagName === "SELECT" ? "change" : "input";
  control.addEventListener(eventName, () => validateField(key));
});
form.querySelectorAll('input[name="workshop"]').forEach((radio) => {
  radio.addEventListener("change", validateWorkshop);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = Object.keys(fields).map(validateField);
  results.push(validateWorkshop());

  if (results.some((result) => !result)) {
    status.textContent = "⚠ Please correct the errors shown above, then submit again.";
    const firstInvalid = form.querySelector('[aria-invalid="true"]') || form.querySelector('input[name="workshop"]');
    firstInvalid.focus();
    return;
  }

  const data = {
    "Full name": fields.fullName.value.trim(),
    "Email": fields.email.value.trim(),
    "Phone": fields.phone.value.trim(),
    "Year of study": fields.year.value,
    "Workshop": form.querySelector('input[name="workshop"]:checked').value,
    "Terms": "Agreed"
  };

  summary.replaceChildren();
  Object.entries(data).forEach(([label, value]) => {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    summary.append(dt, dd);
  });

  form.closest(".form-card").hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
});

document.querySelector("#register-again").addEventListener("click", () => {
  form.reset();
  Object.keys(errorIds).forEach((key) => setError(key, ""));
  Object.keys(fields).forEach((key) => fields[key].removeAttribute("aria-invalid"));
  status.textContent = "";
  confirmation.hidden = true;
  form.closest(".form-card").hidden = false;
  fields.fullName.focus();
});