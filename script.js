const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle.addEventListener("click", () => {
  siteNav.classList.toggle("open");
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
  });
});

const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

enquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const category = document.getElementById("category").value;
  formStatus.textContent = `Thank you, ${name}. Your enquiry for ${category} has been noted — call +91 98484 19131 for immediate assistance.`;
  enquiryForm.reset();
});