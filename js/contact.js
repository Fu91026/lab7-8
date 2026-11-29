// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().

const form = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");
const firstNameField = document.querySelector("#firstName");
const emailField = document.querySelector("#email");
const messageField = document.querySelector("#message");
const consentField = document.querySelector("#consent");

// Keep all the fields in one list, in page order, so we can check them in a loop.
const fields = [firstNameField, emailField, messageField, consentField];

// Show a specific error message under a field and mark the field as invalid.
function showError(field, message) {
  const feedback = document.querySelector("#" + field.id + "Feedback");
  feedback.textContent = message;
  field.classList.add("is-invalid");
  field.setAttribute("aria-invalid", "true");
}

// Remove the error message and the invalid style from a field.
function clearError(field) {
  const feedback = document.querySelector("#" + field.id + "Feedback");
  feedback.textContent = "";
  field.classList.remove("is-invalid");
  field.removeAttribute("aria-invalid");
}

// Check one field and return an error message, or an empty string if it is OK.
function getErrorMessage(field) {
  if (field === firstNameField) {
    if (field.value.trim() === "") {
      return "Please enter your first name.";
    }
  }

  if (field === emailField) {
    const emailText = field.value.trim();
    if (emailText === "") {
      return "Please enter your email address.";
    }
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailText);
    if (!looksLikeEmail) {
      return "Please enter a valid email address, like name@example.com.";
    }
  }

  if (field === messageField) {
    const messageText = field.value.trim();
    if (messageText === "") {
      return "Please write a message.";
    }
    if (messageText.length < 10) {
      return "Your message is too short. Please write at least 10 characters.";
    }
  }

  if (field === consentField) {
    if (!field.checked) {
      return "Please tick the box to agree to be contacted.";
    }
  }

  return "";
}

// When the form is submitted, check every field, focus the first bad one, or show the thank-you message.
form.addEventListener("submit", function (event) {
  event.preventDefault();
  confirmBox.classList.add("d-none");

  let firstInvalidField = null;

  for (const field of fields) {
    const message = getErrorMessage(field);
    if (message !== "") {
      showError(field, message);
      if (firstInvalidField === null) {
        firstInvalidField = field;
      }
    } else {
      clearError(field);
    }
  }

  if (firstInvalidField !== null) {
    firstInvalidField.focus();
    return;
  }

  const firstName = firstNameField.value.trim();
  const email = emailField.value.trim();
  confirmBox.textContent = `Thanks, ${firstName}! We received your message and will reply to ${email} soon.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

// As the visitor fixes a field, clear its error right away.
for (const field of fields) {
  // When the visitor types in (or ticks) this field, remove its error message.
  field.addEventListener("input", function () {
    clearError(field);
  });
}