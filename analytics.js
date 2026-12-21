// Lightweight, non-blocking Google Analytics 4 (GA4) loader + UTM helper
(function () {
  "use strict";

  var rawId = (window.GA_MEASUREMENT_ID || "").trim();
  var isValidId = /^G-[A-Z0-9]+$/i.test(rawId);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  // Safe event helper (no-op when GA4 is not configured)
  window.trackEvent = function (eventName, params) {
    if (!isValidId || typeof eventName !== "string" || !eventName) return;
    window.gtag("event", eventName, params || {});
  };

  // Helper for building UTM-tagged outbound or share links without altering visible copy
  window.withUTM = function (rawUrl, opts) {
    if (!rawUrl) return rawUrl;
    var cfg = opts || {};
    try {
      var parsed = new URL(rawUrl, window.location.origin);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return rawUrl;
      if (cfg.source) parsed.searchParams.set("utm_source", cfg.source);
      if (cfg.medium) parsed.searchParams.set("utm_medium", cfg.medium);
      if (cfg.campaign) parsed.searchParams.set("utm_campaign", cfg.campaign);
      if (cfg.content) parsed.searchParams.set("utm_content", cfg.content);
      if (cfg.term) parsed.searchParams.set("utm_term", cfg.term);
      return parsed.toString();
    } catch (_) {
      return rawUrl;
    }
  };

  if (!isValidId) return;

  var isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";
  var forceDebug = new URLSearchParams(window.location.search).get("ga_debug") === "1";

  function loadGA4() {
    if (document.querySelector('script[data-ga4-loader="true"]')) return;

    var script = document.createElement("script");
    script.async = true;
    script.dataset.ga4Loader = "true";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(rawId);
    document.head.appendChild(script);

    window.gtag("js", new Date());
    window.gtag("config", rawId, {
      send_page_view: true,
      debug_mode: isLocal || forceDebug
    });
  }

  // Defer script injection until browser is idle after initial paint to protect Lighthouse scores
  function scheduleLoad() {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadGA4, { timeout: 2500 });
    } else {
      window.setTimeout(loadGA4, 1500);
    }
  }

  if (document.readyState === "complete") {
    scheduleLoad();
  } else {
    window.addEventListener("load", scheduleLoad, { once: true });
  }
})();
