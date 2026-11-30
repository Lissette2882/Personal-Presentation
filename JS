// =========================================================
// Portafolio · JavaScript
// 1) Abrir y cerrar el menú en celulares
// 2) Mostrar el año actual en el pie de página
// =========================================================

// 1. Menú para celulares
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("abierto");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Cerrar el menú al elegir una sección
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuButton.setAttribute("aria-expanded", false);
  });
});

// 2. Año actual en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();
