document.getElementById("year").textContent = new Date().getFullYear();

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  const open = navLinks.style.display === "flex";
  navLinks.style.display = open ? "none" : "flex";
  if (!open) {
    navLinks.style.position = "absolute";
    navLinks.style.top = "68px";
    navLinks.style.left = "0";
    navLinks.style.right = "0";
    navLinks.style.padding = "18px 4%";
    navLinks.style.background = "#fff";
    navLinks.style.flexDirection = "column";
    navLinks.style.borderBottom = "1px solid #eceef1";
  }
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 800) navLinks.style.display = "none";
  });
});
