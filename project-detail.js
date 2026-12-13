/* ==========================================================================
   Rahul Jamba Portfolio — Light Neumorphic Case Study Detail Renderer
   ========================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data || !Array.isArray(data.projects)) return;

  function esc(str) {
    if (str === undefined || str === null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const root = document.getElementById("project-detail-root");
  const switcherGrid = document.getElementById("project-switcher-grid");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const project =
    data.projects.find((p) => p.id === requestedId) || data.projects[0];

  document.title = `${project.title} — Rahul Jamba Case Study`;

  // Match verified App Store showcase assets from iosApps OR directly from the project object
  const matchedIosApp =
    (data.iosApps || []).find((app) => app.caseStudyId === project.id) ||
    (project.appIcon && project.previewScreens
      ? {
          name: project.title,
          storeTitle: project.storeTitle || project.title,
          version: project.appVersion || "App Store",
          appStoreUrl: project.appStoreUrl,
          icon: project.appIcon,
          screenshots: project.previewScreens,
        }
      : null);
  const showAndroidPair = project.id === "savva-ai" && data.savvaAndroid;

  const flowHtml = (project.architectureFlow || [])
    .map(
      (node, idx) => `
      <div class="nm-surface-pure rounded-2xl p-4 flex-1 min-w-[150px] space-y-1">
        <div class="text-[11px] font-mono-code font-bold text-blue-700">Stage 0${idx + 1}</div>
        <div class="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">${esc(node)}</div>
      </div>
    `
    )
    .join("");

  const galleryHtml = matchedIosApp
    ? `
      <section class="nm-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <img
              src="${esc(matchedIosApp.icon)}"
              alt="${esc(matchedIosApp.name)} App Icon"
              class="w-14 h-14 app-icon-squircle object-cover"
            />
            <div>
              <div class="text-xs font-mono-code uppercase tracking-wider text-blue-700 font-bold">
                Verified App Store Screens
              </div>
              <h2 class="font-display font-bold text-xl text-slate-900">
                ${esc(matchedIosApp.storeTitle)} (${esc(matchedIosApp.version)})
              </h2>
            </div>
          </div>
          <a
            href="${esc(matchedIosApp.appStoreUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="nm-btn nm-btn-primary px-4 py-2 text-xs"
          >
            Open App Store Listing &rarr;
          </a>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          ${matchedIosApp.screenshots
            .map(
              (src, i) => `
              <div class="nm-surface-pure rounded-2xl p-2 overflow-hidden">
                <img
                  src="${esc(src)}"
                  alt="${esc(matchedIosApp.name)} screen ${i + 1}"
                  class="w-full h-auto rounded-xl object-cover"
                  loading="lazy"
                />
              </div>
            `
            )
            .join("")}
        </div>

        ${
          showAndroidPair
            ? `
            <div class="pt-4 border-t border-slate-200/70 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <img
                    src="${esc(data.savvaAndroid.icon)}"
                    alt="Savva Android Icon"
                    class="w-11 h-11 app-icon-squircle object-cover"
                  />
                  <div>
                    <div class="text-xs font-mono-code font-bold text-emerald-700">Google Play Companion</div>
                    <h3 class="font-display font-bold text-base text-slate-900">
                      ${esc(data.savvaAndroid.storeTitle)} (${esc(data.savvaAndroid.packageId)})
                    </h3>
                  </div>
                </div>
                <a
                  href="${esc(data.savvaAndroid.playStoreUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="nm-btn nm-btn-secondary px-4 py-2 text-xs text-emerald-700"
                >
                  Open Google Play &rarr;
                </a>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                ${data.savvaAndroid.screenshots
                  .map(
                    (src, i) => `
                    <div class="nm-surface-pure rounded-2xl p-1.5 overflow-hidden">
                      <img
                        src="${esc(src)}"
                        alt="Savva Android screen ${i + 1}"
                        class="w-full h-auto rounded-xl object-cover"
                        loading="lazy"
                      />
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
          `
            : ""
        }
      </section>
    `
    : "";

  root.innerHTML = `
    <article class="space-y-8">
      <!-- Hero Summary Card -->
      <header class="nm-card rounded-[2rem] p-6 sm:p-10 space-y-6">
        <div class="flex flex-wrap items-center gap-3">
          <span class="font-mono-code text-xs font-bold px-3 py-1 rounded-full nm-inset-light text-blue-700">
            Case Study #${esc(project.number)}
          </span>
          <span class="nm-pill px-3 py-1 rounded-full text-xs font-semibold text-indigo-700">
            ${esc(project.domain)}
          </span>
          <span class="text-xs font-mono-code text-slate-500">
            ${esc(project.duration)}
          </span>
        </div>

        <div class="space-y-3">
          <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
            ${esc(project.title)}
          </h1>
          <p class="text-sm sm:text-base font-semibold text-blue-700">
            ${esc(project.role)} &mdash; ${esc(project.company)}
          </p>
          <p class="text-slate-600 text-base sm:text-lg leading-relaxed max-w-4xl">
            ${esc(project.description || project.summary)}
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          ${(project.techStack || [])
            .map(
              (tech) =>
                `<span class="nm-pill px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800">${esc(tech)}</span>`
            )
            .join("")}
        </div>
      </header>

      <!-- System Flow -->
      ${
        flowHtml
          ? `
          <section class="nm-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div class="text-xs font-mono-code uppercase tracking-wider font-bold text-slate-700">
              End-to-End Architecture Flow
            </div>
            <div class="flex flex-wrap gap-3">
              ${flowHtml}
            </div>
          </section>
        `
          : ""
      }

      <!-- Key Engineering Contributions -->
      <section class="nm-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div class="text-xs font-mono-code uppercase tracking-wider font-bold text-slate-700">
          Engineering Contributions &amp; Impact
        </div>
        <ul class="grid md:grid-cols-2 gap-4">
          ${(project.contributions || [])
            .map(
              (item) => `
              <li class="nm-inset-light rounded-2xl p-4 flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                <span class="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                <span>${esc(item)}</span>
              </li>
            `
            )
            .join("")}
        </ul>
      </section>

      ${galleryHtml}
    </article>
  `;

  if (switcherGrid) {
    switcherGrid.innerHTML = data.projects
      .filter((p) => p.id !== project.id)
      .map(
        (other) => `
        <a
          href="./project.html?id=${esc(other.id)}"
          class="nm-card nm-card-interactive rounded-2xl p-5 flex flex-col justify-between gap-3"
        >
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs font-mono-code">
              <span class="text-blue-700 font-bold">#${esc(other.number)}</span>
              <span class="text-slate-500">${esc(other.duration)}</span>
            </div>
            <h3 class="font-display font-bold text-base text-slate-900">
              ${esc(other.title)}
            </h3>
            <p class="text-xs text-slate-600 line-clamp-2">${esc(other.summary)}</p>
          </div>
          <span class="text-xs font-semibold text-blue-700">Open Case Study &rarr;</span>
        </a>
      `
      )
      .join("");
  }
})();
