document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const overlayMenu = document.getElementById("overlayMenu");
  const menuBars = menuBtn.querySelectorAll(".menu-icon-bar");
  const menuX = menuBtn.querySelector(".menu-x");

  function setMenuIcon(open) {
    if (open) {
      menuBars.forEach((bar) => (bar.style.display = "none"));
      menuX.style.display = "flex";
    } else {
      menuBars.forEach((bar) => (bar.style.display = "block"));
      menuX.style.display = "none";
    }
  }

  menuBtn.addEventListener("click", () => {
    const isOpen = overlayMenu.classList.toggle("open");
    setMenuIcon(isOpen);
  });

  overlayMenu.addEventListener("click", (e) => {
    if (e.target === overlayMenu) {
      overlayMenu.classList.remove("open");
      setMenuIcon(false);
    }
  });

  // Stäng meny med Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlayMenu.classList.contains("open")) {
      overlayMenu.classList.remove("open");
      setMenuIcon(false);
    }
  });
  // Initiera rätt ikon
  setMenuIcon(false);
});
