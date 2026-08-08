/* =========================================================
   SPICE HAVEN
   PROFESSIONAL RESTAURANT WEBSITE
   JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =====================================================
       ELEMENTS
    ===================================================== */

  const header = document.querySelector(".header");
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  const backToTop = document.querySelector(".back-to-top");

  const preloader = document.querySelector(".preloader");

  const reservationForm = document.querySelector("#reservationForm");

  const reservationModal = document.querySelector(".modal");

  const modalClose = document.querySelector(".modal-close");

  const menuTabs = document.querySelectorAll(".menu-tab");

  const menuCards = document.querySelectorAll(".menu-card");

  const galleryItems = document.querySelectorAll(".gallery-item");

  const galleryLightbox = document.querySelector(".gallery-lightbox");

  const lightboxImage = document.querySelector(".gallery-lightbox img");

  const lightboxClose = document.querySelector(".lightbox-close");

  const revealElements = document.querySelectorAll(".reveal");

  const counters = document.querySelectorAll(".counter");

  /* =====================================================
       PRELOADER
    ===================================================== */

  window.addEventListener("load", () => {
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add("hide");
      }
    }, 500);
  });

  /* =====================================================
       HEADER SCROLL EFFECT
    ===================================================== */

  function handleHeader() {
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeader);

  handleHeader();

  /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");

      const icon = mobileMenuBtn.querySelector("i");

      if (!icon) return;

      if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

        document.body.classList.add("no-scroll");
      } else {
        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

        document.body.classList.remove("no-scroll");
      }
    });
  }

  /* =====================================================
       CLOSE MOBILE MENU WHEN LINK IS CLICKED
    ===================================================== */

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!navMenu) return;

      navMenu.classList.remove("active");

      document.body.classList.remove("no-scroll");

      const icon = mobileMenuBtn?.querySelector("i");

      if (icon) {
        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");
      }
    });
  });

  /* =====================================================
       ACTIVE NAV LINK
    ===================================================== */

  const sections = document.querySelectorAll("section[id]");

  function updateActiveNav() {
    const scrollPosition = window.scrollY + 150;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;

      const sectionHeight = section.offsetHeight;

      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active");

          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);

  updateActiveNav();

  /* =====================================================
       BACK TO TOP
    ===================================================== */

  function handleBackToTop() {
    if (!backToTop) return;

    if (window.scrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  }

  window.addEventListener("scroll", handleBackToTop);

  handleBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,

        behavior: "smooth",
      });
    });
  }

  /* =====================================================
       MENU FILTER
    ===================================================== */

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.category;

      menuTabs.forEach((item) => {
        item.classList.remove("active");
      });

      tab.classList.add("active");

      menuCards.forEach((card) => {
        const cardCategory = card.dataset.category;

        if (category === "all" || cardCategory === category) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });

  /* =====================================================
       SCROLL REVEAL
    ===================================================== */

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < windowHeight - 80) {
        element.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);

  revealOnScroll();

  /* =====================================================
       COUNTER ANIMATION
    ===================================================== */

  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;

    const statsSection = document.querySelector(".stats-section");

    if (!statsSection) return;

    const sectionTop = statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {
      countersStarted = true;

      counters.forEach((counter) => {
        const target = parseInt(
          counter.dataset.target || counter.textContent.replace(/\D/g, ""),
        );

        let current = 0;

        const duration = 1800;

        const increment = target / (duration / 16);

        function updateCounter() {
          current += increment;

          if (current < target) {
            counter.textContent = Math.floor(current) + "+";

            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + "+";
          }
        }

        updateCounter();
      });
    }
  }

  window.addEventListener("scroll", animateCounters);

  animateCounters();

  /* =====================================================
       RESERVATION FORM
    ===================================================== */

  if (reservationForm) {
    reservationForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const submitButton = reservationForm.querySelector(".form-submit");

      const originalButtonText = submitButton ? submitButton.innerHTML : "";

      if (submitButton) {
        submitButton.disabled = true;

        submitButton.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>
                         Sending...`;
      }

      const formData = new FormData(reservationForm);

      try {
        /*
                        IMPORTANT:

                        Your HTML form should have:

                        action="https://formspree.io/f/xyegkdwa"

                        method="POST"

                        This JavaScript sends the
                        reservation information to Formspree.
                    */

        const response = await fetch(reservationForm.action, {
          method: "POST",

          body: formData,

          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          reservationForm.reset();

          if (reservationModal) {
            reservationModal.classList.add("show");

            document.body.classList.add("no-scroll");
          }
        } else {
          throw new Error("Form submission failed.");
        }
      } catch (error) {
        console.error(error);

        alert(
          "Sorry, something went wrong. Please call the restaurant directly.",
        );
      } finally {
        if (submitButton) {
          submitButton.disabled = false;

          submitButton.innerHTML = originalButtonText;
        }
      }
    });
  }

  /* =====================================================
       RESERVATION MODAL
    ===================================================== */

  function closeReservationModal() {
    if (!reservationModal) return;

    reservationModal.classList.remove("show");

    document.body.classList.remove("no-scroll");
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeReservationModal);
  }

  if (reservationModal) {
    reservationModal.addEventListener("click", (event) => {
      if (event.target === reservationModal) {
        closeReservationModal();
      }
    });
  }

  /* =====================================================
       ESC KEY
    ===================================================== */

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeReservationModal();

      closeLightbox();
    }
  });

  /* =====================================================
       GALLERY LIGHTBOX
    ===================================================== */

  function openLightbox(imageSrc, imageAlt) {
    if (!galleryLightbox || !lightboxImage) return;

    lightboxImage.src = imageSrc;

    lightboxImage.alt = imageAlt || "Restaurant image";

    galleryLightbox.classList.add("active");

    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    if (!galleryLightbox) return;

    galleryLightbox.classList.remove("active");

    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");

      if (!image) return;

      openLightbox(image.src, image.alt);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (galleryLightbox) {
    galleryLightbox.addEventListener("click", (event) => {
      if (event.target === galleryLightbox) {
        closeLightbox();
      }
    });
  }

  /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

  const smoothLinks = document.querySelectorAll('a[href^="#"]');

  smoothLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;

      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,

        behavior: "smooth",
      });
    });
  });

  /* =====================================================
       RESERVATION DATE
       PREVENT PAST DATES
    ===================================================== */

  const dateInput = document.querySelector("#date");

  if (dateInput) {
    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    dateInput.min = `${year}-${month}-${day}`;
  }

  /* =====================================================
       PHONE NUMBER VALIDATION
    ===================================================== */

  const phoneInput = document.querySelector("#phone");

  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = phoneInput.value.replace(/[^0-9+ ]/g, "");
    });
  }

  /* =====================================================
       FORM INPUT VALIDATION
    ===================================================== */

  if (reservationForm) {
    reservationForm.addEventListener("input", (event) => {
      const input = event.target;

      if (
        input.tagName !== "INPUT" &&
        input.tagName !== "TEXTAREA" &&
        input.tagName !== "SELECT"
      )
        return;

      if (input.checkValidity()) {
        input.style.borderColor = "";
      }
    });
  }

  /* =====================================================
       WHATSAPP BUTTON
    ===================================================== */

  const whatsappButtons = document.querySelectorAll(".whatsapp-link");

  whatsappButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      /*
                    Replace the number below
                    with the restaurant's
                    WhatsApp number.

                    IMPORTANT:
                    Use country code.

                    India example:

                    7307718311
                */

      const phone = "7307718311";

      const message = encodeURIComponent(
        "Hello Spice Haven! I would like to know more about your restaurant and reservations.",
      );

      const whatsappURL = `https://wa.me/${phone}?text=${message}`;

      event.preventDefault();

      window.open(whatsappURL, "_blank");
    });
  });

  /* =====================================================
       PHONE CALL BUTTON
    ===================================================== */

  const phoneButtons = document.querySelectorAll(".phone-link");

  phoneButtons.forEach((button) => {
    button.addEventListener("click", () => {
      /*
                    Change this number
                    to restaurant's
                    real phone number.
                */

      button.href = "tel:+7307718311";
    });
  });

  /* =====================================================
       LAZY LOAD IMAGES
    ===================================================== */

  const images = document.querySelectorAll("img");

  images.forEach((image) => {
    if (!image.hasAttribute("loading")) {
      image.setAttribute("loading", "lazy");
    }
  });

  /* =====================================================
       CURRENT YEAR
    ===================================================== */

  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  /* =====================================================
       PREVENT DOUBLE FORM SUBMISSION
    ===================================================== */

  if (reservationForm) {
    let submitting = false;

    reservationForm.addEventListener(
      "submit",
      (event) => {
        if (submitting) {
          event.preventDefault();

          return;
        }

        submitting = true;

        setTimeout(() => {
          submitting = false;
        }, 5000);
      },
      true,
    );
  }

  /* =====================================================
       CONSOLE MESSAGE
    ===================================================== */

  console.log("Spice Haven website loaded successfully.");
});
