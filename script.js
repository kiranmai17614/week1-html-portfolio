// Kiranmai Portfolio | Week 3 JavaScript features

// 1. Dark / Light mode: switch the body class and update the button label.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ Light mode";
  themeToggle.setAttribute("aria-pressed", "true");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

// 2. Contact form validation: check required fields and email format.
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = emailInput.value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!name || !email || !message) {
    showFormMessage("Please complete all fields before submitting.", "error");
    return;
  }

  if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address (example: name@example.com).", "error");
    emailInput.focus();
    return;
  }

  showFormMessage("Thank you! Your details passed validation.", "success");
  contactForm.reset();
});

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

// 3. Back-to-top button: show it after scrolling and smoothly return to the top.
const scrollTopButton = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  scrollTopButton.classList.toggle("visible", window.scrollY > 300);
});

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
