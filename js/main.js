// Import SCSS
import "../css/style.scss";

// All funktionalitet från app.js
document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuButton");
  const overlayMenu = document.getElementById("mainNav");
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
  // Förhindra submit om ingen radioknapp är vald
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      const checked = form.querySelector('input[name="category"]:checked');
      if (!checked) {
        e.preventDefault();
        alert("You must select Sips, Grub or Other!");
      }
    });
  }
});
console.log("Main.js is loaded");
