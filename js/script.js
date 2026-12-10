
// Portfolio website JavaScript

console.log("Welcome to Set Khant's Portfolio!");

// Highlight navigation links when clicked
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});
