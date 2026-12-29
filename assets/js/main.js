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
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((i) => obs.observe(i));
  } else {
    items.forEach((i) => i.classList.add("visible"));
  }

  // Carrousels : navigation par flèches (gauche / droite)
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const prev = carousel.querySelector("[data-prev]");
    const next = carousel.querySelector("[data-next]");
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
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    track.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    update();
  });

  // Modale contact + envoi du message par e-mail (service FormSubmit)
  const modal = document.querySelector("#contact-modal");
  const form = document.querySelector("#contact-form");
  if (modal && form) {
    document.querySelectorAll("[data-open-contact]").forEach((b) =>
      b.addEventListener("click", () => (modal.hidden = false))
    );
    modal.querySelectorAll("[data-close]").forEach((b) =>
      b.addEventListener("click", () => (modal.hidden = true))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") modal.hidden = true;
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = form.querySelector(".form-status");
      status.textContent = "Envoi en cours…";
      try {
        const res = await fetch("https://formsubmit.co/ajax/cdgmailing@gmail.com", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
        });
        const json = await res.json();
        if (res.ok && json.success === "true") {
          status.textContent = "Message envoyé ! Je vous réponds rapidement.";
          form.reset();
        } else {
          status.textContent = json.message || "Erreur, réessayez plus tard.";
        }
      } catch {
        status.textContent = "Erreur réseau, réessayez plus tard.";
      }
    });
  }

  // Année dynamique dans le footer
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
});
