/* ==========================================================
   Axom Heritage Tea — site script
   ========================================================== */

/**
 * WhatsApp number used by every "Order" / "Chat" button on the site.
 * Format: country code + number, digits only (no "+", spaces or dashes).
 * Example for an Indian number 98765 43210  ->  "919876543210"
 */
const WHATSAPP_NUMBER = "919999999999"; // TODO: replace with the business WhatsApp number

(function () {
  document.documentElement.classList.remove("no-js");

  // ----- WhatsApp links -----
  const waLink = (msg) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg || "Hello Axom Heritage Tea!")}`;

  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", waLink(el.dataset.wa));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // ----- Header on scroll -----
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ----- Mobile nav -----
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const setNav = (open) => {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setNav(false));

  // ----- Reveal on scroll -----
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // ----- Floating WhatsApp: brief "Chat with us" peek -----
  const wa = document.querySelector(".wa-float");
  if (wa) {
    setTimeout(() => wa.classList.add("peek"), 2500);
    setTimeout(() => wa.classList.remove("peek"), 7000);
  }

  // ----- Footer year -----
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
