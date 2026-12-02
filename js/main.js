(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const closeMobile = () => {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  };

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobile);
    });
  }

  const items = document.querySelectorAll(".service-item");
  if ("IntersectionObserver" in window && items.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((item) => io.observe(item));
  } else {
    items.forEach((item) => item.classList.add("is-in"));
  }

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const contact = String(data.get("contact") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !contact || !message) {
        status.textContent = "Заполните все поля.";
        status.className = "form-note is-err";
        return;
      }

      const subject = encodeURIComponent(`Заявка с dg-it.ru — ${name}`);
      const body = encodeURIComponent(
        `Имя: ${name}\nКонтакт: ${contact}\n\nЗадача:\n${message}`
      );

      window.location.href = `mailto:notail74@gmail.com?subject=${subject}&body=${body}`;
      status.textContent = "Открываем почтовый клиент… Если не открылся — напишите на notail74@gmail.com.";
      status.className = "form-note is-ok";
      form.reset();
    });
  }
})();
