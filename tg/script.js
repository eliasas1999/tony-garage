/* ================= SERVICES ================= */
function openService(id, btn) {
  document.querySelectorAll('.service-content').forEach(s =>
    s.classList.remove('active')
  );
  document.querySelectorAll('.tab-btn').forEach(b =>
    b.classList.remove('active')
  );

  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

function scrollToServices() {
  document.getElementById('services')
    .scrollIntoView({ behavior: 'smooth' });
}

/* ================= LANGUAGE ================= */
let currentLang = "en";

function applyLanguage(lang) {
  document.querySelectorAll("[data-en]").forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) {
      el.textContent = text; // 🔥 أهم تعديل
    }
  });

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

function toggleLang() {
  currentLang = currentLang === "en" ? "ar" : "en";
  applyLanguage(currentLang);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
});

/* ================= PROCESS ================= */
function goToProcess() {
  const section = document.getElementById('process');
  if (!section) return;

  // إظهار القسم
  section.style.display = 'block';

  // سكرول ناعم
  section.scrollIntoView({ behavior: 'smooth' });

  // أنيميشن المراحل
  const steps = section.querySelectorAll('.process-step');
  steps.forEach(step => step.classList.remove('show'));

  setTimeout(() => {
    steps.forEach((step, index) => {
      setTimeout(() => {
        step.classList.add('show');
      }, index * 150);
    });
  }, 300);
}

/* ================= MAP ================= */
function openMap() {
  window.open(
    "https://www.google.com/maps?q=Tony+Garage+Sharjah",
    "_blank"
  );
}
function goToTips() {
  window.location.href = "tips.html";
}

/* ================= HERO TITLE MOUSE EFFECT ================= */
const heroTitle = document.querySelector(".hero-title");

if (heroTitle) {
  heroTitle.addEventListener("mousemove", (e) => {
    const rect = heroTitle.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / 20).toFixed(2);
    const rotateY = (x / 20).toFixed(2);

    heroTitle.querySelectorAll("span").forEach(span => {
      span.style.transform = `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)
      `;
      span.style.textShadow = `
        ${-rotateY}px ${rotateX}px 20px rgba(255,0,0,0.6)
      `;
    });
  });

  heroTitle.addEventListener("mouseleave", () => {
    heroTitle.querySelectorAll("span").forEach(span => {
      span.style.transform = "rotateX(0) rotateY(0) scale(1)";
      span.style.textShadow = "";
    });
  });
}
