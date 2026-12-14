// Error texts for the Write form. Say what is wrong AND how to fix it.
const messages = {
  title: {
    valueMissing: "Enter a title for your book.",
    tooShort: "Enter a title with at least 2 characters.",
  },
  "pen-name": {
    valueMissing: "Enter the author name readers should see on the cover.",
  },
  genre: {
    valueMissing: "Choose a genre for your book.",
  },
  audience: {
    valueMissing: "Choose who the book is for: children, young adults or adults.",
  },
  rights: {
    valueMissing: "Confirm that you wrote this book or have the rights to publish it.",
  },
};

// Which message fits? The browser already knows what is wrong (field.validity).
export function messageFor(field) {
  const texts = messages[field.name] ?? {};
  if (field.validity.valueMissing) return texts.valueMissing ?? "Fill in this field.";
  if (field.validity.tooShort) return texts.tooShort ?? "This text is too short.";
  return "Check this field.";
}
