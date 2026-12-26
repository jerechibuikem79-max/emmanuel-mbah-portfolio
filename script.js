document.getElementById("year").textContent = new Date().getFullYear();

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.style.opacity = link.getAttribute("href") === `#${entry.target.id}` ? "1" : ".55";
      });
    }
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });

sections.forEach((section) => observer.observe(section));
