const greetBtn = document.getElementById("greet-btn");
const greetMessage = document.getElementById("greet-message");
const contactForm = document.getElementById("contact-form");
const visitorNameInput = document.getElementById("visitor-name");
const contactStatus = document.getElementById("contact-status");
const themeToggle = document.getElementById("theme-toggle");
const yearSpan = document.getElementById("year");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

yearSpan.textContent = new Date().getFullYear();

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

greetBtn.addEventListener("click", () => {
  const greeting = getTimeGreeting();
  greetMessage.textContent = greeting + " — thanks for visiting my portfolio.";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = visitorNameInput.value.trim();
  if (!name) return;

  contactStatus.textContent = "Thank you, " + name + ". Your note has been recorded.";
  visitorNameInput.value = "";
});

function updateActiveNav() {
  let currentId = "home";
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === "#" + currentId;
    link.classList.toggle("active", isMatch);
  });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();
