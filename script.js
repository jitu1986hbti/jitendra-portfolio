document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("in-view");
  });
}, { threshold: 0.08 });

document.querySelectorAll(".section, .project-card, .skill-card, .timeline-item").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(12px)";
  el.style.transition = "opacity .55s ease, transform .55s ease";
  observer.observe(el);
});

const style = document.createElement("style");
style.textContent = ".in-view{opacity:1!important;transform:none!important}";
document.head.appendChild(style);
