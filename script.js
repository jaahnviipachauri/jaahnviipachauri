/* =========================================
   JAAHNVI PACHAURI — PORTFOLIO JAVASCRIPT
   script.js
========================================= */

/* =========================================
   1. TYPEWRITER EFFECT
========================================= */
const phrases = [
  "CSE (AI & ML) Undergraduate",
  "Developer & Builder",
  "AI Enthusiast",
  "Hackathon Competitor",
  "Problem Solver"
];

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
const typeEl    = document.getElementById("typewriter-text");

function type() {
  const currentPhrase = phrases[phraseIndex];

  if (!isDeleting) {
    // Typing forward
    typeEl.textContent = currentPhrase.slice(0, ++charIndex);
    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(type, 1800); // Pause before deleting
      return;
    }
  } else {
    // Deleting
    typeEl.textContent = currentPhrase.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(type, isDeleting ? 55 : 90);
}

// Start typewriter on load
type();

/* =========================================
   2. SCROLL REVEAL ANIMATION
========================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Animate skill bars when they come into view
      entry.target.querySelectorAll(".skill-fill").forEach(bar => {
        bar.style.width = bar.dataset.width + "%";
      });
    }
  });
}, { threshold: 0.1 });

// Observe all animated elements
document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .stagger, .skills-group"
).forEach(el => revealObserver.observe(el));

/* =========================================
   3. NAVBAR — BACKGROUND ON SCROLL
========================================= */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.style.background = "rgba(8,12,20,0.92)";
  } else {
    navbar.style.background = "rgba(8,12,20,0.7)";
  }
});

/* =========================================
   4. MOBILE MENU TOGGLE
========================================= */
function toggleMenu() {
  const mobileNav = document.getElementById("mobileNav");
  mobileNav.classList.toggle("open");
}

// Close mobile nav when clicking a link
document.querySelectorAll(".mobile-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mobileNav").classList.remove("open");
  });
});

/* =========================================
   5. CONTACT FORM — SEND MESSAGE
========================================= */
function sendMessage() {
  const name    = document.getElementById("f-name").value.trim();
  const email   = document.getElementById("f-email").value.trim();
  const subject = document.getElementById("f-subject").value.trim();
  const message = document.getElementById("f-message").value.trim();

  // Basic validation
  if (!name || !email || !message) {
    showToast("Please fill in all required fields.", "error");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast("Please enter a valid email address.", "error");
    return;
  }

  // Opens default mail client with prefilled details
  // Replace with a backend service (Formspree / EmailJS) for real sending
  const mailto = `mailto:pachaurijaahnvi2006@gmail.com`
    + `?subject=${encodeURIComponent(subject || "Portfolio Contact — " + name)}`
    + `&body=${encodeURIComponent(
        "Name: " + name + "\n"
      + "Email: " + email + "\n\n"
      + message
    )}`;

  window.location.href = mailto;
  showToast("Opening your email client...", "success");

  // Clear form
  document.getElementById("f-name").value    = "";
  document.getElementById("f-email").value   = "";
  document.getElementById("f-subject").value = "";
  document.getElementById("f-message").value = "";
}

/* =========================================
   6. TOAST NOTIFICATION HELPER
========================================= */
function showToast(msg, type = "success") {
  const toast   = document.getElementById("toast");
  const icon    = toast.querySelector("i");
  const textEl  = toast.querySelector("span");

  textEl.textContent = msg;

  if (type === "error") {
    icon.className         = "fas fa-exclamation-circle";
    toast.style.borderColor = "rgba(239,68,68,0.3)";
    icon.style.color        = "#f87171";
  } else {
    icon.className         = "fas fa-check-circle";
    toast.style.borderColor = "rgba(0,212,170,0.3)";
    icon.style.color        = "#00d4aa";
  }

  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

/* =========================================
   7. SMOOTH SCROLL FOR NAV LINKS
========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
