// Change navbar style on scroll
window.addEventListener("scroll", function() {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Toggle menu for mobile
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Highlight active menu item when clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", function() {
    document.querySelectorAll(".nav-links a").forEach(item => item.classList.remove("active"));
    this.classList.add("active");
  });
});
