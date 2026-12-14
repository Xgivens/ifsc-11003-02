const faqButton = document.getElementById("faq-toggle");
const answers = [...document.querySelectorAll("#faq-answers details")];

// Each question opens on its own through the HTML details element.
// This button lets visitors open or close all the answers together.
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

faqButton.hidden = false;