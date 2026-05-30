document.addEventListener("DOMContentLoaded", () => {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }

  const navbar = document.querySelector(".custom-navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("custom-navbar--scrolled", window.scrollY > 50);
    });
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nombre = contactForm.querySelector("#nombre");
      const email = contactForm.querySelector("#email");
      const mensaje = contactForm.querySelector("#mensaje");
      let valid = true;

      [nombre, email, mensaje].forEach((field) => {
        if (!field.value.trim()) {
          field.classList.add("is-invalid");
          valid = false;
        } else {
          field.classList.remove("is-invalid");
        }
      });

      if (!valid) return;

      const successMsg = contactForm.querySelector(".form-success");
      if (successMsg) {
        successMsg.classList.add("form-success--visible");
      }

      contactForm.reset();
    });
  }
});
