/* MagicTouch Global Limited - public page image assignments.
   Reads the public_page_images setting created by the Admin Dashboard.
   If Supabase is unavailable or no URL is assigned, original page images remain. */
(function () {
  "use strict";

  const SUPABASE_URL = "https://ydkyzmppqvqzsweqepir.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_F0wnowBq4lBnivN6lA2f-g_xp0v5pdM";
  const CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (window.supabase) return resolve();
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function pageKey() {
    const path = window.location.pathname.toLowerCase();
    if (path.endsWith("about.html")) return "about";
    if (path.endsWith("services.html")) return "services";
    if (path.endsWith("how-it-works.html")) return "how_it_works";
    if (path.endsWith("contact.html")) return "contact";
    return "home_hero";
  }

  function setImage(img, url) {
    if (!img || !url) return;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
      img.src = parsed.href;
    } catch (_) {
      console.warn("MagicTouch: ignored an invalid assigned image URL.");
    }
  }

  function applyImages(values) {
    if (!values || typeof values !== "object") return;

    // Shared logo: header and footer logos on all five public pages.
    if (values.logo) {
      document.querySelectorAll(
        'header img[alt*="Magic" i], header .brand img, header .about-logo img, header .logo img, footer img[alt*="Magic" i], footer .footer-logo, .footer-brand-logo img'
      ).forEach(function (img) { setImage(img, values.logo); });
    }

    const key = pageKey();
    const heroSelectors = {
      home_hero: [".hero-photo img", ".hero-image img", ".home-hero-image img"],
      about: [".about-hero-image img", ".about-hero img", ".about-hero-grid img"],
      services: [".services-hero-image img", ".services-hero img", ".services-banner img", ".services-hero-grid img"],
      how_it_works: [".how-hero-image img", ".how-it-works-hero img", ".how-hero img", ".process-hero img"],
      contact: [".contact-hero-image img", ".contact-hero img", ".contact-hero-grid img"]
    };

    const url = values[key];
    if (!url) return;

    const selectors = heroSelectors[key] || [];
    let targets = [];
    selectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (img) {
        if (targets.indexOf(img) === -1) targets.push(img);
      });
    });

    // Fallback: use the first main-content image when a page has a different hero class.
    if (!targets.length) {
      const firstMainImage = document.querySelector("main img");
      if (firstMainImage) targets = [firstMainImage];
    }
    targets.forEach(function (img) { setImage(img, url); });
  }

  async function start() {
    try {
      if (!window.supabase) await loadScript(CDN);
      if (!window.supabase || !window.supabase.createClient) {
        throw new Error("Supabase client did not load.");
      }

      const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      const result = await client
        .from("site_settings")
        .select("setting_value")
        .eq("setting_key", "public_page_images")
        .maybeSingle();

      if (result.error) throw result.error;
      if (result.data) applyImages(result.data.setting_value);
    } catch (error) {
      // The original hard-coded website images remain visible as a safe fallback.
      console.warn("MagicTouch page image assignments were not loaded:", error.message || error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
