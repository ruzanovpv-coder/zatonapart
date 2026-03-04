(() => {
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  const form = document.getElementById("booking-form");
  const checkin = document.getElementById("checkin");
  const checkout = document.getElementById("checkout");
  const formStatus = document.getElementById("form-status");
  const modal = document.getElementById("booking-modal");
  const hero = document.querySelector(".hero");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const isoDate = (date) => date.toISOString().slice(0, 10);

  const today = new Date();
  const todayIso = isoDate(today);
  let heroRafId = 0;

  const updateHeroZoom = () => {
    heroRafId = 0;
    if (!hero || prefersReducedMotion.matches) return;
    const scrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const zoom = 1 + Math.min(scrollY, 420) * 0.00045;
    hero.style.setProperty("--hero-scale", zoom.toFixed(4));
  };

  if (checkin) {
    checkin.min = todayIso;
    if (!checkin.value) checkin.value = todayIso;
  }

  const syncCheckoutMin = () => {
    if (!checkout || !checkin) return;
    checkout.min = checkin.value || todayIso;
    if (!checkout.value || checkout.value < checkout.min) {
      checkout.value = checkout.min;
    }
  };

  syncCheckoutMin();
  checkin?.addEventListener("change", syncCheckoutMin);

  if (hero && !prefersReducedMotion.matches) {
    updateHeroZoom();
    window.addEventListener(
      "scroll",
      () => {
        if (heroRafId) return;
        heroRafId = window.requestAnimationFrame(updateHeroZoom);
      },
      { passive: true }
    );
    window.addEventListener("resize", updateHeroZoom);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle) navToggle.checked = false;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (navToggle?.checked) navToggle.checked = false;
      if (location.hash === "#booking-modal") location.hash = "#contacts";
    }
  });

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) location.hash = "#contacts";
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      if (formStatus) formStatus.textContent = "Проверьте поля формы и попробуйте снова.";
      return;
    }

    if (checkin && checkout && checkin.value > checkout.value) {
      if (formStatus) formStatus.textContent = "Дата выезда не может быть раньше даты заезда.";
      checkout.focus();
      return;
    }

    if (formStatus) formStatus.textContent = "";
    location.hash = "#booking-modal";
    form.reset();

    if (checkin) checkin.value = todayIso;
    syncCheckoutMin();
  });
})();
