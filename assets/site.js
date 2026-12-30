const ready = (callback) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback, { once: true });
  } else {
    callback();
  }
};

ready(() => {
  const menuButton = document.querySelector("[data-menu-button]");
  const navigation = document.querySelector("[data-navigation]");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });
  }

  document.querySelectorAll("[data-accordion]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.querySelector(button.dataset.accordion);
      if (!panel) return;

      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
      panel.classList.toggle("is-open", !isOpen);
    });

    document.querySelectorAll("[data-sector-link]").forEach((button) => {
      button.addEventListener("click", () => {
        window.location.href = button.dataset.sectorLink;
      });
    });
  });

  document.querySelectorAll("[data-scroll-top]").forEach((button) => {
    button.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  });

  const branchButton = document.querySelector("[data-call-branch]");
  if (branchButton) {
    branchButton.addEventListener("click", () => {
      window.location.href = "contact.html";
    });
  }

  const whatsappButton = document.querySelector("[data-whatsapp]");
  if (whatsappButton) {
    whatsappButton.addEventListener("click", () => {
      window.open(
        "https://wa.me/263773575394?text=Hi%20SuperGrow%2C%20I%20have%20a%20question%20about%20your%20stockfeeds.",
        "_blank",
        "noopener,noreferrer",
      );
    });
  }

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(element);
  });
});
