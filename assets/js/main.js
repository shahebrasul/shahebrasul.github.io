/* ==========================================================================
   Shahebur Rasul · Portfolio · shared script
   --------------------------------------------------------------------------
   EDIT HERE: email, profile links and the contact-form service.
   Leave a profile link as "" to hide it everywhere on the site.
   ========================================================================== */
const SITE = {
  email: "shahebrasul@gmail.com",
  links: {
    medium:   "https://medium.com/@shaheb",
    linkedin: "https://www.linkedin.com/in/shahebur/",  // EDIT: your LinkedIn URL
    github:   "https://github.com/shahebrasul",          // EDIT: your GitHub URL
    fiverr:   "",          // EDIT (optional): your Fiverr profile URL, or leave "" to hide
    upwork:   "",          // EDIT (optional): your Upwork profile URL, or leave "" to hide
  },
  /* Contact form delivery. Pick ONE:
       "formspree" – set endpoint, e.g. "https://formspree.io/f/abcdwxyz"
       "web3forms" – set accessKey
       ""          – no service: the form opens a ready-made email draft */
  form: { provider: "web3forms", endpoint: "", accessKey: "4d3de6b1-6fda-4d78-937a-6f11180bb331" },
};

(function () {
  "use strict";
  const root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  /* ---- Theme toggle (the initial theme is set by the inline script in <head>) */
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    const current = () => root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const label = () => btn.setAttribute("aria-label", current() === "dark" ? "Switch to light mode" : "Switch to dark mode");
    label();
    btn.addEventListener("click", () => {
      const next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
      label();
    });
  });

  /* ---- Header border on scroll ------------------------------------------ */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Mobile navigation ------------------------------------------------ */
  const toggle = document.querySelector(".nav-toggle");
  const list = document.getElementById("nav-list");
  if (toggle && list) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      list.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    list.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    window.matchMedia("(min-width: 901px)").addEventListener("change", () => setOpen(false));
  }

  /* ---- Email links: <a data-email data-subject="..."> --------------------- */
  document.querySelectorAll("[data-email]").forEach((a) => {
    const subject = a.getAttribute("data-subject");
    a.href = "mailto:" + SITE.email + (subject ? "?subject=" + encodeURIComponent(subject) : "");
    if (a.hasAttribute("data-email-text")) a.textContent = SITE.email;
  });

  /* ---- Profile links: <a data-link="medium"> (hidden when empty) -------- */
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = SITE.links[a.getAttribute("data-link")];
    const holder = a.closest("li") || a;
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; holder.classList.remove("hidden"); }
    else { holder.classList.add("hidden"); }
  });

  /* ---- Language switch for creative pieces -------------------------------
     <div data-lang-root> buttons [data-lang-btn="en|bn"], panels [data-lang="en|bn"].
     Without JavaScript both panels show, one under the other. */
  document.querySelectorAll("[data-lang-root]").forEach((wrap) => {
    const btns = Array.from(wrap.querySelectorAll("[data-lang-btn]"));
    const panels = Array.from(wrap.querySelectorAll("[data-lang]"));
    const pick = (lang) => {
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-btn") === lang)));
      panels.forEach((p) => { p.hidden = p.getAttribute("data-lang") !== lang; });
    };
    btns.forEach((b) => b.addEventListener("click", () => pick(b.getAttribute("data-lang-btn"))));
    const first = btns.find((b) => b.getAttribute("aria-pressed") === "true") || btns[0];
    if (first) pick(first.getAttribute("data-lang-btn"));
  });

  /* ---- Copy email button ------------------------------------------------ */
  document.querySelectorAll("[data-copy-email]").forEach((b) => {
    b.addEventListener("click", () => {
      const done = () => { b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy"; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(SITE.email).then(done, () => {});
    });
  });

  /* ---- Current year + print --------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
  document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));

  /* ---- Reveal on scroll ------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---- Generic filter ----------------------------------------------------
     <div data-filter-root>
       buttons:  [data-filter="all" | "<key>"]  (aria-pressed)
       items:    [data-cat="key1 key2"]
       groups:   [data-filter-group]  hidden when none of its items show
       search:   input[data-filter-search]   (optional)
       count:    [data-filter-count]         (optional)
       empty:    [data-filter-empty]         (optional)
     ?type=<key> in the URL preselects a filter. */
  document.querySelectorAll("[data-filter-root]").forEach((rootEl) => {
    const buttons = Array.from(rootEl.querySelectorAll("[data-filter]"));
    const items = Array.from(rootEl.querySelectorAll("[data-cat]"));
    const groups = Array.from(rootEl.querySelectorAll("[data-filter-group]"));
    const search = rootEl.querySelector("[data-filter-search]");
    const count = rootEl.querySelector("[data-filter-count]");
    const empty = rootEl.querySelector("[data-filter-empty]");
    let active = "all";

    const apply = () => {
      const q = search ? search.value.trim().toLowerCase() : "";
      let shown = 0;
      items.forEach((it) => {
        const cats = (it.getAttribute("data-cat") || "").split(/\s+/);
        const ok = (active === "all" || cats.indexOf(active) !== -1) &&
                   (!q || it.textContent.toLowerCase().indexOf(q) !== -1);
        it.hidden = !ok;
        if (ok) shown++;
      });
      groups.forEach((g) => { g.hidden = !g.querySelector("[data-cat]:not([hidden])"); });
      if (count) count.textContent = shown === 1 ? "1 piece" : shown + " pieces";
      if (empty) empty.hidden = shown !== 0;
    };
    const select = (key) => {
      active = key;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === key)));
      apply();
    };
    buttons.forEach((b) => b.addEventListener("click", () => select(b.getAttribute("data-filter"))));
    if (search) search.addEventListener("input", apply);

    const m = window.location.search.match(/[?&]type=([a-z-]+)/);
    const preset = m && buttons.find((b) => b.getAttribute("data-filter") === m[1]);
    select(preset ? m[1] : "all");
  });

  /* ---- Contact form ----------------------------------------------------- */
  const form = document.getElementById("inquiry-form");
  if (form) {
    const status = form.querySelector(".form-status");
    const submit = form.querySelector('[type="submit"]');
    const success = document.getElementById("form-success");
    const provider = SITE.form.provider;
    const usesService = (provider === "formspree" && SITE.form.endpoint) || (provider === "web3forms" && SITE.form.accessKey);

    if (!usesService && submit) {
      submit.textContent = "Open Email Draft";
      const note = document.getElementById("form-mode");
      if (note) note.textContent = "This opens a ready-made email in your mail app. You can also email me directly.";
    }

    const val = (n) => (form.elements[n] ? String(form.elements[n].value).trim() : "");
    const show = (field, msg) => {
      const err = form.querySelector('[data-error-for="' + field.id + '"]');
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
    };

    if (/[?&]type=role\b/.test(window.location.search) && form.elements["service"]) {
      const sel = form.elements["service"];
      Array.from(sel.options).forEach((o) => { if (/role/i.test(o.value)) sel.value = o.value; });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements["name"], email = form.elements["email"], message = form.elements["message"];
      let ok = true;
      show(name, ""); show(email, ""); show(message, "");
      if (!name.value.trim()) { show(name, "Please add your name."); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { show(email, "Please add a valid email address."); ok = false; }
      if (message.value.trim().length < 20) { show(message, "Please add a sentence or two about the project or role (20 characters or more)."); ok = false; }
      if (!ok) { status.textContent = "Please check the highlighted fields."; return; }
      if (val("website_url")) return; /* spam trap */

      const subject = "Inquiry: " + (val("service") || "Writing project") + " (" + val("name") + ")";
      const body = [
        "Name: " + val("name"),
        "Email: " + val("email"),
        val("company") ? "Company / website: " + val("company") : null,
        "Inquiry type: " + (val("service") || "Not sure yet"),
        val("timeline") ? "Timeline: " + val("timeline") : null,
        "",
        val("message"),
      ].filter((l) => l !== null).join("\n");

      if (!usesService) {
        window.location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        status.textContent = "Your email app should open with the message ready to send. If nothing happens, email me at " + SITE.email + ".";
        return;
      }

      const data = new FormData(form);
      data.set("subject", subject);
      let req;
      if (provider === "formspree") {
        req = fetch(SITE.form.endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      } else {
        data.set("access_key", SITE.form.accessKey);
        req = fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: data });
      }
      submit.disabled = true;
      status.textContent = "Sending…";
      req.then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        form.hidden = true;
        if (success) { success.hidden = false; success.focus(); }
      }).catch(() => {
        status.textContent = "Sorry, the message didn’t go through. Please email me at " + SITE.email + ".";
      }).finally(() => { submit.disabled = false; });
    });
  }
})();
