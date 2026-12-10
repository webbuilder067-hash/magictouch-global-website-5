/* MagicTouch Global Limited - shared public website manager.
   All five existing public HTML pages load this through js/main.js.
   Reads editable content, services and page-image assignments from Supabase.
   Existing HTML remains the fallback if a query fails. */
(function () {
  "use strict";
  const SUPABASE_URL = "https://ydkyzmppqvqzsweqepir.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_F0wnowBq4lBnivN6lA2f-g_xp0v5pdM";
  const CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function loadSupabase() {
    return new Promise((resolve, reject) => {
      if (window.supabase?.createClient) return resolve();
      const old = document.querySelector('script[data-mt-supabase="true"]');
      if (old) { old.addEventListener("load", resolve, {once:true}); old.addEventListener("error", reject, {once:true}); return; }
      const s = document.createElement("script"); s.src = CDN; s.dataset.mtSupabase = "true"; s.onload = resolve; s.onerror = reject; document.head.appendChild(s);
    });
  }
  function pageKey() {
    const p = location.pathname.toLowerCase();
    if (p.endsWith("about.html")) return "about";
    if (p.endsWith("services.html")) return "services";
    if (p.endsWith("how-it-works.html")) return "how_it_works";
    if (p.endsWith("contact.html")) return "contact";
    return "home";
  }
  function setText(selector, value, heading) {
    const el = document.querySelector(selector); if (!el || !value) return;
    if (heading && String(value).includes("|")) {
      const parts = String(value).split("|");
      el.innerHTML = esc(parts.shift()) + "<br><span>" + esc(parts.join(" ")) + "</span>";
    } else el.textContent = value;
  }
  function applyContent(content) {
    const values = Object.fromEntries((content || []).map(x => [x.content_key, x.content_value]));
    const page = pageKey();
    const maps = {
      home: [
        ["home_hero_heading", ".hero-copy h1", true], ["home_hero_intro", ".hero-copy p:nth-of-type(1)"],
        ["home_hero_description", ".hero-copy p:nth-of-type(2)"], ["home_services_heading", ".services .section-heading h2"],
        ["home_services_intro", ".services .section-heading p"]
      ],
      about: [
        ["about_hero_heading", ".about-hero-copy h1", true], ["about_hero_description", ".about-hero-copy > p"],
        ["about_intro_heading", ".introduction-copy h2"], ["about_intro_paragraph", ".introduction-copy p"],
        ["about_mission_heading", ".about-purpose .about-section-heading h2"]
      ],
      services: [
        ["services_hero_heading", ".services-hero-copy h1"], ["services_hero_description", ".services-hero-copy > p"],
        ["services_intro_heading", ".services-intro h2"], ["services_intro_description", ".services-intro-grid > p"]
      ],
      how_it_works: [
        ["how_it_works_hero_heading", ".hiw-hero-content h1", true], ["how_it_works_hero_description", ".hiw-hero-content > p"],
        ["how_it_works_intro_heading", ".hiw-intro h2"]
      ],
      contact: [
        ["contact_hero_heading", ".contact-hero-content h1", true], ["contact_hero_description", ".contact-hero-content > p"]
      ]
    };
    (maps[page] || []).forEach(([key, selector, heading]) => setText(selector, values[key], heading));
  }
  function applyImages(values) {
    if (!values || typeof values !== "object") return;
    const set = (img, url) => { try { const u = new URL(url); if (["https:","http:"].includes(u.protocol)) img.src = u.href; } catch (_) {} };
    if (values.logo) document.querySelectorAll('header img[alt*="Magic" i], footer img[alt*="Magic" i], .footer-logo, .footer-brand-logo img').forEach(img => set(img, values.logo));
    const selectors = {
      home: ".hero-photo img, .hero-image img", about: ".about-hero-image img",
      services: ".services-hero-image img", how_it_works: ".hiw-hero-visual img", contact: ".contact-hero-image img"
    };
    if (values[pageKey()]) document.querySelectorAll(selectors[pageKey()] || "").forEach(img => set(img, values[pageKey()]));
  }
  function renderServices(services) {
    const active = (services || []).filter(s => s.is_active).sort((a,b) => (a.display_order||0)-(b.display_order||0));
    if (!active.length) return;
    const home = document.querySelector(".service-grid");
    if (home) home.innerHTML = active.map((s,i) => `<article>${s.image_path ? `<img src="${esc(s.image_path)}" alt="${esc(s.title)}" loading="lazy">` : ""}<small>${String(i+1).padStart(2,"0")}</small><b>✧</b><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></article>`).join("");
    const directory = document.querySelector(".services-card-grid");
    if (directory) directory.innerHTML = active.map((s,i) => `<article class="services-card"><div class="services-card-top"><span class="services-card-icon">${String(i+1).padStart(2,"0")}</span><span class="services-card-tag">MAGICTOUCH SERVICES</span></div>${s.image_path ? `<img src="${esc(s.image_path)}" alt="${esc(s.title)}" loading="lazy">` : ""}<h3>${esc(s.title)}</h3><p>${esc(s.description)}</p><a href="contact.html?service=${encodeURIComponent(s.title)}" class="services-card-link">Enquire About This Service →</a></article>`).join("");
  }
  async function start() {
    try {
      await loadSupabase();
      const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      const results = await Promise.all([
        db.from("site_content").select("content_key,content_value"),
        db.from("services").select("title,description,image_path,is_active,display_order").eq("is_active", true).order("display_order", {ascending:true}),
        db.from("site_settings").select("setting_value").eq("setting_key", "public_page_images").maybeSingle()
      ]);
      if (results[0].error) throw results[0].error;
      applyContent(results[0].data);
      if (!results[1].error) renderServices(results[1].data);
      if (!results[2].error && results[2].data) applyImages(results[2].data.setting_value);
      document.documentElement.dataset.magictouchSupabase = "connected";
    } catch (error) {
      console.warn("MagicTouch: live website content could not be loaded; original page content remains.", error.message || error);
      document.documentElement.dataset.magictouchSupabase = "fallback";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true}); else start();
})();
