(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const data = window.PORTFOLIO_DATA;

  // Mobile navigation
  const menuToggle = $(".menu-toggle");
  const navLinks = $("#nav-links");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    navLinks.classList.toggle("open", open);
  });
  $$(".nav-link").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Scroll spy
  const sections = $$("main section[id]");
  const navItems = $$(".nav-link");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, {rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section => spy.observe(section));

  // Reveal-on-scroll; reduced-motion users see content immediately.
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
    }), {threshold:.12});
    $$(".reveal").forEach(el => revealObserver.observe(el));
  } else $$(".reveal").forEach(el => el.classList.add("is-visible"));

  // Project rendering and category filters
  const grid = $("#projects-grid");
  const renderProjects = filter => {
    const projects = data.projects.filter(project => filter === "all" || project.category === filter);
    grid.innerHTML = projects.map(project => `
      <article class="project-card reveal">
        <div class="project-card-top"><span class="project-number">${project.number} / PROJECT</span><span class="project-type">${project.type}</span></div>
        <h3>${project.title}</h3><p>${project.summary}</p>
        <div class="tag-list">${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
        <button class="project-open" type="button" data-project="${project.id}">Inspect project details ↗</button>
      </article>`).join("");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $$(".project-card", grid).forEach(el => requestAnimationFrame(() => el.classList.add("is-visible")));
    } else $$(".project-card", grid).forEach(el => el.classList.add("is-visible"));
  };
  renderProjects("all");
  $$(".filter-button").forEach(button => button.addEventListener("click", () => {
    $$(".filter-button").forEach(item => item.classList.toggle("active", item === button));
    renderProjects(button.dataset.filter);
  }));

  // Accessible native dialog for project deep dives
  const dialog = $("#project-dialog");
  grid.addEventListener("click", event => {
    const trigger = event.target.closest("[data-project]");
    if (!trigger) return;
    const project = data.projects.find(item => item.id === trigger.dataset.project);
    if (!project) return;
    $("#dialog-kicker").textContent = `${project.number} / ${project.type}`;
    $("#dialog-title").textContent = project.title;
    $("#dialog-summary").textContent = project.overview;
    $("#dialog-content").innerHTML = `
      <h3>Core features</h3><ul>${project.features.map(item => `<li>${item}</li>`).join("")}</ul>
      <h3>Technology</h3><div class="tag-list">${project.stack.map(item => `<span class="tag">${item}</span>`).join("")}</div>
      <h3>Source preview</h3><p class="dialog-summary">Illustrative core logic only. The repository link opens the supplied GitHub profile; add the exact repository URL when available.</p>
      <pre class="code-preview"></pre>`;
    $("#dialog-content .code-preview").textContent = project.code;
    dialog.showModal();
  });
  $(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  // Email copy
  $(".copy-email").addEventListener("click", async () => {
    const status = $(".copy-status");
    try {
      await navigator.clipboard.writeText($(".copy-email").dataset.copy);
      status.textContent = "Email address copied.";
    } catch {
      status.textContent = "Copy unavailable in this browser. Email: " + $(".copy-email").dataset.copy;
    }
  });

  // Contact form: validation is local; real sending requires a configured endpoint.
  const form = $("#contact-form");
  const formStatus = $("#form-status");
  const FORMSPREE_ENDPOINT = ""; // Example: "https://formspree.io/f/xxxxxxxx"
  form.addEventListener("submit", async event => {
    event.preventDefault();
    formStatus.className = "form-status";
    if (!form.reportValidity()) {
      formStatus.textContent = "Please complete each field with valid information.";
      formStatus.classList.add("error");
      return;
    }
    if (!FORMSPREE_ENDPOINT) {
      formStatus.textContent = "Your details are valid, but the form is not connected. Set FORMSPREE_ENDPOINT in js/main.js to your own Formspree endpoint before accepting messages.";
      formStatus.classList.add("error");
      return;
    }
    const submit = $(".form-submit");
    submit.disabled = true;
    submit.textContent = "Sending…";
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method:"POST", body:new FormData(form), headers:{Accept:"application/json"}
      });
      if (!response.ok) throw new Error("The form service did not accept the message.");
      formStatus.textContent = "Message sent successfully. Thank you for reaching out.";
      formStatus.classList.add("success");
      form.reset();
    } catch (error) {
      formStatus.textContent = `Message could not be sent: ${error.message} Please try again or email directly.`;
      formStatus.classList.add("error");
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Send Message <span>↗</span>';
    }
  });

  $("#current-year").textContent = new Date().getFullYear();
})();