/* ===========================
   Z7 STORE — APP.JS
   ضع روابط تطبيقك هنا
   =========================== */

const APP_LINKS = {
  appStore:   "YOUR_APP_STORE_LINK_HERE",      // رابط App Store
  googlePlay: "YOUR_GOOGLE_PLAY_LINK_HERE",    // رابط Google Play
  apkDirect:  "YOUR_APK_DIRECT_DOWNLOAD_HERE", // رابط APK مباشر
};

// ─────────────────────────────────────
// تطبيق الروابط على أزرار التحميل
// ─────────────────────────────────────
function applyAppLinks() {
  const ids = ["dl-appstore", "dl-googleplay", "dl-apk"];
  const links = [APP_LINKS.appStore, APP_LINKS.googlePlay, APP_LINKS.apkDirect];

  ids.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.href = links[i];
  });
}

// ─────────────────────────────────────
// زر "اشحن الآن" يوجه لقسم التحميل
// ─────────────────────────────────────
function bindTopupButtons() {
  document.querySelectorAll(".topup-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      const target = document.getElementById("download");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });

        // flash highlight
        target.classList.add("section-highlight");
        setTimeout(() => target.classList.remove("section-highlight"), 1200);
      }
    });
  });
}

// ─────────────────────────────────────
// Scroll Reveal
// ─────────────────────────────────────
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

// ─────────────────────────────────────
// Parallax على العنوان
// ─────────────────────────────────────
function initParallax() {
  const h1 = document.querySelector(".hero h1");
  if (!h1) return;
  document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    h1.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  });
}

// ─────────────────────────────────────
// تشغيل كل شي
// ─────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  applyAppLinks();
  bindTopupButtons();
  initReveal();
  initParallax();
});
