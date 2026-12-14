const faqButton = document.getElementById("faq-toggle");
const answers = [...document.querySelectorAll("#faq-answers details")];

// The HTML details elements let visitors open each question on its own.
// This button adds a way to open or close all answers together.
function updateButtonLabel() {
  const allOpen = answers.every((answer) => answer.open);
  faqButton.textContent = allOpen ? "Collapse all answers" : "Expand all answers";
}

faqButton.addEventListener("click", () => {
  const shouldOpen = answers.some((answer) => !answer.open);

  answers.forEach((answer) => {
    answer.open = shouldOpen;
  });

  updateButtonLabel();
});

answers.forEach((answer) => {
  answer.addEventListener("toggle", updateButtonLabel);
});

updateButtonLabel();
faqButton.hidden = false;