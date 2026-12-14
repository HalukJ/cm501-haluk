// "Start a new book" form (Lab O pattern): our messages instead of browser bubbles.
// Without JavaScript the browser still checks the required fields itself.
import { messageFor } from "./form-messages.js";
import { startBook } from "./editor.js";

const form = document.querySelector("#book-form");
const summary = document.querySelector("#error-summary");
const summaryTitle = document.querySelector("#error-summary-title");
const errorList = document.querySelector("#error-list");

// 1. Our messages instead of the browser bubbles
form.noValidate = true;

// A radio group has one message for the whole group, keyed by its name.
function errorId(field) {
  const key = field.type === "radio" ? field.name : field.id;
  return `${key}-error`;
}

// The fields that belong to one message (all radios of a group, or one field)
function fieldsOf(field) {
  return field.type === "radio" ? [...form.elements[field.name]] : [field];
}

function addDescribedBy(field, id) {
  const ids = (field.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);
  if (!ids.includes(id)) field.setAttribute("aria-describedby", [id, ...ids].join(" "));
}

function removeDescribedBy(field, id) {
  const ids = (field.getAttribute("aria-describedby") ?? "").split(" ").filter((x) => x && x !== id);
  if (ids.length) field.setAttribute("aria-describedby", ids.join(" "));
  else field.removeAttribute("aria-describedby");
}

// Where does the message go? Radio group: after the legend. Checkbox: above its row.
function placeMessage(field, message) {
  if (field.type === "radio") {
    field.closest("fieldset").querySelector("legend").after(message);
  } else if (field.type === "checkbox") {
    field.closest(".choice").before(message);
  } else {
    field.before(message);
  }
}

// 2. Show one error: icon + text (not colour only), aria-invalid, aria-describedby
function showError(field, text) {
  const id = errorId(field);
  let message = document.getElementById(id);
  if (!message) {
    message = document.createElement("p");
    message.className = "error";
    message.id = id;
    placeMessage(field, message);
  }
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "⚠ ";
  message.replaceChildren(icon, `Error: ${text}`);

  for (const el of fieldsOf(field)) {
    el.setAttribute("aria-invalid", "true");
    addDescribedBy(el, id);
  }
}

// 3. Remove the error again (the hint id stays in aria-describedby)
function clearError(field) {
  const id = errorId(field);
  document.getElementById(id)?.remove();
  for (const el of fieldsOf(field)) {
    el.removeAttribute("aria-invalid");
    removeDescribedBy(el, id);
  }
}

// All invalid fields, with only one entry per radio group
function invalidFields() {
  const invalid = [...form.elements].filter((el) => el.willValidate && !el.checkValidity());
  return invalid.filter((el, index) => el.type !== "radio" || invalid.findIndex((x) => x.name === el.name) === index);
}

// 4. Error summary: heading + one link per problem, then focus on the summary
function showSummary(fields) {
  summaryTitle.textContent =
    fields.length === 1 ? "There is 1 problem with your book details" : `There are ${fields.length} problems with your book details`;

  const links = fields.map((field) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${field.id}`;
    link.textContent = messageFor(field);
    li.append(link);
    return li;
  });
  errorList.replaceChildren(...links);
  summary.hidden = false;
  summary.focus();
}

// All valid: create the book and open the chapter editor (js/editor.js)
function createBook() {
  summary.hidden = true;
  const field = (name) => form.elements[name].value.trim();
  startBook({
    title: field("title"),
    author: field("pen-name"),
    genre: field("genre"),
    audience: form.elements.audience.value,
    description: field("description"),
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // there is no server: stay on the page

  for (const el of form.elements) {
    if (el.willValidate) clearError(el);
  }

  const invalid = invalidFields();
  if (invalid.length) {
    invalid.forEach((field) => showError(field, messageFor(field)));
    showSummary(invalid);
  } else {
    createBook();
  }
});

// A summary link moves the focus into the field, not only the scroll position
errorList.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  event.preventDefault();
  document.querySelector(link.getAttribute("href")).focus();
});

// 5. Validate late, clear early: an error disappears as soon as the field is valid
function clearIfValid(event) {
  const field = event.target;
  if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) {
    clearError(field);
  }
}

form.addEventListener("input", clearIfValid);
form.addEventListener("change", clearIfValid);
