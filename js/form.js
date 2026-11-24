// form.js: loaded on the Contact page only.
// Checks name, e-mail, address, telephone and message, then sends the form to Netlify Forms.
var form = document.getElementById("contactForm");
var statusBox = document.getElementById("formStatus");

function checkName(value) {
  return /^[A-Za-z][A-Za-z .'-]{1,59}$/.test(value.trim());
}

function checkEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function checkAddress(value) {
  return value.trim().length >= 8;
}

function checkTel(value) {
  var digits = value.replace(/[\s().+-]/g, "");
  return /^[0-9]{7,15}$/.test(digits);
}

function checkMessage(value) {
  return value.trim().length >= 10;
}

var messages = {
  name: "Enter your name using letters only (2 to 60 characters).",
  email: "Enter a valid e-mail address, such as name@example.com.",
  address: "Enter your full address (at least 8 characters).",
  tel: "Enter a telephone number with 7 to 15 digits. You may use + - ( ) and spaces.",
  message: "Write a message of at least 10 characters."
};

function isValid(field) {
  if (field.name === "name") { return checkName(field.value); }
  if (field.name === "email") { return checkEmail(field.value); }
  if (field.name === "address") { return checkAddress(field.value); }
  if (field.name === "tel") { return checkTel(field.value); }
  if (field.name === "message") { return checkMessage(field.value); }
  return true;
}

// Show or clear the error under one field. Returns true when the field is fine.
function checkField(field) {
  var ok = isValid(field);
  var feedback = field.parentElement.querySelector(".invalid-feedback");
  if (ok) {
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    field.removeAttribute("aria-invalid");
    feedback.innerHTML = "";
  } else {
    field.classList.remove("is-valid");
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
    feedback.innerHTML = messages[field.name];
  }
  return ok;
}

function showStatus(type, text) {
  statusBox.className = "mt-3 alert alert-" + type;
  statusBox.innerHTML = text;
}

function clearMarks() {
  var marked = form.querySelectorAll(".is-valid");
  for (var i = 0; i < marked.length; i++) {
    marked[i].classList.remove("is-valid");
  }
}

function sendForm() {
  var body = new URLSearchParams(new FormData(form)).toString();
  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body
  }).then(function (response) {
    if (response.ok) {
      showStatus("success", "Thank you. Your message was sent.");
      form.reset();
      clearMarks();
    } else {
      showStatus("danger", "Sorry, the message could not be sent. Please try again.");
    }
  }).catch(function () {
    showStatus("danger", "Network error. Please try again.");
  });
}

function submitForm(event) {
  event.preventDefault();
  var fields = form.querySelectorAll("input[name], textarea");
  var allOk = true;
  var firstBad = null;
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].type === "hidden") { continue; }
    if (!checkField(fields[i])) {
      allOk = false;
      if (firstBad === null) { firstBad = fields[i]; }
    }
  }
  if (allOk === false) {
    showStatus("danger", "Please fix the highlighted fields and try again.");
    firstBad.focus();
    return;
  }
  sendForm();
}

function leaveField(event) {
  checkField(event.target);
}

if (form) {
  var inputs = form.querySelectorAll("input[name], textarea");
  for (var j = 0; j < inputs.length; j++) {
    if (inputs[j].type !== "hidden") {
      inputs[j].addEventListener("blur", leaveField);
    }
  }
  form.addEventListener("submit", submitForm);
}
