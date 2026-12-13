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

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(key, message) {
  document.getElementById(errorIds[key]).textContent = message;

  if (key === "workshop") {
    form.querySelectorAll('input[name="workshop"]').forEach((radio) => {
      radio.setAttribute("aria-invalid", message ? "true" : "false");
    });
    return;
  }

  fields[key].setAttribute("aria-invalid", message ? "true" : "false");
}

function validateField(key) {
  const value = fields[key].value.trim();
  let message = "";

  if (key === "fullName" && !value) {
    message = "Name is required";
  }

  if (key === "email") {
    if (!value) message = "Email is required";
    else if (!emailPattern.test(value)) message = "Enter a valid email address (example: name@example.com)";
  }

  if (key === "phone") {
    if (!value) message = "Phone is required";
    else if (!/^\d{10}$/.test(value)) message = "Enter exactly 10 digits, without spaces or letters";
  }

  if (key === "year" && !value) {
    message = "Choose your year of study";
  }

  if (key === "terms" && !fields.terms.checked) {
    message = "Please accept the terms";
  }

  setError(key, message);
  return !message;
}

function validateWorkshop() {
  const selected = form.querySelector('input[name="workshop"]:checked');
  const message = selected ? "" : "Choose a workshop";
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
    status.textContent = "Please review the highlighted fields and try again.";
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  status.textContent = "";

  const data = {
    "Full name": fields.fullName.value.trim(),
    "Email": fields.email.value.trim(),
    "Phone": fields.phone.value.trim(),
    "Year of study": fields.year.value,
    "Workshop": form.querySelector('input[name="workshop"]:checked').value,
    "Terms": "Accepted"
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
  form.querySelectorAll('input[name="workshop"]').forEach((radio) => radio.removeAttribute("aria-invalid"));
  status.textContent = "";
  confirmation.hidden = true;
  form.closest(".form-card").hidden = false;
  fields.fullName.focus();
});