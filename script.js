
/* SPELLL 2027 — Responsive navigation */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {

  // Open and close the mobile navigation.
  menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  // Close the menu after clicking a navigation link.
  navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Open navigation");

    });

  });

  // Close the menu using the Escape key.
  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      navigation.classList.contains("open")
    ) {

      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Open navigation");

      menuButton.focus();

    }

  });

}
