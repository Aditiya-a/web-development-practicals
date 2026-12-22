const greetBtn = document.getElementById("greet-btn");
const greetMessage = document.getElementById("greet-message");
const contactForm = document.getElementById("contact-form");
const visitorNameInput = document.getElementById("visitor-name");
const contactStatus = document.getElementById("contact-status");
const yearSpan = document.getElementById("year");

yearSpan.textContent = new Date().getFullYear();

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

greetBtn.addEventListener("click", () => {
  const greeting = getTimeGreeting();
  greetMessage.textContent = greeting + "! Thanks for visiting my portfolio.";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = visitorNameInput.value.trim();
  if (!name) return;

  contactStatus.textContent = "Thanks, " + name + "! Your message has been noted.";
  visitorNameInput.value = "";
});
