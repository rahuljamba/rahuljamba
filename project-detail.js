/**
 * Dedicated Project Case Study Page Renderer (project.html?id=<slug>)
 */
document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO_DATA;
  if (!data || !Array.isArray(data.projects)) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const projects = data.projects;

  const currentIndex = requestedId
    ? projects.findIndex((p) => p.id === requestedId)
    : 0;
  const project = currentIndex >= 0 ? projects[currentIndex] : projects[0];
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  document.title = `${project.title} — Rahul Jamba`;

  const root = document.getElementById("project-detail-root");
  if (root) {
    root.innerHTML = renderProjectDetail(project, prevProject, nextProject);
  }

  const switcher = document.getElementById("project-switcher-grid");
  if (switcher) {
    switcher.innerHTML = projects
      .map((item) => {
        const isCurrent = item.id === project.id;
        return `
          <a
            href="./project.html?id=${encodeURIComponent(item.id)}"
            class="rounded-2xl border px-4 py-3 transition-all ${
              isCurrent
                ? "border-appleBlue/60 bg-appleBlue/15 text-white"
                : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
            }"
          >
            <div class="flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>PROJECT ${escapeHtml(item.number)}</span>
              <span>${escapeHtml(item.duration)}</span>
            </div>
            <div class="mt-1 text-sm font-semibold">${escapeHtml(item.title)}</div>
            <div class="mt-0.5 text-xs text-slate-400">${escapeHtml(item.company)}</div>
          </a>
        `;
      })
      .join("");
  }
});

function renderProjectDetail(project, prevProject, nextProject) {
  const stackBadges = project.techStack
    .map(
      (tech) =>
        `<span class="tech-pill rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium text-slate-100">${escapeHtml(tech)}</span>`
    )
    .join("");

  const contributionsList = project.contributions
    .map(
      (item) => `
        <li class="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-slate-200">
          <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-appleBlue"></span>
          <span>${escapeHtml(item)}</span>
        </li>
      `
    )
    .join("");

  const flowSteps = project.architectureFlow
    .map(
      (node, idx) => `
        <div class="flex items-start gap-3.5">
          <div class="flex flex-col items-center">
            <span class="flex h-7 w-7 items-center justify-center rounded-lg border border-appleCyan/40 bg-appleCyan/15 font-mono text-xs font-bold text-appleCyan">
              0${idx + 1}
            </span>
            ${
              idx < project.architectureFlow.length - 1
                ? '<span class="my-1 h-6 w-px bg-white/15"></span>'
                : ""
            }
          </div>
          <div class="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-200 sm:text-sm">
            ${escapeHtml(node)}
          </div>
        </div>
      `
    )
    .join("");

  return `
    <article class="space-y-8">
      <!-- Breadcrumb & Metadata Header -->
      <div class="glass-card rounded-3xl p-6 sm:p-10">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="rounded-full border border-appleBlue/35 bg-appleBlue/15 px-3 py-1 font-mono text-xs font-semibold text-sky-200">
            PROJECT ${escapeHtml(project.number)}
          </span>
          <span class="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
            ${escapeHtml(project.domain)}
          </span>
          <span class="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
            ${escapeHtml(project.highlightLabel)}
          </span>
        </div>

        <h1 class="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          ${escapeHtml(project.title)}
        </h1>

        <p class="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          ${escapeHtml(project.description)}
        </p>

        <div class="mt-7 grid gap-3 sm:grid-cols-3">
          <div class="rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
            <span class="block font-mono text-[11px] uppercase tracking-wider text-slate-400">Company / Client</span>
            <span class="mt-1 block text-sm font-semibold text-white">${escapeHtml(project.company)}</span>
          </div>
          <div class="rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
            <span class="block font-mono text-[11px] uppercase tracking-wider text-slate-400">Role</span>
            <span class="mt-1 block text-sm font-semibold text-white">${escapeHtml(project.role)}</span>
          </div>
          <div class="rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
            <span class="block font-mono text-[11px] uppercase tracking-wider text-slate-400">Duration</span>
            <span class="mt-1 block text-sm font-semibold text-white">${escapeHtml(project.duration)}</span>
          </div>
        </div>
      </div>

      <!-- Contributions + Architecture Blueprint -->
      <div class="grid gap-6 lg:grid-cols-12">
        <section class="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <h2 class="text-xl font-bold text-white">Engineering Contributions</h2>
          <p class="mt-1 text-xs text-slate-400">Direct hands-on implementation and architectural deliverables</p>
          <ul class="mt-5 space-y-2.5">
            ${contributionsList}
          </ul>
        </section>

        <section class="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <h2 class="text-xl font-bold text-white">System Flow Diagram</h2>
          <p class="mt-1 text-xs text-slate-400">End-to-end technical pipeline for this project</p>
          <div class="mt-5 space-y-1">
            ${flowSteps}
          </div>
        </section>
      </div>

      <!-- Technology Stack -->
      <section class="glass-card rounded-3xl p-6 sm:p-8">
        <h2 class="text-xl font-bold text-white">Technology Stack Used</h2>
        <div class="mt-4 flex flex-wrap gap-2.5">
          ${stackBadges}
        </div>
      </section>

      <!-- Previous / Next Navigation -->
      <nav class="flex flex-col justify-between gap-3 sm:flex-row" aria-label="Adjacent projects">
        ${
          prevProject
            ? `<a href="./project.html?id=${encodeURIComponent(prevProject.id)}" class="glass-card flex-1 rounded-2xl px-5 py-4 transition-colors hover:border-appleBlue/50">
                <span class="block font-mono text-[11px] text-slate-400">&larr; Previous Project</span>
                <span class="mt-1 block text-sm font-semibold text-white">${escapeHtml(prevProject.title)}</span>
              </a>`
            : '<div class="flex-1"></div>'
        }
        ${
          nextProject
            ? `<a href="./project.html?id=${encodeURIComponent(nextProject.id)}" class="glass-card flex-1 rounded-2xl px-5 py-4 text-right transition-colors hover:border-appleBlue/50">
                <span class="block font-mono text-[11px] text-slate-400">Next Project &rarr;</span>
                <span class="mt-1 block text-sm font-semibold text-white">${escapeHtml(nextProject.title)}</span>
              </a>`
            : '<div class="flex-1"></div>'
        }
      </nav>
    </article>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
