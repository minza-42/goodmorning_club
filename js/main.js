document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const overlayMenu = document.getElementById("overlayMenu");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  menuBtn.addEventListener("click", () => {
    overlayMenu.classList.toggle("open");
  });
  closeMenuBtn.addEventListener("click", () => {
    overlayMenu.classList.remove("open");
  });
  overlayMenu.addEventListener("click", (e) => {
    if (e.target === overlayMenu) {
      overlayMenu.classList.remove("open");
    }
  });
});
