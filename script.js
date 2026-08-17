const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    navbar.classList.remove("open");
  });
});

window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const aboutSection = document.querySelector(".about-section");

  if (!aboutSection) return;

  const aboutElements = aboutSection.querySelectorAll(
    ".about-image, .about-content, .about-detail, .about-button"
  );

  aboutElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.transition =
      "opacity 0.8s ease, transform 0.8s ease";
  });

  const aboutObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        aboutElements.forEach((element, index) => {
          setTimeout(() => {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
          }, index * 120);
        });

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15
    }
  );

  aboutObserver.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
  const menuSection = document.querySelector(".menu-section");

  if (!menuSection) return;

  const menuElements = menuSection.querySelectorAll(
    ".section-heading, .menu-category"
  );

  menuElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.transition =
      "opacity 0.7s ease, transform 0.7s ease";
  });

  const menuObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        menuElements.forEach((element, index) => {
          setTimeout(() => {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
          }, index * 100);
        });

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12
    }
  );

  menuObserver.observe(menuSection);
});
document.addEventListener("DOMContentLoaded", () => {
  const gallerySection = document.querySelector(".gallery-section");

  if (!gallerySection) return;

  const galleryItems = gallerySection.querySelectorAll(
    ".section-heading, .gallery-item"
  );

  galleryItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(35px)";
    item.style.transition =
      "opacity 0.7s ease, transform 0.7s ease";
  });

  const galleryObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        galleryItems.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
          }, index * 100);
        });

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12
    }
  );

  galleryObserver.observe(gallerySection);
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".reservation-form");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#reservation-name").value.trim();
    const phone = document.querySelector("#reservation-phone").value.trim();
    const date = document.querySelector("#reservation-date").value;
    const time = document.querySelector("#reservation-time").value;
    const guests = document.querySelector("#reservation-guests").value;
    const message = document.querySelector("#reservation-message").value.trim();

    const subject = `Table Reservation - ${name}`;

    const body = `
Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}

Special Request:
${message || "None"}
    `.trim();

    window.location.href =
      `mailto:your@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const button = contactForm.querySelector("button");

    button.textContent = "Message Sent ✓";
    button.disabled = true;

    contactForm.reset();

    setTimeout(() => {
        button.innerHTML = 'Send Message <span>↗</span>';
        button.disabled = false;
    }, 3000);
});

const scrollTopBtn = document.getElementById("scrollTopBtn");

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});