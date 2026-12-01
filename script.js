/* ==========================================================
   Portfolio Configuration — Update your personal links here
   ========================================================== */
const PORTFOLIO_CONFIG = {
  email: "antima.tiwari@example.com",
  linkedin: "https://www.linkedin.com/in/your-username",
  github: "https://github.com/your-username",
  resumeFile: "assets/Antima_Tiwari_Resume.pdf",
  roles: [
    "Aspiring Software Developer",
    "Aspiring Software Tester",
    "AWS Cloud Certified",
    "Python • SQL • AI/ML"
  ]
};

document.documentElement.classList.add("js-ready");

(() => {
  "use strict";

  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

  /* 1. Populate Links & Year */
  $$('[data-link="linkedin"]').forEach(el => (el.href = PORTFOLIO_CONFIG.linkedin));
  $$('[data-link="github"]').forEach(el => (el.href = PORTFOLIO_CONFIG.github));
  $$('[data-link="email"]').forEach(el => (el.href = `mailto:${PORTFOLIO_CONFIG.email}`));
  $$('[data-text="email"]').forEach(el => (el.textContent = PORTFOLIO_CONFIG.email));

  const yearEl = $("#currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* 2. Toast Helper */
  const toastEl = $("#toast");
  let toastTimeout;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 3500);
  }

  /* 3. Profile Image Fallback */
  const profileImg = $("#profileImage");
  const profileFallback = $("#profileFallback");
  if (profileImg && profileFallback) {
    const activateFallback = () => {
      profileImg.classList.add("hidden");
      profileFallback.classList.add("show");
    };
    profileImg.addEventListener("error", activateFallback);
    if (profileImg.complete && profileImg.naturalWidth === 0) activateFallback();
  }

  /* 4. Typing Animation */
  const typedTarget = $("#typedText");
  if (typedTarget) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function runTyping() {
      const currentPhrase = PORTFOLIO_CONFIG.roles[roleIndex];
      typedTarget.textContent = currentPhrase.slice(0, charIndex);

      let speed = isDeleting ? 40 : 85;
      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        speed = 1600;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % PORTFOLIO_CONFIG.roles.length;
        speed = 350;
      }

      charIndex += isDeleting ? -1 : 1;
      setTimeout(runTyping, speed);
    }
    runTyping();
  }

  /* 5. Scroll Progress, Navbar State & Active Link */
  const navbar = $("#navbar");
  const progressBar = $("#scrollProgress");
  const backToTop = $("#backToTop");
  const navLinks = $$(".nav-link");
  const sections = navLinks.map(link => $(link.getAttribute("href"))).filter(Boolean);

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = (docHeight > 0 ? (scrollY / docHeight) * 100 : 0) + "%";
    }
    if (navbar) navbar.classList.toggle("scrolled", scrollY > 30);
    if (backToTop) backToTop.classList.toggle("show", scrollY > 500);

    const marker = scrollY + window.innerHeight * 0.35;
    let activeSection = sections[0];
    sections.forEach(sec => {
      if (sec.offsetTop <= marker) activeSection = sec;
    });
    if (activeSection) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeSection.id}`);
      });
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 6. Mobile Navigation Menu */
  const menuToggle = $("#menuToggle");
  const navMenu = $("#navMenu");

  if (menuToggle && navMenu) {
    const toggleMenu = state => {
      navMenu.classList.toggle("open", state);
      menuToggle.classList.toggle("open", state);
      menuToggle.setAttribute("aria-expanded", String(state));
    };

    menuToggle.addEventListener("click", () => {
      toggleMenu(!navMenu.classList.contains("open"));
    });

    $$("a", navMenu).forEach(link => {
      link.addEventListener("click", () => toggleMenu(false));
    });
  }

  /* 7. Reliable Scroll Reveal with Safety Timer */
  const revealElements = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
    );
    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add("visible"));
  }

  // Fallback: ensure all elements become visible within 1.2s even if observer doesn't fire
  setTimeout(() => {
    $$(".reveal:not(.visible)").forEach(el => el.classList.add("visible"));
  }, 1200);

  /* 8. Subtle Cursor Glow */
  const cursorGlow = $("#cursorGlow");
  if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      e => {
        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";
      },
      { passive: true }
    );
  }

  /* 9. Resume Download Check */
  const resumeBtn = $("#downloadResumeBtn");
  if (resumeBtn) {
    resumeBtn.setAttribute("href", PORTFOLIO_CONFIG.resumeFile);
    resumeBtn.addEventListener("click", async e => {
      if (location.protocol === "file:") return;
      e.preventDefault();
      try {
        const res = await fetch(PORTFOLIO_CONFIG.resumeFile, { method: "HEAD" });
        if (!res.ok) throw new Error("Not found");
        const tempLink = document.createElement("a");
        tempLink.href = PORTFOLIO_CONFIG.resumeFile;
        tempLink.download = "Antima_Tiwari_Resume.pdf";
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
        showToast("Downloading Resume...");
      } catch {
        showToast("Please place your PDF resume at " + PORTFOLIO_CONFIG.resumeFile);
      }
    });
  }

  /* 10. Contact Form Validation */
  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#senderName").value.trim();
      const email = $("#senderEmail").value.trim();
      const message = $("#senderMessage").value.trim();

      $("#nameError").textContent = name.length < 2 ? "Please enter your name." : "";
      $("#emailError").textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
        ? "Please enter a valid email address."
        : "";
      $("#messageError").textContent = message.length < 10 ? "Please enter at least 10 characters." : "";

      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 10) {
        showToast("Please fix the highlighted fields.");
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
      window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
      contactForm.reset();
    });
  }
})();