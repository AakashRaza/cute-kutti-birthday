
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");

const modal = document.getElementById("surpriseModal");
const surpriseBtn = document.getElementById("surpriseBtn");
const modalClose = document.getElementById("modalClose");
const modalOk = document.getElementById("modalOk");

const revealBtn = document.getElementById("revealBtn");
const secretReveal = document.getElementById("secretReveal");

// Mobile navigation
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
}

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }

    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Open and close surprise modal
const openModal = () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
};

const closeModal = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  surpriseBtn.focus();
};

if (surpriseBtn) surpriseBtn.addEventListener("click", openModal);
if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalOk) modalOk.addEventListener("click", closeModal);

if (modal) {
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal?.classList.contains("open")) {
    closeModal();
  }
});

// Reveal secret nickname
if (revealBtn && secretReveal) {
  revealBtn.addEventListener("click", () => {
    secretReveal.classList.add("show");
    revealBtn.style.display = "none";
  });
}

// Active navigation while scrolling
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => observer.observe(section));

// Decorative stars in hero
const stars = document.querySelector(".stars");

if (stars) {
  for (let i = 0; i < 34; i++) {
    const star = document.createElement("span");
    star.textContent = i % 3 === 0 ? "✧" : "·";
    star.style.left = `${(i * 37) % 100}%`;
    star.style.top = `${(i * 53) % 95}%`;
    star.style.animationDelay = `${(i % 7) * 0.35}s`;
    stars.appendChild(star);
  }
}
