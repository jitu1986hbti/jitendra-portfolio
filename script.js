document.getElementById("year").textContent = new Date().getFullYear();
document.querySelector(".menu").addEventListener("click", () => {
  const nav = document.querySelector("nav");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  nav.style.position = "absolute";
  nav.style.right = "20px";
  nav.style.top = "64px";
  nav.style.flexDirection = "column";
  nav.style.padding = "18px";
  nav.style.background = "#101522";
  nav.style.border = "1px solid #263044";
  nav.style.borderRadius = "12px";
});
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => {
  if (window.innerWidth <= 800) document.querySelector("nav").style.display = "none";
}));