// Sclay Studio — Portfolio : interactions globales
document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((l) =>
      l.addEventListener("click", () => links.classList.remove("open"))
    );
  }

  // Apparition des éléments au scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    }), { threshold: 0.12 });
    items.forEach((i) => obs.observe(i));
  } else items.forEach((i) => i.classList.add("visible"));

  // Carrousels : navigation par flèches
  document.querySelectorAll("[data-carousel]").forEach((c) => {
    const track = c.querySelector(".carousel-track");
    const prev = c.querySelector("[data-prev]");
    const next = c.querySelector("[data-next]");
    if (!track || !prev || !next) return;
    const step = () => {
      const card = track.querySelector(".template-card");
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : 360;
    };
    const update = () => {
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    };
    prev.onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
    next.onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
    track.onscroll = update;
    window.onresize = update;
    update();
  });

  // Modale contact : ouverture / fermeture
  const modal = document.querySelector("#contact-modal");
  if (modal) {
    document.querySelectorAll("[data-open-contact]").forEach((b) =>
      b.onclick = () => (modal.hidden = false)
    );
    modal.querySelectorAll("[data-close]").forEach((b) =>
      b.onclick = () => (modal.hidden = true)
    );
    document.onkeydown = (e) => e.key === "Escape" && (modal.hidden = true);
  }

  // Formulaire contact : envoi via l'API Web3Forms (timeout 15 s anti-blocage)
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = form.querySelector(".form-status");
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      status.textContent = "Envoi en cours…";
      try {
        const data = Object.fromEntries(new FormData(form));
        data.access_key = "bb8828c1-3b06-4180-8044-0828c09facf9";
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
          signal: ctrl.signal,
        });
        const json = await res.json();
        const ok = res.ok && json.success;
        status.textContent = ok
          ? "Message envoyé ! Je vous réponds rapidement."
          : json.message || "Erreur, réessayez plus tard.";
        if (ok) form.reset();
      } catch {
        status.textContent = "Erreur réseau, réessayez plus tard.";
      } finally {
        clearTimeout(timer);
      }
    });
  }

  // Année dynamique dans le footer
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
});
