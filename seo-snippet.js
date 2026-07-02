// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.hhweightloss.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.hhweightloss.com/","title_tag":"Healthy habits & weight loss coaching | Healthy Habits","meta_description":"Lose weight naturally with personalized coaching, nutrition education, behavior change strategies, meal planning, fitness routines & a free consultation."},{"page_url":"https://www.hhweightloss.com/about-us","title_tag":"Natural weight loss & healthy habits | Healthy Habits","meta_description":"Discover our natural, 3-step weight loss approach with healthy habits, nutrition education, and behavior change strategies for sustainable weight loss success."},{"page_url":"https://www.hhweightloss.com/our-approach","title_tag":"Sustainable, natural weight loss plan | Healthy Habits","meta_description":"Learn our habit-based, science-backed approach to natural, sustainable weight loss with personalized coaching, meal planning, and long-term behavior change."},{"page_url":"https://www.hhweightloss.com/our-services","title_tag":"Personalized weight loss coaching plans | Healthy Habits","meta_description":"Explore personalized coaching, meal planning, mindful eating, and fitness support for natural, sustainable weight loss. Start today with a free consultation."},{"page_url":"https://www.hhweightloss.com/faq","title_tag":"Weight loss coaching FAQs & results | Healthy Habits","meta_description":"Get answers about natural weight loss, fitness routines, favorite foods, and virtual coaching. Learn how personalized coaching supports sustainable weight loss."},{"page_url":"https://www.hhweightloss.com/contact-8","title_tag":"Free consultation for weight loss | Healthy Habits","meta_description":"Contact us to schedule your free consultation and start natural, sustainable weight loss with personalized coaching, nutrition education, and healthy habits."}],"keywords":["healthy habits","weight loss","sustainable weight loss","natural weight loss","personalized coaching","nutrition education","behavior change strategies","meal planning","fitness routine","free consultation"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.hhweightloss.com/#organization",
  "name": "Healthy Habits Inc.",
  "url": "https://www.hhweightloss.com/",
  "description": "Healthy Habits provides a personalized, habit-based weight loss coaching program that helps busy adults achieve sustainable weight loss through simple nutrition, traditional exercise, and proven behavior change strategies.",
  "image": [
    "https://static.wixstatic.com/media/8fb899_fbbcd3437b1c49d0adb0e84b63a0058f~mv2.jpg/v1/fill/w_305,h_379,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/healthy-sweet-snacks.jpg",
    "https://static.wixstatic.com/media/8fb899_a1b768bc5687426fb6a3094bf7b3f552~mv2.jpg/v1/fill/w_305,h_379,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/EWL-Spicy-Roasted-Salmon-Broccoli-Rice-Bowls-1x1-165-a96b9819b0a04eeaaf432316558043fc.jpg",
    "https://static.wixstatic.com/media/8fb899_ded2b90336994966b424a90ee01d5553~mv2.jpg/v1/fill/w_123,h_161,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/8fb899_ded2b90336994966b424a90ee01d5553~mv2.jpg",
    "https://static.wixstatic.com/media/8fb899_49a302afe45849be9f47904e6a6843c9~mv2.jpg/v1/crop/x_10,y_0,w_980,h_750,q_85,blur_2,enc_avif,quality_auto/8fb899_49a302afe45849be9f47904e6a6843c9~mv2.jpg"
  ],
  "email": "mailto:HHweightloss@gmail.com",
  "telephone": "+1-678-463-2262",
  "sameAs": [],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-678-463-2262",
    "contactType": "customer service",
    "email": "HHweightloss@gmail.com",
    "availableLanguage": "en"
  },
  "service": [
    {
      "@type": "Service",
      "name": "Foundation Program (12 Weeks)",
      "description": "A 12-week weight loss coaching program best suited for new clients or those needing a full reset. Includes weekly one-on-ones, phone check-ins, personalized plan, habit tools, guides, and support. Outcomes include an average 12–24 lbs lost, stronger habits, and more energy."
    },
    {
      "@type": "Service",
      "name": "Accelerated Program (8 Weeks)",
      "description": "An 8-week weight loss coaching program best suited for motivated clients or those with event-focused goals, with more frequent check-ins and accountability."
    },
    {
      "@type": "Service",
      "name": "Maintenance Membership",
      "description": "Ongoing maintenance membership for program graduates who require continued support and accountability to sustain their healthy habits and weight loss."
    }
  ],
  "makesOffer": {
    "@type": "Offer",
    "name": "Free Weight Loss Consultation",
    "description": "A free, no-pressure consultation to discuss your goals, answer your questions, and determine if Healthy Habits is the right fit for you. No obligation—just honest conversation about your path forward.",
    "price": "0",
    "priceCurrency": "USD",
    "url": "https://www.hhweightloss.com/contact-8"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
  function injectClientContent() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  if (path !== "/") return;

  const alreadyExists = document.querySelector("#hh-seo-extra-content");
  if (alreadyExists) return;

  const section = document.createElement("section");
  section.id = "hh-seo-extra-content";
  section.innerHTML = `
    <div style="max-width:900px;margin:60px auto;padding:0 24px;line-height:1.7;">
      <h1>Fuck You, son of the bitch.</h1>
    </div>
  `;

  const target = document.querySelector("main") || document.querySelector("#SITE_CONTAINER");
  if (target) target.appendChild(section);
}
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
