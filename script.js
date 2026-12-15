
document.addEventListener("DOMContentLoaded", function () {

  // Mobile navigation menu
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  if (menuToggle && siteNav) {

    // Open and close menu
    menuToggle.addEventListener("click", function () {

      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
      );

      siteNav.classList.toggle("open", !isOpen);

    });

    // Close menu after clicking a navigation link
    siteNav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation"
        );

        siteNav.classList.remove("open");

      });

    });

  }

  // Automatically update copyright year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Prevent placeholder social links from jumping to the top
  document.querySelectorAll("[data-placeholder-link]").forEach(
    function (link) {

      link.addEventListener("click", function (event) {
        event.preventDefault();
      });

    }
  );

});
