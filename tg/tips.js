/* =========================
   GLOBAL STATE
========================= */
let lang = "en";

/* =========================
   DOM READY
========================= */
document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initAccordion();
});

/* =========================
   LANGUAGE
========================= */
function initLanguage() {
  const langBtn = document.getElementById("langBtn");
  if (!langBtn) return;

  applyLanguage();

  langBtn.addEventListener("click", () => {
    lang = lang === "en" ? "ar" : "en";
    applyLanguage();
  });
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.textContent = lang === "en" ? "AR" : "EN";
  }

  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
}

/* =========================
   ACCORDION
========================= */
function initAccordion() {
  const items = document.querySelectorAll(".tip-item");

  items.forEach(item => {
    item.addEventListener("click", () => {
      items.forEach(i => {
        if (i !== item) i.classList.remove("active");
      });
      item.classList.toggle("active");
    });
  });
}
