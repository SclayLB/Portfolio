    document.getElementById("newsletter-form").addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.querySelector("button").textContent = "Merci ! ✓";
    });
