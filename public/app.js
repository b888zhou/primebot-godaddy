(() => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const productsToggle = document.querySelector("[data-products-toggle]");
  const productsMenu = document.querySelector("[data-products-menu]");

  function closeProducts() {
    if (!productsToggle || !productsMenu) return;
    productsToggle.setAttribute("aria-expanded", "false");
    productsMenu.classList.remove("is-open");
  }

  function closeNav() {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    closeProducts();
  }

  navToggle?.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  });

  productsToggle?.addEventListener("click", () => {
    const open = productsToggle.getAttribute("aria-expanded") !== "true";
    productsToggle.setAttribute("aria-expanded", String(open));
    productsMenu.classList.toggle("is-open", open);
  });

  productsToggle?.addEventListener("mouseenter", () => {
    if (window.matchMedia("(min-width: 801px)").matches) {
      productsToggle.setAttribute("aria-expanded", "true");
      productsMenu.classList.add("is-open");
    }
  });

  document.querySelector(".nav-products")?.addEventListener("mouseleave", closeProducts);
  document.addEventListener("click", event => {
    if (!event.target.closest(".nav-products")) closeProducts();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeProducts();
      closeNav();
      navToggle?.focus();
    }
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNav));
  window.matchMedia("(min-width: 801px)").addEventListener("change", closeNav);

  if (window.location.hash) {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target?.tagName === "DETAILS") target.open = true;
  }

  const form = document.querySelector("[data-enquiry-form]");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  for (const name of ["product", "topic"]) {
    const value = params.get(name);
    const select = form.elements[name];
    if (value && select) {
      const option = Array.from(select.options).find(item => item.value.toLowerCase() === value.toLowerCase());
      if (option) select.value = option.value;
      else if (name === "product" && ["Q1", "T1"].includes(value.toUpperCase())) select.value = value.toUpperCase();
      else if (name === "topic" && value.toLowerCase() === "support") select.value = "Support";
    }
  }

  const message = form.elements.message;
  const count = form.querySelector("[data-character-count]");
  const updateCount = () => { if (count) count.textContent = message.value.length.toLocaleString("en-AU"); };
  message.addEventListener("input", updateCount);
  updateCount();

  const status = form.querySelector("[data-form-status]");
  const submit = form.querySelector("[data-submit]");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.className = "form-status";
    status.textContent = "";
    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");

    const fields = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(fields)
      });
      const result = await response.json();
      if (!response.ok) {
        const error = new Error(result.message || "Your enquiry could not be sent.");
        error.fields = result.fields;
        throw error;
      }
      form.reset();
      updateCount();
      status.className = "form-status is-success";
      status.textContent = `Thank you — your enquiry has been received. Your reference is ${result.reference}. Keep it for any follow-up.`;
      status.setAttribute("tabindex", "-1");
      status.focus();
    } catch (error) {
      status.className = "form-status is-error";
      status.textContent = error.message === "Failed to fetch"
        ? "We could not connect to the website. Please try again or email service@primebot.com.au."
        : `${error.message} You can also email service@primebot.com.au.`;
      status.setAttribute("tabindex", "-1");
      status.focus();
    } finally {
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
    }
  });
})();
