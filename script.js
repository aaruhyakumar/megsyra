// ==========================================================
//  Megsyra — Animation & Interaction Engine
// ==========================================================

/* -----------------------------------------------------------
   0. SHARED NAVBAR & FOOTER INJECTION
   ----------------------------------------------------------- */
const PAGES = [
  { href: "megsyra-final.html", label: "Home" },
  { href: "about.html",         label: "About" },
  { href: "leadership.html",    label: "Leadership" },
  { href: "programs.html",      label: "Programs" },
  { href: "contact.html",       label: "Contact" },
];

const SOCIAL_SVGS = {
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
  x:        `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  youtube:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>`,
  email:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>`,
  phone:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
};

const currentPage = location.pathname.split("/").pop() || "megsyra-final.html";

function buildNavbar() {
  const navLinks = PAGES.map(p =>
    `<a href="${p.href}"${currentPage === p.href ? ' class="active"' : ""}>${p.label}</a>`
  ).join("\n        ");

  return `
    <nav class="navbar">
      <a class="brand" href="megsyra-final.html" aria-label="Megsyra Solutions home">
        <img src="logo/megsyra-logo-transparent.png" alt="Megsyra Solutions logo">
      </a>
      <div class="nav-links">
        ${navLinks}
      </div>
      <a href="contact.html" class="button button-sm nav-cta">Get in Touch</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
    <div id="mobile-menu" class="mobile-menu">
      ${PAGES.map(p =>
        `<a href="${p.href}"${currentPage === p.href ? ' class="active"' : ""}>${p.label}</a>`
      ).join("\n      ")}
      <a href="contact.html" class="button button-sm mobile-cta">Get in Touch</a>
    </div>`;
}

function buildFooter() {
  return `
    <footer class="site-footer">

      <!-- Top CTA strip -->
      <div class="sf-cta-strip">
        <div class="sf-cta-inner">
          <div>
            <p class="sf-cta-label">Ready to make an impact?</p>
            <h2 class="sf-cta-heading">Let's build something meaningful together.</h2>
          </div>
          <a href="contact.html" class="button">Get in Touch</a>
        </div>
      </div>

      <!-- Main grid -->
      <div class="sf-main">

        <!-- Brand col -->
        <div class="sf-brand-col">
          <a class="sf-wordmark" href="megsyra-final.html" aria-label="Megsyra Solutions home">
            <span class="sf-word-megsyra">Megsyra</span>
            <span class="sf-word-solutions">Solutions</span>
          </a>
           <p class="sf-desc">Building technology-driven solutions for environmental, social, and economic progress at scale.</p>
          <ul class="sf-contact-list">
            <li><span class="sf-ci-badge">${SOCIAL_SVGS.email}</span><a href="mailto:Megsyrasolutions@gmail.com">Megsyrasolutions@gmail.com</a></li>
            <li><span class="sf-ci-badge">${SOCIAL_SVGS.phone}</span><a href="tel:+918778378452">+91 87783 78452</a></li>
            <li><span class="sf-ci-badge">${SOCIAL_SVGS.phone}</span><a href="tel:+919150789356">+91 91507 89356</a></li>
          </ul>
        </div>

        <!-- Nav col -->
        <div class="sf-links-col">
          <h4 class="sf-col-title">Navigate</h4>
          <nav class="sf-nav">
            <a href="megsyra-final.html"><span>Home</span></a>
            <a href="about.html"><span>About</span></a>
            <a href="leadership.html"><span>Leadership</span></a>
            <a href="programs.html"><span>Programs</span></a>
            <a href="contact.html"><span>Contact</span></a>
          </nav>
        </div>

        <!-- Social col -->
        <div class="sf-social-col">
          <h4 class="sf-col-title">Follow Us</h4>
          <p class="sf-social-desc">Stay updated with our latest innovations and community impact stories.</p>
          <div class="sf-socials">
            <a href="mailto:Megsyrasolutions@gmail.com" class="sf-social-btn" aria-label="Email">${SOCIAL_SVGS.email}</a>
            <a href="https://www.linkedin.com/company/megsyrasolutions" target="_blank" rel="noopener noreferrer" class="sf-social-btn" aria-label="LinkedIn">${SOCIAL_SVGS.linkedin}</a>
            <a href="https://www.instagram.com/megsyra_solutions" target="_blank" rel="noopener noreferrer" class="sf-social-btn" aria-label="Instagram">${SOCIAL_SVGS.instagram}</a>
            <a href="https://x.com/Megsyra" target="_blank" rel="noopener noreferrer" class="sf-social-btn" aria-label="X">${SOCIAL_SVGS.x}</a>
            <a href="https://www.youtube.com/@MegsyraSolutions" target="_blank" rel="noopener noreferrer" class="sf-social-btn" aria-label="YouTube">${SOCIAL_SVGS.youtube}</a>
            <a href="https://www.facebook.com/megsyrasolutions" target="_blank" rel="noopener noreferrer" class="sf-social-btn" aria-label="Facebook">${SOCIAL_SVGS.facebook}</a>
            <a href="https://whatsapp.com/channel/0029VbCIG0GKbYMKAjv8vj1U" target="_blank" rel="noopener noreferrer" class="sf-social-btn" aria-label="WhatsApp">${SOCIAL_SVGS.whatsapp}</a>
          </div>
        </div>

      </div>

      <!-- Bottom bar -->
      <div class="sf-bottom">
        <p>&copy; 2025 Megsyra Solutions. All rights reserved.</p>
        <div class="sf-bottom-links">
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms of Service</a>
          <a href="conduct.html">Code of Conduct</a>
        </div>
      </div>

    </footer>`;
}

// Inject into placeholders
const navPlaceholder = document.getElementById("shared-navbar");
const footerPlaceholder = document.getElementById("shared-footer");
if (navPlaceholder) navPlaceholder.outerHTML = buildNavbar();
if (footerPlaceholder) footerPlaceholder.outerHTML = buildFooter();

/* -----------------------------------------------------------
   1. MOBILE NAV TOGGLE
   ----------------------------------------------------------- */
const navToggle = document.querySelector(".nav-toggle");
const mobileMenu = document.querySelector("#mobile-menu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.classList.toggle("open");
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      // Close menu on any link tap
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.classList.remove("open");
    });
  });
}

/* -----------------------------------------------------------
   2. SCROLL PROGRESS BAR
   ----------------------------------------------------------- */
const scrollBar = document.createElement("div");
scrollBar.id = "scroll-bar";
document.body.prepend(scrollBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollBar.style.width = `${progress}%`;
}, { passive: true });

/* -----------------------------------------------------------
   3. CURSOR GLOW (desktop only)
   ----------------------------------------------------------- */
if (window.matchMedia("(pointer: fine)").matches) {
  const glow = document.createElement("div");
  glow.id = "cursor-glow";
  document.body.appendChild(glow);

  let glowX = 0, glowY = 0, targetX = 0, targetY = 0, rafId = null, active = false;

  document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!active) { active = true; loop(); }
  });

  function loop() {
    glowX += (targetX - glowX) * 0.08;
    glowY += (targetY - glowY) * 0.08;
    glow.style.transform = `translate(${glowX - 170}px, ${glowY - 170}px)`;
    const dx = Math.abs(targetX - glowX), dy = Math.abs(targetY - glowY);
    if (dx > 0.5 || dy > 0.5) rafId = requestAnimationFrame(loop);
    else active = false;
  }

  document.addEventListener("mouseleave", () => { glow.style.opacity = "0"; });
  document.addEventListener("mouseenter", () => { glow.style.opacity = "1"; });
}

/* -----------------------------------------------------------
   4. SCROLL REVEAL — all variants
   ----------------------------------------------------------- */
const revealSelectors = [".reveal", ".reveal-left", ".reveal-right", ".reveal-scale", ".line-reveal"];
const allRevealEls = document.querySelectorAll(revealSelectors.join(", "));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -20px 0px" });

  allRevealEls.forEach((el) => revealObserver.observe(el));
} else {
  allRevealEls.forEach((el) => el.classList.add("is-visible"));
}

/* -----------------------------------------------------------
   5. STAGGERED CHILDREN — auto-stagger cards inside grids
   ----------------------------------------------------------- */
const staggerParents = document.querySelectorAll(
  ".feature-grid:not(.no-stagger), .path-grid, .leader-grid, .mission-grid, .content-grid, .device-stats, .hero-metrics"
);

staggerParents.forEach((parent) => {
  const children = [...parent.children];
  children.forEach((child, i) => {
    if (!child.classList.contains("reveal")) {
      child.classList.add("reveal");
    }
    // Apply stagger delay based on position
    const delays = ["", "reveal-delay", "reveal-delay-2", "reveal-delay-3", "reveal-delay-4", "reveal-delay-5"];
    if (i > 0 && i < delays.length) {
      child.classList.add(delays[i]);
    }
  });
});

/* -----------------------------------------------------------
   6. 3D CARD TILT ON HOVER (desktop only)
   ----------------------------------------------------------- */
if (window.matchMedia("(pointer: fine)").matches) {
  const tiltCards = document.querySelectorAll(".card, .mission-card");

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const rotX = (dy / (rect.height / 2)) * -6;
      const rotY = (dx / (rect.width / 2)) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* -----------------------------------------------------------
   7. PARALLAX on orbital stage
   ----------------------------------------------------------- */
const parallaxScene = document.querySelector("[data-parallax]");

if (parallaxScene && window.matchMedia("(pointer: fine)").matches) {
  parallaxScene.addEventListener("mousemove", (event) => {
    const rect = parallaxScene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    parallaxScene.style.transform = `rotateX(${y * -10}deg) rotateY(${x * 12}deg)`;
  });

  parallaxScene.addEventListener("mouseleave", () => {
    parallaxScene.style.transform = "";
  });
}

/* -----------------------------------------------------------
   8. BUTTON RIPPLE EFFECT
   ----------------------------------------------------------- */
document.querySelectorAll(".button").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    ripple.className = "ripple-effect";
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
    this.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  });
});

/* -----------------------------------------------------------
   9. MAGNETIC HOVER on CTA button
   ----------------------------------------------------------- */
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".cta-band .button, .magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px) scale(1.04)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* -----------------------------------------------------------
   10. NUMBER COUNTER ANIMATION
   ----------------------------------------------------------- */
function animateCounter(el, target, duration = 1200) {
  let start = null;
  const isNumeric = /^\d+$/.test(target);
  if (!isNumeric) return; // skip alphanumeric like "3D", "PRO", "LIVE"

  const end = parseInt(target, 10);
  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    el.textContent = Math.floor(eased * end).toString().padStart(target.length, "0");
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const original = el.dataset.countTarget;
        animateCounter(el, original);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll(".hero-metrics strong, .device-stats strong").forEach((el) => {
    el.dataset.countTarget = el.textContent.trim();
    counterObserver.observe(el);
  });
}

/* -----------------------------------------------------------
   11. COMPARISON TABLE ROW STAGGER
   ----------------------------------------------------------- */
if ("IntersectionObserver" in window) {
  const tableObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const rows = entry.target.querySelectorAll("tbody tr");
        rows.forEach((row, i) => {
          setTimeout(() => row.classList.add("is-visible"), i * 90);
        });
        tableObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".compare-table").forEach((t) => tableObserver.observe(t));
}

/* -----------------------------------------------------------
   12. MARQUEE — duplicate track items for seamless loop
   ----------------------------------------------------------- */
document.querySelectorAll(".marquee-track").forEach((track) => {
  const clone = track.innerHTML;
  track.innerHTML += clone; // duplicate for infinite scroll
});

/* -----------------------------------------------------------
   13. NAVBAR SCROLL SHADOW
   ----------------------------------------------------------- */
// Navbar scroll interactions removed for static layout

/* -----------------------------------------------------------
   14. WEBSITE INTRO HANDLER — handled via inline script in HTML
   ----------------------------------------------------------- */
// Intro animation is driven by the inline <script> block in megsyra-final.html
// This ensures it fires immediately on parse, with no defer/load delay.
// site-ready class is added by that inline script after the sequence completes.

/* ============================================================
   FLIP CARD LOGIC — tap/click to flip, tap again to unflip
   Works on mobile touch, desktop click, and keyboard (Enter/Space)
   ============================================================ */
const flipCards = document.querySelectorAll(".flip-card");

flipCards.forEach((card) => {
  // Click / touch
  card.addEventListener("click", (e) => {
    // Don't flip when clicking the LinkedIn button (let it navigate)
    if (e.target.closest(".linkedin-flip-btn")) return;
    card.classList.toggle("flipped");
  });

  // Keyboard accessibility
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("flipped");
    }
  });
});
