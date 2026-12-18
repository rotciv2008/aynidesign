import { siteConfig } from "./config.js";
import {
  problems,
  services,
  benefits,
  includesTop,
  includesExtra,
  faqs
} from "./content.js";

function initAnalytics() {
  const { enabled, measurementId } = siteConfig.analytics;
  if (!enabled || !measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) {
    return;
  }
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

function trackEvent(eventName, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

function setupContactLinks() {
  document.querySelectorAll("[data-site-phone-display]").forEach((el) => {
    el.textContent = siteConfig.whatsappDisplay;
  });

  document.querySelectorAll("[data-site-hours]").forEach((el) => {
    el.textContent = siteConfig.businessHours;
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    const msg = link.getAttribute("data-wa-message") || siteConfig.defaultWhatsappMessage;
    link.setAttribute(
      "href",
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`
    );
    link.addEventListener("click", () => {
      trackEvent("click_whatsapp", {
        link_location: link.getAttribute("data-link-location") || "unknown"
      });
    });
  });

  document.querySelectorAll("[data-track]").forEach((el) => {
    el.addEventListener("click", () => trackEvent(el.getAttribute("data-track")));
  });
}

function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track || !track.firstElementChild) return;
  const original = track.firstElementChild;
  // Duplicar varias veces para que nunca quede en blanco en pantallas anchas
  for (let i = 0; i < 3; i++) {
    const clone = original.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  }
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderProblems() {
  const container = document.getElementById("problems-list");
  if (!container) return;
  const frag = document.createDocumentFragment();
  problems.forEach((item) => {
    const wrap = createEl("article", "problem-item");
    wrap.appendChild(createEl("h3", "", item.title));
    wrap.appendChild(createEl("p", "", item.description));
    frag.appendChild(wrap);
  });
  container.appendChild(frag);
}

function renderServices() {
  const container = document.getElementById("services-list");
  if (!container) return;
  const frag = document.createDocumentFragment();
  services.forEach((item) => {
    const li = createEl("li");
    li.appendChild(createEl("h3", "", item.title));
    li.appendChild(createEl("p", "", item.description));
    frag.appendChild(li);
  });
  container.appendChild(frag);
}

function renderBenefits() {
  const container = document.getElementById("benefits-grid");
  if (!container) return;
  const frag = document.createDocumentFragment();
  benefits.forEach((item) => {
    const card = createEl("article", "benefit-card");
    card.appendChild(createEl("h3", "", item.title));
    card.appendChild(createEl("p", "", item.description));
    frag.appendChild(card);
  });
  container.appendChild(frag);
}

function renderIncludes() {
  const topContainer = document.getElementById("includes-top-grid");
  if (topContainer) {
    const frag = document.createDocumentFragment();
    includesTop.forEach((text) => {
      const card = createEl("div", "include-mini-card");
      const icon = createEl("span", "check-green", "✓");
      icon.setAttribute("aria-hidden", "true");
      card.appendChild(icon);
      card.appendChild(createEl("span", "include-text", text));
      frag.appendChild(card);
    });
    topContainer.appendChild(frag);
  }

  const extraContainer = document.getElementById("includes-extra-body");
  if (extraContainer) {
    const frag = document.createDocumentFragment();
    includesExtra.forEach((group) => {
      const box = createEl("div", "extra-category");
      box.appendChild(createEl("h3", "", group.category));
      const ul = createEl("ul");
      group.items.forEach((item) => ul.appendChild(createEl("li", "", item)));
      box.appendChild(ul);
      frag.appendChild(box);
    });
    extraContainer.appendChild(frag);
  }
}

function renderFaqs() {
  const container = document.getElementById("faq-list");
  if (!container) return;
  const frag = document.createDocumentFragment();
  faqs.forEach((item) => {
    // Todas las preguntas frecuentes inician cerradas
    const details = createEl("details", "faq-item");
    details.appendChild(createEl("summary", "", item.question));
    const answerWrap = createEl("div", "faq-answer");
    answerWrap.appendChild(createEl("p", "", item.answer));
    details.appendChild(answerWrap);
    frag.appendChild(details);
  });
  container.appendChild(frag);
}

function setYear() {
  const el = document.getElementById("current-year");
  if (el) el.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  initAnalytics();
  setupContactLinks();
  setupMobileNav();
  setupMarquee();
  renderProblems();
  renderServices();
  renderBenefits();
  renderIncludes();
  renderFaqs();
  setYear();
});
