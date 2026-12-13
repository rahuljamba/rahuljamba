/* ==========================================================================
   Rahul Jamba Portfolio — Interactive Light Neumorphic Controller
   ========================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function esc(str) {
    if (str === undefined || str === null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Modal Preview Controller (Screenshot Lightbox & YouTube Player)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("media-modal");
  const modalTitle = document.getElementById("media-modal-title");
  const modalBody = document.getElementById("media-modal-body");
  const modalClose = document.getElementById("media-modal-close");

  function openImageModal(src, title) {
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.textContent = title || "Application Screenshot";
    modalBody.innerHTML = `
      <div class="w-full flex flex-col items-center gap-3">
        <img src="${esc(src)}" alt="${esc(title)}" class="max-h-[72vh] w-auto rounded-2xl shadow-lg border border-white" />
      </div>
    `;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function openVideoModal(videoId, title, watchUrl) {
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.textContent = title || "YouTube Video Preview";
    modalBody.innerHTML = `
      <div class="w-full space-y-4">
        <div class="w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-lg">
          <iframe
            class="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/${esc(videoId)}?autoplay=1&rel=0"
            title="${esc(title)}"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <span>Playback powered by official YouTube channel <strong>Code Psychiatrist</strong>.</span>
          <a href="${esc(watchUrl)}" target="_blank" rel="noopener noreferrer" class="nm-btn nm-btn-primary px-4 py-2 text-xs">
            Watch Directly on YouTube &rarr;
          </a>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    if (modalBody) modalBody.innerHTML = "";
    document.body.style.overflow = "";
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     Section 3: My iOS Applications Showcase (Savva, Suvich, Wini, Zump)
     ------------------------------------------------------------------------ */
  function renderIosAppsShowcase() {
    const container = document.getElementById("ios-apps-showcase");
    if (!container || !Array.isArray(data.iosApps)) return;

    container.innerHTML = data.iosApps
      .map((app) => {
        const firstScreen = app.screenshots[0] || "";
        const isLandscape = app.orientation === "landscape";
        const isFeatured = Boolean(app.featured);

        const deviceFrameHtml = isLandscape
          ? `
            <div class="space-y-4">
              <div class="iphone-landscape-frame cursor-zoom-in" data-zoom-target="ios-main-${esc(app.id)}" data-zoom-title="${esc(app.name)} — Official Screenshot">
                <div class="iphone-landscape-screen">
                  <img
                    id="ios-main-${esc(app.id)}"
                    src="${esc(firstScreen)}"
                    alt="${esc(app.name)} iOS screenshot"
                    class="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <p class="text-[11px] font-mono-code text-slate-500 text-center">
                Tap thumbnails to switch screen &middot; Tap device to enlarge
              </p>
            </div>
          `
          : `
            <div class="space-y-4">
              <div class="iphone-frame cursor-zoom-in" data-zoom-target="ios-main-${esc(app.id)}" data-zoom-title="${esc(app.name)} — iOS Screenshot">
                <div class="iphone-bezel">
                  <div class="iphone-screen">
                    <div class="iphone-island"></div>
                    <img
                      id="ios-main-${esc(app.id)}"
                      src="${esc(firstScreen)}"
                      alt="${esc(app.name)} iOS screenshot"
                      class="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <p class="text-[11px] font-mono-code text-slate-500 text-center">
                Tap thumbnails to preview screens &middot; Tap device to zoom
              </p>
            </div>
          `;

        const thumbsHtml = app.screenshots
          .map(
            (src, idx) => `
              <button
                type="button"
                class="screen-thumb ${idx === 0 ? "active" : ""} ${isLandscape ? "w-20 aspect-video" : "w-14 aspect-[9/19]"}"
                data-switch-target="ios-main-${esc(app.id)}"
                data-switch-src="${esc(src)}"
                aria-label="Show ${esc(app.name)} screenshot ${idx + 1}"
              >
                <img src="${esc(src)}" alt="${esc(app.name)} screen ${idx + 1}" class="w-full h-full object-cover" loading="lazy" />
              </button>
            `
          )
          .join("");

        return `
          <article class="nm-card ${isFeatured ? "ring-2 ring-blue-500/20" : ""} rounded-[2rem] p-6 sm:p-8 lg:p-10 reveal-up">
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <!-- Details Column -->
              <div class="lg:col-span-7 space-y-5 ${isFeatured ? "" : "lg:order-1"}">
                <div class="flex flex-wrap items-center gap-4">
                  <img
                    src="${esc(app.icon)}"
                    alt="${esc(app.name)} App Icon"
                    class="w-16 h-16 sm:w-20 sm:h-20 app-icon-squircle object-cover shrink-0"
                  />
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="font-mono-code text-xs font-bold px-2.5 py-0.5 rounded-full nm-inset-light text-blue-700">
                        iOS App ${esc(app.order)}
                      </span>
                      ${
                        isFeatured
                          ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-sm">Lead Flagship Application</span>`
                          : ""
                      }
                      <span class="text-xs font-semibold text-indigo-700">${esc(app.category)}</span>
                    </div>
                    <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                      ${esc(app.name)}
                    </h3>
                    <p class="text-xs text-slate-500 font-medium">
                      App Store: ${esc(app.storeTitle)} &middot; ${esc(app.publisher)} &middot; ${esc(app.version)}
                    </p>
                  </div>
                </div>

                <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                  ${esc(app.description)}
                </p>

                <!-- Engineering Contributions -->
                <div class="nm-inset-light rounded-2xl p-4 sm:p-5 space-y-2.5">
                  <div class="text-xs font-mono-code uppercase tracking-wider font-bold text-slate-700">
                    My Engineering Contributions
                  </div>
                  <ul class="space-y-2 text-xs sm:text-sm text-slate-700">
                    ${app.contributions
                      .map(
                        (item) => `
                        <li class="flex items-start gap-2.5">
                          <span class="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                          <span>${esc(item)}</span>
                        </li>
                      `
                      )
                      .join("")}
                  </ul>
                </div>

                <!-- Tech Stack Pills -->
                <div class="flex flex-wrap gap-2">
                  ${app.techStack
                    .map(
                      (tech) =>
                        `<span class="nm-pill px-3 py-1 rounded-full text-xs font-semibold text-slate-700">${esc(tech)}</span>`
                    )
                    .join("")}
                </div>

                <!-- Screen Switcher Strip -->
                <div class="space-y-2">
                  <div class="text-[11px] font-mono-code uppercase tracking-wider text-slate-500">
                    Verified App Store Screenshots (${app.screenshots.length})
                  </div>
                  <div class="flex flex-wrap gap-2.5">
                    ${thumbsHtml}
                  </div>
                </div>

                <!-- Actions -->
                <div class="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="${esc(app.appStoreUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="nm-btn nm-btn-primary px-5 py-2.5 text-xs sm:text-sm"
                  >
                    View on App Store
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M14 3h7v7m0-7L10 14M5 10v9a2 2 0 002 2h9" />
                    </svg>
                  </a>
                  ${
                    app.caseStudyId
                      ? `
                        <a
                          href="./project.html?id=${esc(app.caseStudyId)}"
                          class="nm-btn nm-btn-secondary px-5 py-2.5 text-xs sm:text-sm"
                        >
                          Read Architecture Case Study &rarr;
                        </a>
                      `
                      : ""
                  }
                </div>
              </div>

              <!-- Device Preview Column -->
              <div class="lg:col-span-5 ${isFeatured ? "" : "lg:order-2"}">
                ${deviceFrameHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 4: Savva.ai – Android Application Showcase
     ------------------------------------------------------------------------ */
  function renderSavvaAndroidShowcase() {
    const container = document.getElementById("savva-android-showcase");
    const android = data.savvaAndroid;
    if (!container || !android) return;

    const firstScreen = android.screenshots[0] || "";
    const iosFlow = android.platformComparison.ios;
    const androidFlow = android.platformComparison.android;

    const renderFlowSteps = (steps, accentClass) =>
      steps
        .map(
          (step, i) => `
          <div class="flex items-center gap-2">
            <span class="nm-surface-pure px-3 py-1.5 rounded-xl text-xs font-mono-code font-semibold ${accentClass}">
              ${esc(step)}
            </span>
            ${
              i < steps.length - 1
                ? `<span class="text-slate-400 font-bold text-sm">&rarr;</span>`
                : ""
            }
          </div>
        `
        )
        .join("");

    container.innerHTML = `
      <div class="nm-card rounded-[2rem] p-6 sm:p-8 lg:p-10 space-y-8 reveal-up">
        <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <!-- Left: Android Device Mockup + Verified Play Store Screens -->
          <div class="lg:col-span-5 space-y-4">
            <div class="android-frame cursor-zoom-in" data-zoom-target="android-main-screen" data-zoom-title="Savva.ai Android — Google Play Screenshot">
              <div class="android-screen">
                <div class="android-camera-dot"></div>
                <img
                  id="android-main-screen"
                  src="${esc(firstScreen)}"
                  alt="Savva.ai Android screenshot"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <p class="text-[11px] font-mono-code text-slate-500 text-center">
              Native Kotlin + Jetpack Compose &middot; Tap device to zoom
            </p>
            <div class="flex flex-wrap justify-center gap-2">
              ${android.screenshots
                .map(
                  (src, idx) => `
                  <button
                    type="button"
                    class="screen-thumb ${idx === 0 ? "active" : ""} w-12 aspect-[9/19]"
                    data-switch-target="android-main-screen"
                    data-switch-src="${esc(src)}"
                    aria-label="Show Savva Android screenshot ${idx + 1}"
                  >
                    <img src="${esc(src)}" alt="Savva Android screen ${idx + 1}" class="w-full h-full object-cover" loading="lazy" />
                  </button>
                `
                )
                .join("")}
            </div>
          </div>

          <!-- Right: Architecture, Stack & Contributions -->
          <div class="lg:col-span-7 space-y-6">
            <div class="flex flex-wrap items-center gap-4">
              <img
                src="${esc(android.icon)}"
                alt="Savva Android App Icon"
                class="w-16 h-16 sm:w-20 sm:h-20 app-icon-squircle object-cover"
              />
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-600 text-white">
                    Native Android Implementation
                  </span>
                  <span class="font-mono-code text-xs text-slate-500">${esc(android.packageId)}</span>
                </div>
                <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  ${esc(android.storeTitle)}
                </h3>
                <p class="text-xs text-slate-500 font-medium">
                  Jetpack Compose &middot; JNI &middot; C++ llama.cpp &middot; Room &middot; Play Asset Delivery
                </p>
              </div>
            </div>

            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              ${esc(android.description)}
            </p>

            <!-- Android Tech Stack Grid -->
            <div class="space-y-2.5">
              <div class="text-xs font-mono-code uppercase tracking-wider font-bold text-slate-700">
                Android Technology Stack
              </div>
              <div class="flex flex-wrap gap-2">
                ${android.techStack
                  .map(
                    (tech) =>
                      `<span class="nm-pill px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800">${esc(tech)}</span>`
                  )
                  .join("")}
              </div>
            </div>

            <!-- Engineering Contributions -->
            <div class="nm-inset-light rounded-2xl p-5 space-y-2.5">
              <div class="text-xs font-mono-code uppercase tracking-wider font-bold text-slate-700">
                Android Engineering Contributions
              </div>
              <ul class="space-y-2 text-xs sm:text-sm text-slate-700">
                ${android.contributions
                  .map(
                    (item) => `
                    <li class="flex items-start gap-2.5">
                      <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                      <span>${esc(item)}</span>
                    </li>
                  `
                  )
                  .join("")}
              </ul>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <a
                href="${esc(android.playStoreUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="nm-btn nm-btn-primary px-5 py-2.5 text-xs sm:text-sm"
              >
                View on Google Play
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 3h7v7m0-7L10 14M5 10v9a2 2 0 002 2h9" />
                </svg>
              </a>
              <a href="./project.html?id=savva-ai" class="nm-btn nm-btn-secondary px-5 py-2.5 text-xs sm:text-sm">
                Savva AI System Breakdown &rarr;
              </a>
            </div>
          </div>
        </div>

        <!-- Visual Comparison: iOS vs Android Native AI Architecture -->
        <div class="nm-inset rounded-2xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-display font-bold text-base sm:text-lg text-slate-900">
              Cross-Platform Native AI Architecture Comparison
            </h4>
            <span class="text-xs font-mono-code text-blue-700">
              Shared C++ llama.cpp Core &middot; 100% Native UI &amp; Storage
            </span>
          </div>

          <div class="grid md:grid-cols-2 gap-4">
            <div class="nm-surface-pure rounded-2xl p-4 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-blue-700">iOS Implementation</span>
                <span class="text-[11px] font-mono-code text-slate-500">Apple Silicon / Metal</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                ${renderFlowSteps(iosFlow, "text-blue-700")}
              </div>
            </div>

            <div class="nm-surface-pure rounded-2xl p-4 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Android Implementation</span>
                <span class="text-[11px] font-mono-code text-slate-500">NDK / Play Asset Delivery</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                ${renderFlowSteps(androidFlow, "text-emerald-700")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Section 6: Top-Viewed YouTube Videos
     ------------------------------------------------------------------------ */
  function renderYouTubeVideos() {
    const grid = document.getElementById("youtube-video-grid");
    if (!grid) return;

    const videos = Array.isArray(data.youtubeVideos) ? data.youtubeVideos : [];
    if (videos.length === 0) {
      grid.innerHTML = `
        <div class="nm-card rounded-3xl p-8 md:col-span-2 text-center space-y-3">
          <p class="text-slate-700 font-medium">Public video feed unavailable offline. Visit Code Psychiatrist directly on YouTube.</p>
          <a href="${esc(data.profile.youtubeUrl)}" target="_blank" rel="noopener noreferrer" class="nm-btn nm-btn-primary px-5 py-2.5 text-sm">
            Open @codepsychiatrist1128 &rarr;
          </a>
        </div>
      `;
      return;
    }

    grid.innerHTML = videos
      .map(
        (v, idx) => `
        <article class="nm-card nm-card-interactive yt-video-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 reveal-up">
          <div class="space-y-4">
            <div class="yt-thumb-shell aspect-video cursor-pointer" data-video-id="${esc(v.id)}" data-video-title="${esc(v.title)}" data-video-url="${esc(v.url)}">
              <img
                src="${esc(v.thumbnail)}"
                alt="${esc(v.title)}"
                class="w-full h-full object-cover"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent flex items-center justify-center">
                <span class="yt-play-btn" aria-hidden="true">
                  <svg class="w-6 h-6 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>
              <div class="absolute top-3 left-3 flex items-center gap-2">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-slate-900 shadow-sm">
                  #${idx + 1} Top Viewed
                </span>
                <span class="px-2.5 py-1 rounded-full text-[11px] font-mono-code font-semibold bg-blue-600 text-white shadow-sm">
                  ${esc(v.views)}
                </span>
              </div>
              <span class="absolute bottom-3 right-3 px-2 py-0.5 rounded-md text-[11px] font-mono-code font-semibold bg-slate-900/85 text-white">
                ${esc(v.duration)}
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="font-display font-bold text-lg text-slate-900 leading-snug">
                ${esc(v.title)}
              </h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ${esc(v.description)}
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70">
            <button
              type="button"
              data-video-id="${esc(v.id)}"
              data-video-title="${esc(v.title)}"
              data-video-url="${esc(v.url)}"
              class="nm-btn nm-btn-secondary px-4 py-2 text-xs"
            >
              Play Preview
            </button>
            <a
              href="${esc(v.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="text-xs font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1"
            >
              Watch on YouTube &rarr;
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 6B: Pinterest Visual Showcase (Immediately After YouTube)
     ------------------------------------------------------------------------ */
  function renderPinterestShowcase() {
    const grid = document.getElementById("pinterest-cards-grid");
    if (!grid) return;

    const cards = Array.isArray(data.pinterestCards) ? data.pinterestCards : [];
    grid.innerHTML = cards
      .map(
        (card) => `
        <a
          href="${esc(card.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="pin-card group flex flex-col justify-between reveal-up"
        >
          <div class="relative aspect-[4/3] overflow-hidden bg-slate-100">
            <img
              src="${esc(card.image)}"
              alt="${esc(card.label)} — Rahul Jamba Pinterest inspiration"
              class="w-full h-full object-cover"
              loading="lazy"
            />
            <span class="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#E60023] text-white flex items-center justify-center shadow-md" aria-hidden="true">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 01.069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
            </span>
          </div>
          <div class="p-4 space-y-1">
            <h3 class="font-display font-bold text-sm text-slate-900 group-hover:text-[#E60023] transition-colors">
              ${esc(card.label)}
            </h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              ${esc(card.caption)}
            </p>
          </div>
        </a>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Interactive Delegation for App Screen Switcher, Zoom, and Video Modal
     ------------------------------------------------------------------------ */
  function bindMediaInteractions() {
    document.addEventListener("click", (e) => {
      const switchBtn = e.target.closest("[data-switch-target]");
      if (switchBtn) {
        const targetId = switchBtn.getAttribute("data-switch-target");
        const nextSrc = switchBtn.getAttribute("data-switch-src");
        const targetImg = document.getElementById(targetId);
        if (targetImg && nextSrc) {
          targetImg.src = nextSrc;
          const parentGroup = switchBtn.parentElement;
          if (parentGroup) {
            parentGroup.querySelectorAll(".screen-thumb").forEach((el) => el.classList.remove("active"));
          }
          switchBtn.classList.add("active");
        }
        return;
      }

      const zoomDirect = e.target.closest("[data-zoom-src]");
      if (zoomDirect) {
        const src = zoomDirect.getAttribute("data-zoom-src");
        const title = zoomDirect.getAttribute("data-zoom-title");
        if (src) openImageModal(src, title);
        return;
      }

      const zoomContainer = e.target.closest("[data-zoom-target]");
      if (zoomContainer) {
        const targetId = zoomContainer.getAttribute("data-zoom-target");
        const title = zoomContainer.getAttribute("data-zoom-title");
        const img = document.getElementById(targetId);
        if (img && img.src) {
          openImageModal(img.src, title);
        }
        return;
      }

      const videoTrigger = e.target.closest("[data-video-id]");
      if (videoTrigger) {
        const videoId = videoTrigger.getAttribute("data-video-id");
        const title = videoTrigger.getAttribute("data-video-title");
        const url = videoTrigger.getAttribute("data-video-url");
        if (videoId) {
          openVideoModal(videoId, title, url);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Section 8: Interactive Healthcare + IoT Pipeline
     ------------------------------------------------------------------------ */
  function initHealthcarePipeline() {
    const nodesContainer = document.getElementById("healthcare-pipeline-nodes");
    const detailContainer = document.getElementById("healthcare-pipeline-detail");
    const stages = data.healthcarePipeline || [];
    if (!nodesContainer || !detailContainer || !stages.length) return;

    function selectStage(index) {
      const stage = stages[index] || stages[0];
      nodesContainer.querySelectorAll("button").forEach((btn, idx) => {
        const active = idx === index;
        btn.classList.toggle("nm-chip-active", active);
      });

      detailContainer.innerHTML = `
        <div class="grid lg:grid-cols-12 gap-6 items-center">
          <div class="lg:col-span-7 space-y-2">
            <div class="text-xs font-mono-code uppercase tracking-wider text-blue-700 font-bold">
              Stage ${esc(stage.step)} &middot; ${esc(stage.subtitle)}
            </div>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-slate-900">
              ${esc(stage.title)}
            </h3>
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
              ${esc(stage.detail)}
            </p>
          </div>
          <div class="lg:col-span-5 flex flex-wrap gap-2">
            ${stage.protocols
              .map(
                (p) =>
                  `<span class="nm-pill px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700">${esc(p)}</span>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    nodesContainer.innerHTML = stages
      .map(
        (stage, idx) => `
        <button
          type="button"
          class="nm-pill rounded-2xl p-3.5 text-left transition-all ${idx === 0 ? "nm-chip-active" : ""}"
          data-stage-index="${idx}"
        >
          <div class="text-[11px] font-mono-code opacity-80">Step ${esc(stage.step)}</div>
          <div class="font-display font-bold text-xs sm:text-sm leading-tight mt-0.5">${esc(stage.title)}</div>
        </button>
      `
      )
      .join("");

    nodesContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-stage-index]");
      if (!btn) return;
      selectStage(Number(btn.getAttribute("data-stage-index")));
    });

    selectStage(0);
  }

  /* ------------------------------------------------------------------------
     Section 9: Complete Project Portfolio (9 Systems + Filtering)
     ------------------------------------------------------------------------ */
  function initProjectsPortfolio() {
    const grid = document.getElementById("all-projects-grid");
    const countEl = document.getElementById("projects-visible-count");
    const filterButtons = document.querySelectorAll("[data-project-filter]");
    const projects = data.projects || [];
    if (!grid) return;

    function matchesFilter(project, filter) {
      if (filter === "all") return true;
      if (filter === "healthcare") {
        return (
          project.filterCategory === "ai" ||
          (project.domain && project.domain.toLowerCase().includes("health")) ||
          project.id === "omron-health-iot" ||
          project.id === "savva-ai"
        );
      }
      return project.filterCategory === filter;
    }

    function renderGrid(filter) {
      const list = projects.filter((p) => matchesFilter(p, filter));
      if (countEl) {
        countEl.textContent = `${list.length} of ${projects.length} systems`;
      }

      grid.innerHTML = list
        .map((project) => {
          const screens = Array.isArray(project.previewScreens) ? project.previewScreens.slice(0, 3) : [];
          const isLandscape = project.orientation === "landscape";

          const previewsHtml = screens.length
            ? `
              <div class="nm-inset-light rounded-2xl p-3 space-y-2">
                <div class="flex items-center justify-between text-[11px] font-mono-code text-slate-500">
                  <span>iOS App Previews</span>
                  <span>Tap to enlarge</span>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  ${screens
                    .map(
                      (src, idx) => `
                      <button
                        type="button"
                        class="mini-shot-card cursor-zoom-in text-left"
                        data-zoom-src="${esc(src)}"
                        data-zoom-title="${esc(project.title)} — Screen ${idx + 1}"
                        aria-label="Preview ${esc(project.title)} screen ${idx + 1}"
                      >
                        <div class="mini-shot-screen ${isLandscape ? "aspect-video" : "aspect-[9/19]"}">
                          <img
                            src="${esc(src)}"
                            alt="${esc(project.title)} iOS application screenshot ${idx + 1}"
                            class="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </button>
                    `
                    )
                    .join("")}
                </div>
              </div>
            `
            : "";

          const headerHtml = project.appIcon
            ? `
              <div class="flex items-start gap-3.5">
                <img
                  src="${esc(project.appIcon)}"
                  alt="${esc(project.title)} app icon"
                  class="w-12 h-12 app-icon-squircle object-cover shrink-0"
                  loading="lazy"
                />
                <div class="min-w-0">
                  <h3 class="font-display font-bold text-lg text-slate-900 leading-snug">
                    ${esc(project.title)}
                  </h3>
                  <p class="text-xs text-slate-500 mt-0.5">
                    ${esc(project.company)} &middot; ${esc(project.domain)}
                  </p>
                </div>
              </div>
            `
            : `
              <div>
                <h3 class="font-display font-bold text-lg text-slate-900 leading-snug">
                  ${esc(project.title)}
                </h3>
                <p class="text-xs text-slate-500 mt-1">
                  ${esc(project.company)} &middot; ${esc(project.duration)}
                </p>
              </div>
            `;

          return `
            <article class="nm-card nm-card-interactive rounded-3xl p-6 flex flex-col justify-between gap-4">
              <div class="space-y-3.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded-full nm-inset-light text-blue-700">
                    #${esc(project.number)}
                  </span>
                  <span class="text-[11px] font-semibold text-indigo-700 text-right">
                    ${esc(project.highlightLabel || project.domain)}
                  </span>
                </div>

                ${headerHtml}

                ${previewsHtml}

                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  ${esc(project.summary)}
                </p>

                <div class="flex flex-wrap gap-1.5">
                  ${(project.techStack || [])
                    .slice(0, 5)
                    .map(
                      (t) =>
                        `<span class="nm-pill px-2.5 py-0.5 rounded-full text-[11px] font-medium text-slate-700">${esc(t)}</span>`
                    )
                    .join("")}
                </div>
              </div>

              <div class="pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                ${
                  project.appStoreUrl
                    ? `
                      <a
                        href="${esc(project.appStoreUrl)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="nm-btn nm-btn-primary px-3.5 py-1.5 text-[11px]"
                      >
                        View on App Store &nearr;
                      </a>
                    `
                    : `<span class="text-xs font-medium text-slate-500">${esc(project.role)}</span>`
                }
                <a
                  href="./project.html?id=${esc(project.id)}"
                  class="text-xs font-bold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 ml-auto"
                >
                  Case Study &rarr;
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-project-filter") || "all";
        filterButtons.forEach((b) => b.classList.remove("nm-chip-active"));
        btn.classList.add("nm-chip-active");
        renderGrid(filter);
      });
    });

    renderGrid("all");
  }

  /* ------------------------------------------------------------------------
     Section 10: Professional Experience Timeline
     ------------------------------------------------------------------------ */
  function renderExperienceTimeline() {
    const container = document.getElementById("experience-timeline");
    const items = data.experience || [];
    if (!container || !items.length) return;

    container.innerHTML = items
      .map(
        (exp, idx) => `
        <article class="nm-card nm-card-interactive rounded-3xl p-5 sm:p-6 reveal-up">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1.5 max-w-3xl">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="font-mono-code text-xs font-bold px-2.5 py-0.5 rounded-full nm-inset-light text-blue-700">
                  ${esc(exp.period)}
                </span>
                <span class="text-xs font-semibold text-slate-500">
                  ${idx === 0 ? "Current Role" : `Milestone ${items.length - idx}`}
                </span>
              </div>
              <h3 class="font-display font-bold text-lg sm:text-xl text-slate-900">
                ${esc(exp.role)} &mdash; <span class="text-blue-700">${esc(exp.company)}</span>
              </h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                ${esc(exp.summary)}
              </p>
            </div>
            ${
              exp.projectSlug
                ? `
                  <a
                    href="./project.html?id=${esc(exp.projectSlug)}"
                    class="nm-btn nm-btn-secondary px-4 py-2 text-xs shrink-0 self-start md:self-center"
                  >
                    ${esc(exp.projectTitle || "View Case Study")} &rarr;
                  </a>
                `
                : ""
            }
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 11: Engineering Architecture & System Design Tabs + Strengths
     ------------------------------------------------------------------------ */
  function initArchitectureSection() {
    const tabsEl = document.getElementById("arch-pillar-tabs");
    const panelEl = document.getElementById("arch-pillar-panel");
    const strengthsEl = document.getElementById("strengths-grid");
    const pillars = data.architecturePillars || [];

    if (tabsEl && panelEl && pillars.length) {
      function selectPillar(idx) {
        const pillar = pillars[idx] || pillars[0];
        tabsEl.querySelectorAll("button").forEach((b, i) => {
          b.classList.toggle("nm-chip-active", i === idx);
        });

        panelEl.innerHTML = `
          <div class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span class="text-xs font-mono-code uppercase tracking-wider text-blue-700 font-bold">
                  ${esc(pillar.tag)}
                </span>
                <h3 class="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  ${esc(pillar.label)}
                </h3>
              </div>
            </div>
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
              ${esc(pillar.summary)}
            </p>
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              ${(pillar.blueprint || [])
                .map(
                  (layer, li) => `
                  <div class="nm-surface-pure rounded-2xl p-3.5 space-y-1">
                    <div class="text-[11px] font-mono-code text-blue-700 font-bold">Layer 0${li + 1}</div>
                    <div class="text-xs sm:text-sm font-semibold text-slate-800">${esc(layer)}</div>
                  </div>
                `
                )
                .join("")}
            </div>
            <div class="flex flex-wrap gap-2">
              ${(pillar.stack || [])
                .map(
                  (tech) =>
                    `<span class="nm-pill px-3 py-1 rounded-full text-xs font-medium text-slate-700">${esc(tech)}</span>`
                )
                .join("")}
            </div>
          </div>
        `;
      }

      tabsEl.innerHTML = pillars
        .map(
          (p, i) => `
          <button
            type="button"
            data-arch-idx="${i}"
            class="nm-pill px-3.5 py-2 rounded-full text-xs font-semibold ${i === 0 ? "nm-chip-active" : ""}"
          >
            ${esc(p.label)}
          </button>
        `
        )
        .join("");

      tabsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-arch-idx]");
        if (!btn) return;
        selectPillar(Number(btn.getAttribute("data-arch-idx")));
      });

      selectPillar(0);
    }

    if (strengthsEl && Array.isArray(data.strengths)) {
      strengthsEl.innerHTML = data.strengths
        .map(
          (strength, idx) => `
          <div class="nm-card rounded-2xl p-4 space-y-2 reveal-up">
            <span class="font-mono-code text-[11px] font-bold text-blue-700">
              ${String(idx + 1).padStart(2, "0")}
            </span>
            <p class="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
              ${esc(strength)}
            </p>
          </div>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Navigation, Contact Actions & Scroll Reveal
     ------------------------------------------------------------------------ */
  function initNavigationAndContact() {
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener("click", () => {
        const isHidden = mobileMenu.classList.toggle("hidden");
        mobileBtn.setAttribute("aria-expanded", String(!isHidden));
      });
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.classList.add("hidden");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Active section highlighting on desktop nav
    const navLinks = document.querySelectorAll("[data-nav-section]");
    if (navLinks.length && "IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle(
                "nav-link-active",
                link.getAttribute("data-nav-section") === id
              );
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );

      navLinks.forEach((link) => {
        const sec = document.getElementById(link.getAttribute("data-nav-section"));
        if (sec) navObserver.observe(sec);
      });
    }

    // Copy Email
    const copyBtn = document.getElementById("copy-email-btn");
    const copyStatus = document.getElementById("copy-email-status");
    if (copyBtn && copyStatus) {
      copyBtn.addEventListener("click", async () => {
        const email = data.profile.email || "rahuljamba.exe@gmail.com";
        try {
          await navigator.clipboard.writeText(email);
          copyStatus.textContent = "Email copied to clipboard.";
          copyStatus.classList.remove("hidden");
        } catch (_) {
          copyStatus.textContent = `Copy directly: ${email}`;
          copyStatus.classList.remove("hidden");
        }
      });
    }

    // Contact Form & WhatsApp
    const form = document.getElementById("contact-form");
    const whatsappBtn = document.getElementById("send-whatsapp-btn");
    const formStatus = document.getElementById("contact-form-status");

    function readFormValues() {
      const name = (document.getElementById("contact-name")?.value || "").trim();
      const email = (document.getElementById("contact-email")?.value || "").trim();
      const topic = (document.getElementById("contact-topic")?.value || "").trim();
      const message = (document.getElementById("contact-message")?.value || "").trim();
      return { name, email, topic, message };
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const { name, email, topic, message } = readFormValues();
        const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
        const body = encodeURIComponent(
          `Hi Rahul,\n\nName: ${name}\nEmail: ${email}\nFocus Area: ${topic}\n\n${message}`
        );
        window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
        if (formStatus) formStatus.textContent = "Opening default email client...";
      });
    }

    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", () => {
        const { name, topic, message } = readFormValues();
        const text = encodeURIComponent(
          `Hi Rahul, I am ${name || "reaching out"} regarding ${topic || "an engineering role"}.\n${message}`
        );
        const base = data.profile.whatsappUrl || "https://wa.me/919988542426";
        window.open(`${base}?text=${text}`, "_blank", "noopener,noreferrer");
        if (formStatus) formStatus.textContent = "Opening WhatsApp conversation...";
      });
    }

    // Footer year
    const yr = document.getElementById("footer-year");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal-up");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot Portfolio Sections
     ------------------------------------------------------------------------ */
  renderIosAppsShowcase();
  renderSavvaAndroidShowcase();
  renderYouTubeVideos();
  renderPinterestShowcase();
  bindMediaInteractions();
  initHealthcarePipeline();
  initProjectsPortfolio();
  renderExperienceTimeline();
  initArchitectureSection();
  initNavigationAndContact();
  initScrollReveal();
})();
