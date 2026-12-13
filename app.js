/**
 * Portfolio Configuration & Interactive Enhancements
 * Update links in SITE_CONFIG to propagate across nav, hero, and footer CTAs.
 */
const SITE_CONFIG = {
  name: "Rahul Jamba",
  youtubeChannelName: "Code Psychiatrist",
  youtubeUrl: "https://www.youtube.com/@codepsychiatrist1128",
  githubUrl: "https://github.com/rahuljamba",
  githubHandle: "@rahuljamba",
  phatakRepoUrl: "https://github.com/rahuljamba/Phatak",
  // Optional: set your public email (e.g. "you@example.com") to display a mailto & copy button
  contactEmail: "",
};

document.addEventListener("DOMContentLoaded", () => {
  syncDynamicLinks();
  initMobileMenu();
  initProjectFilters();
  initArchitectureToggles();
  initScrollReveal();
  initActiveNavTracking();
  initContactCopy();
});

/**
 * Syncs configurable links (e.g., YouTube channel URL & name) from SITE_CONFIG.
 */
function syncDynamicLinks() {
  document.querySelectorAll("[data-youtube-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.youtubeUrl);
    const label = el.querySelector("[data-youtube-name]");
    if (label) {
      label.textContent = SITE_CONFIG.youtubeChannelName;
    }
  });

  document.querySelectorAll("[data-github-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.githubUrl);
  });

  document.querySelectorAll("[data-mailto-link]").forEach((el) => {
    if (SITE_CONFIG.contactEmail) {
      el.setAttribute("href", `mailto:${SITE_CONFIG.contactEmail}`);
      el.classList.remove("hidden");
    } else {
      el.classList.add("hidden");
    }
  });

  const emailDisplay = document.getElementById("contact-email-display");
  if (emailDisplay && SITE_CONFIG.contactEmail) {
    emailDisplay.textContent = SITE_CONFIG.contactEmail;
  }

  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn && !SITE_CONFIG.contactEmail) {
    copyBtn.classList.add("hidden");
  }
}

/**
 * Mobile menu drawer toggle with accessible state attributes.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!toggleBtn || !mobileMenu) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.classList.toggle("hidden", !isOpen);
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

/**
 * Domain filter buttons for Featured Projects & Architecture Case Studies.
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll("[data-project-category]");
  const visibleCountEl = document.getElementById("projects-visible-count");

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-project-filter");

      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

      let count = 0;
      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-project-category") || "").split(" ");
        const matches = selected === "all" || categories.includes(selected);
        card.classList.toggle("hidden", !matches);
        if (matches) {
          count += 1;
          card.classList.add("is-visible");
        }
      });

      if (visibleCountEl) {
        visibleCountEl.textContent = `${count} of ${projectCards.length} case studies`;
      }
    });
  });
}

/**
 * Expand/collapse system architecture pipeline strip inside project cards.
 */
function initArchitectureToggles() {
  document.querySelectorAll("[data-arch-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-arch-toggle");
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;

      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isExpanded));
      panel.classList.toggle("hidden", isExpanded);

      const label = btn.querySelector("[data-arch-label]");
      const icon = btn.querySelector("[data-arch-icon]");
      if (label) {
        label.textContent = isExpanded ? "View Architecture Flow" : "Hide Architecture Flow";
      }
      if (icon) {
        icon.classList.toggle("rotate-180", !isExpanded);
      }
    });
  });
}

/**
 * Subtle intersection observer for section/card entrance animations.
 */
function initScrollReveal() {
  const revealNodes = document.querySelectorAll(".reveal-up");
  if (!revealNodes.length) return;

  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
  );

  revealNodes.forEach((el) => observer.observe(el));
}

/**
 * Highlights the active section link in the sticky navigation bar.
 */
function initActiveNavTracking() {
  const navLinks = document.querySelectorAll("[data-nav-section]");
  if (!navLinks.length || !("IntersectionObserver" in window)) return;

  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.getAttribute("data-nav-section")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("data-nav-section") === activeId;
          link.classList.toggle("text-white", isMatch);
          link.classList.toggle("text-slate-400", !isMatch);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
 * Copies contact email to clipboard with clean visual confirmation.
 */
function initContactCopy() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-email-status");
  if (!copyBtn || !SITE_CONFIG.contactEmail) return;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      if (copyStatus) {
        copyStatus.textContent = "Copied!";
        setTimeout(() => {
          copyStatus.textContent = "Copy Email";
        }, 2000);
      }
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.contactEmail}`;
    }
  });
}
