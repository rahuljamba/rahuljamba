/**
 * Portfolio Interactive Controller
 * Renders dynamic sections from window.PORTFOLIO_DATA and wires UI interactions.
 */

document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  initMobileMenu();
  renderYouTubeEmbeds(data);
  renderHealthcarePipeline(data.healthcarePipeline);
  renderFeaturedProjects(data.projects);
  renderAllProjects(data.projects);
  initProjectFilters(data.projects);
  renderExperienceTimeline(data.experience);
  renderArchitectureSection(data.architecturePillars);
  renderStrengths(data.strengths);
  initScrollReveal();
  initActiveNavTracking();
  initContactActions(data.profile);
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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

function renderYouTubeEmbeds(data) {
  const container = document.getElementById("youtube-video-grid");
  if (!container || !Array.isArray(data.youtubeVideos) || !data.youtubeVideos.length) {
    return;
  }

  container.innerHTML = data.youtubeVideos
    .slice(0, 3)
    .map(
      (video) => `
        <div class="overflow-hidden rounded-xl border border-white/10 bg-black">
          <div class="aspect-video w-full">
            <iframe
              class="h-full w-full"
              src="https://www.youtube.com/embed/${encodeURIComponent(video.id)}"
              title="${escapeHtml(video.topic || "YouTube Engineering Demo")}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      `
    )
    .join("");
}

function renderHealthcarePipeline(stages) {
  const nodesWrap = document.getElementById("healthcare-pipeline-nodes");
  const detailWrap = document.getElementById("healthcare-pipeline-detail");
  if (!nodesWrap || !detailWrap || !Array.isArray(stages) || !stages.length) return;

  let activeIndex = 0;

  const renderDetail = (stage) => {
    const protocolBadges = stage.protocols
      .map(
        (p) =>
          `<span class="rounded-lg border border-appleCyan/30 bg-appleCyan/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200">${escapeHtml(p)}</span>`
      )
      .join("");

    detailWrap.innerHTML = `
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span class="font-mono text-xs font-semibold text-appleCyan">STAGE ${escapeHtml(stage.step)} · ${escapeHtml(stage.subtitle)}</span>
          <h3 class="mt-1 text-lg font-bold text-white sm:text-xl">${escapeHtml(stage.title)}</h3>
        </div>
        <div class="flex flex-wrap gap-1.5">${protocolBadges}</div>
      </div>
      <p class="mt-3 text-sm leading-relaxed text-slate-300">${escapeHtml(stage.detail)}</p>
    `;
  };

  const renderNodes = () => {
    nodesWrap.innerHTML = stages
      .map((stage, idx) => {
        const selected = idx === activeIndex;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${selected}"
            data-pipeline-idx="${idx}"
            class="pipeline-node-btn flex flex-col items-start rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-left hover:border-white/25"
          >
            <div class="flex w-full items-center justify-between">
              <span class="font-mono text-[11px] font-semibold ${selected ? "text-appleCyan" : "text-slate-400"}">
                ${escapeHtml(stage.step)}
              </span>
              ${idx < stages.length - 1 ? '<span class="hidden text-xs text-slate-500 lg:inline">&rarr;</span>' : ""}
            </div>
            <span class="mt-1.5 text-xs font-bold text-white">${escapeHtml(stage.title)}</span>
            <span class="mt-0.5 text-[11px] text-slate-400">${escapeHtml(stage.subtitle)}</span>
          </button>
        `;
      })
      .join("");

    nodesWrap.querySelectorAll("[data-pipeline-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIndex = Number(btn.getAttribute("data-pipeline-idx")) || 0;
        renderNodes();
        renderDetail(stages[activeIndex]);
      });
    });
  };

  renderNodes();
  renderDetail(stages[activeIndex]);
}

function renderFeaturedProjects(projects) {
  const grid = document.getElementById("featured-projects-grid");
  if (!grid || !Array.isArray(projects)) return;

  const featured = projects.filter((p) => p.featured);
  grid.innerHTML = featured.map((project) => buildProjectCardHtml(project, true)).join("");
}

function renderAllProjects(projects) {
  const grid = document.getElementById("all-projects-grid");
  if (!grid || !Array.isArray(projects)) return;

  grid.innerHTML = projects.map((project) => buildProjectCardHtml(project, false)).join("");
}

function buildProjectCardHtml(project, isFeatured) {
  const stackLimit = isFeatured ? 7 : 5;
  const techHtml = project.techStack
    .slice(0, stackLimit)
    .map((t) => `<span class="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">${escapeHtml(t)}</span>`)
    .join("");

  const contributionsHtml = isFeatured
    ? `<ul class="mt-4 space-y-1.5 text-xs text-slate-300">
        ${project.contributions
          .slice(0, 3)
          .map(
            (c) => `<li class="flex items-start gap-2"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-appleBlue"></span><span>${escapeHtml(c)}</span></li>`
          )
          .join("")}
      </ul>`
    : "";

  return `
    <article
      data-project-category="${escapeHtml(project.filterCategory)}"
      class="glass-card reveal-up is-visible flex flex-col justify-between rounded-3xl p-6"
    >
      <div>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-xs font-semibold text-appleBlue">PROJECT ${escapeHtml(project.number)}</span>
          <span class="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
            ${escapeHtml(project.duration)}
          </span>
        </div>

        <h3 class="mt-3 text-lg font-bold tracking-tight text-white sm:text-xl">
          <a href="./project.html?id=${encodeURIComponent(project.id)}" class="hover:text-sky-200 transition-colors">
            ${escapeHtml(project.title)}
          </a>
        </h3>

        <div class="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span class="font-medium text-slate-200">${escapeHtml(project.company)}</span>
          <span>·</span>
          <span>${escapeHtml(project.domain)}</span>
        </div>

        <p class="mt-3 text-sm leading-relaxed text-slate-300">
          ${escapeHtml(project.summary)}
        </p>

        ${contributionsHtml}
      </div>

      <div class="mt-5 border-t border-white/10 pt-4">
        <div class="flex flex-wrap gap-1.5">${techHtml}</div>

        <div class="mt-4 flex items-center justify-between">
          <span class="text-[11px] font-medium text-emerald-300">${escapeHtml(project.highlightLabel)}</span>
          <a
            href="./project.html?id=${encodeURIComponent(project.id)}"
            class="inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-appleCyan"
          >
            View Case Study &rarr;
          </a>
        </div>
      </div>
    </article>
  `;
}

function initProjectFilters(projects) {
  const buttons = document.querySelectorAll("[data-project-filter]");
  const grid = document.getElementById("all-projects-grid");
  const countEl = document.getElementById("projects-visible-count");
  if (!buttons.length || !grid) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-project-filter");
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

      const cards = grid.querySelectorAll("[data-project-category]");
      let visibleCount = 0;

      cards.forEach((card) => {
        const match = selected === "all" || card.getAttribute("data-project-category") === selected;
        card.classList.toggle("hidden", !match);
        if (match) visibleCount += 1;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visibleCount} of ${projects.length} projects · Click any card for its dedicated technical page`;
      }
    });
  });
}

function renderExperienceTimeline(experience) {
  const container = document.getElementById("experience-timeline");
  if (!container || !Array.isArray(experience)) return;

  container.innerHTML = experience
    .map(
      (item, idx) => `
        <article class="glass-card reveal-up relative rounded-2xl p-5 sm:p-6">
          <span
            class="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
              idx === 0 ? "border-emerald-400 bg-emerald-500/30" : "border-appleBlue bg-obsidian"
            } sm:-left-[39px]"
            aria-hidden="true"
          ></span>

          <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 class="text-base font-bold text-white sm:text-lg">${escapeHtml(item.company)}</h3>
              <p class="text-sm font-medium text-sky-300">${escapeHtml(item.role)}</p>
            </div>
            <span class="self-start rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300 sm:self-center">
              ${escapeHtml(item.period)}
            </span>
          </div>

          <p class="mt-3 text-sm leading-relaxed text-slate-300">${escapeHtml(item.summary)}</p>

          <div class="mt-3">
            <a
              href="./project.html?id=${encodeURIComponent(item.projectSlug)}"
              class="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-appleCyan transition-colors hover:text-white"
            >
              Project: ${escapeHtml(item.projectTitle)} &rarr;
            </a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderArchitectureSection(pillars) {
  const tabsWrap = document.getElementById("arch-pillar-tabs");
  const panelWrap = document.getElementById("arch-pillar-panel");
  if (!tabsWrap || !panelWrap || !Array.isArray(pillars) || !pillars.length) return;

  let activeIdx = 0;

  const renderPanel = (pillar) => {
    const stackChips = pillar.stack
      .map((s) => `<span class="tech-pill rounded-lg px-2.5 py-1 font-mono text-[11px] text-slate-200">${escapeHtml(s)}</span>`)
      .join("");

    const blueprintNodes = pillar.blueprint
      .map(
        (node, i) => `
          <div class="flex items-center gap-2.5">
            <div class="flex-1 rounded-xl border border-appleBlue/30 bg-appleBlue/10 px-3.5 py-2.5 font-mono text-xs font-medium text-white">
              ${escapeHtml(node)}
            </div>
            ${i < pillar.blueprint.length - 1 ? '<span class="hidden text-slate-500 sm:inline">&rarr;</span>' : ""}
          </div>
        `
      )
      .join("");

    panelWrap.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-appleCyan">${escapeHtml(pillar.tag)}</span>
          <h3 class="mt-1 text-xl font-bold text-white">${escapeHtml(pillar.label)}</h3>
        </div>
      </div>

      <p class="mt-4 text-sm leading-relaxed text-slate-300">${escapeHtml(pillar.summary)}</p>

      <div class="mt-5">
        <span class="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">System Flow Blueprint</span>
        <div class="grid gap-2 sm:grid-cols-2">${blueprintNodes}</div>
      </div>

      <div class="mt-5">
        <span class="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">Key Technologies &amp; Practices</span>
        <div class="flex flex-wrap gap-1.5">${stackChips}</div>
      </div>
    `;
  };

  const renderTabs = () => {
    tabsWrap.innerHTML = pillars
      .map((pillar, idx) => {
        const selected = idx === activeIdx;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${selected}"
            data-arch-idx="${idx}"
            class="arch-tab-btn flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left hover:border-white/25"
          >
            <div>
              <span class="block text-sm font-semibold text-white">${escapeHtml(pillar.label)}</span>
              <span class="block font-mono text-[11px] text-slate-400">${escapeHtml(pillar.tag)}</span>
            </div>
            <span class="text-xs text-slate-400">&rarr;</span>
          </button>
        `;
      })
      .join("");

    tabsWrap.querySelectorAll("[data-arch-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIdx = Number(btn.getAttribute("data-arch-idx")) || 0;
        renderTabs();
        renderPanel(pillars[activeIdx]);
      });
    });
  };

  renderTabs();
  renderPanel(pillars[activeIdx]);
}

function renderStrengths(strengths) {
  const grid = document.getElementById("strengths-grid");
  if (!grid || !Array.isArray(strengths)) return;

  grid.innerHTML = strengths
    .map(
      (item, idx) => `
        <div class="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
          <span class="font-mono text-[11px] font-semibold text-appleBlue">${String(idx + 1).padStart(2, "0")}</span>
          <p class="mt-1 text-xs font-medium leading-snug text-slate-200">${escapeHtml(item)}</p>
        </div>
      `
    )
    .join("");
}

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
    { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
  );

  revealNodes.forEach((el) => observer.observe(el));
}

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

function initContactActions(profile) {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-email-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        if (copyStatus) {
          copyStatus.textContent = "Copied!";
          setTimeout(() => {
            copyStatus.textContent = "Copy";
          }, 2000);
        }
      } catch {
        window.location.href = `mailto:${profile.email}`;
      }
    });
  }

  const form = document.getElementById("contact-form");
  const whatsappBtn = document.getElementById("send-whatsapp-btn");
  const statusEl = document.getElementById("contact-form-status");

  const getFormPayload = () => {
    const name = (document.getElementById("contact-name")?.value || "").trim();
    const topic = (document.getElementById("contact-topic")?.value || "").trim();
    const message = (document.getElementById("contact-message")?.value || "").trim();
    return { name, topic, message };
  };

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, topic, message } = getFormPayload();
      const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
      const body = encodeURIComponent(`Hi Rahul,\n\nName: ${name}\nFocus: ${topic}\n\n${message}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      if (statusEl) {
        statusEl.textContent = "Opening email composer...";
      }
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const { name, topic, message } = getFormPayload();
      const text = encodeURIComponent(
        `Hi Rahul, I'm ${name || "reaching out from your portfolio"} regarding ${topic}.\n\n${message || "Would like to discuss a technical collaboration."}`
      );
      window.open(`${profile.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
      if (statusEl) {
        statusEl.textContent = "Opening WhatsApp...";
      }
    });
  }
}
