/* =====================================================================
   main.js — Portfolio de Ignacio Quijano
   Lee los datos de data.js (objeto CV) y arma cada sección de la web.
   No hace falta editar este archivo para cambiar contenidos.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------
     Utilidades
     --------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /** Escapa texto para insertarlo como HTML de forma segura. */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /** Devuelve solo los elementos confirmados (mostrar !== false). */
  const visibles = (list) => (list || []).filter((x) => x && x.mostrar !== false);

  /** Íconos SVG en línea (sin dependencias externas). */
  const PATHS = {
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    whatsapp: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8.5 10.5c.5 2 2.5 4 4.5 4.5l1.3-1.3 2.2.9v1.6c-3.8.6-9.1-4.6-8.5-8.5h1.6l.9 2.2z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    gitlab: '<path d="m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z"/>',
    location: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    desktop: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    web: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    cloud: '<path d="M17.5 19H7a5 5 0 1 1 1.1-9.88A6 6 0 0 1 19.5 11a4 4 0 0 1-2 8z"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    external: '<path d="M7 17 17 7M7 7h10v10"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  };
  const icon = (name, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name] || PATHS.code}</svg>`;

  const TIPOS = {
    personal: { label: "Personal", cls: "type-personal" },
    academico: { label: "Académico", cls: "type-academico" },
    cliente: { label: "Cliente", cls: "type-cliente" },
  };
  const normTipo = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

  const d = window.CV || (typeof CV !== "undefined" ? CV : null);
  if (!d) { console.error("No se encontró data.js"); return; }
  const c = d.contacto || {};
  const initials = d.nombre.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  /* ---------------------------------------------------------------
     Campos simples  (data-field="nombreDelCampo")
     --------------------------------------------------------------- */
  $$("[data-field]").forEach((el) => {
    const value = d[el.dataset.field];
    if (value) el.textContent = value;
    else if (el.dataset.field === "disponibilidad") el.closest(".status-pill")?.remove();
  });

  /* ---------------------------------------------------------------
     Redes sociales (hero y footer)
     --------------------------------------------------------------- */
  const socials = [
    c.github && { href: c.github, label: "GitHub", ic: "github" },
    c.gitlab && { href: c.gitlab, label: "GitLab", ic: "gitlab" },
    c.linkedin && { href: c.linkedin, label: "LinkedIn", ic: "linkedin" },
    c.email && { href: `mailto:${c.email}`, label: "Email", ic: "email" },
    c.whatsapp && { href: `https://wa.me/${c.whatsapp}`, label: "WhatsApp", ic: "whatsapp" },
  ].filter(Boolean);
  const socialHTML = socials
    .map((s) => `<li><a href="${esc(s.href)}" ${s.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} aria-label="${s.label}" title="${s.label}">${icon(s.ic)}</a></li>`)
    .join("");
  $("#heroSocials").innerHTML = socialHTML;
  const footerSocials = $("#footerSocials");
  footerSocials.innerHTML = socialHTML;
  footerSocials.classList.add("footer-socials");

  /* ---------------------------------------------------------------
     Tarjeta de código animada (hero)
     --------------------------------------------------------------- */
  // Tecnologías destacadas en la tarjeta (solo las visibles), en este orden
  const visibleNames = new Set(
    [d.lenguajes, d.basesDeDatos, d.frameworks, d.herramientas].flatMap((l) => visibles(l)).map((s) => s.nombre)
  );
  const stack = ["C#", "SQL Server", "React", "Flutter", "Docker", "HTML", "CSS"].filter((n) => visibleNames.has(n)).slice(0, 5);
  // Cada línea = lista de [texto, claseCSS]
  const codeTokens = [
    [["// Program.cs", "tk-c"]],
    [["var ", "tk-k"], ["dev", "tk-p"], [" = ", ""], ["new ", "tk-k"], ["Desarrollador", "tk-t"]],
    [["{", ""]],
    [["    Nombre", "tk-p"], [" = ", ""], [`"${d.nombre}"`, "tk-s"], [",", ""]],
    [["    Rol", "tk-p"], [" = ", ""], [`"${d.titulo}"`, "tk-s"], [",", ""]],
    [["    Stack", "tk-p"], [" = [", ""], ...stack.flatMap((s, i) => [[`"${s}"`, "tk-s"], [i < stack.length - 1 ? ", " : "", ""]]), ["],", ""]],
    [["    Ubicacion", "tk-p"], [" = ", ""], [`"${(d.ubicacion || "").split(",")[0]}"`, "tk-s"]],
    [["};", ""]],
    [["", ""]],
    [["dev", "tk-p"], [".", ""], ["Construir", "tk-m"], ["(", ""], ['"sistemas de gestión"', "tk-s"], [");", ""]],
    [["dev", "tk-p"], [".", ""], ["Construir", "tk-m"], ["(", ""], ['"soluciones web"', "tk-s"], [");", ""]],
    [["Console", "tk-t"], [".", ""], ["WriteLine", "tk-m"], ["(", ""], ['"¿Trabajamos juntos?"', "tk-s"], [");", ""]],
  ];
  const codeEl = $("#codeCard");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderCode = (limit) => {
    let left = limit, html = "";
    for (const line of codeTokens) {
      for (const [text, cls] of line) {
        if (left <= 0) break;
        const part = text.slice(0, left);
        left -= part.length;
        html += cls ? `<span class="${cls}">${esc(part)}</span>` : esc(part);
      }
      if (left <= 0) break;
      html += "\n";
      left -= 1;
    }
    return html;
  };
  const totalChars = codeTokens.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0) + 1, 0);
  if (reduceMotion) {
    codeEl.innerHTML = renderCode(totalChars) + '<span class="caret"></span>';
  } else {
    let i = 0;
    const type = () => {
      i = Math.min(i + 2, totalChars);
      codeEl.innerHTML = renderCode(i) + '<span class="caret"></span>';
      if (i < totalChars) setTimeout(type, 18);
    };
    setTimeout(type, 600);
  }

  /* ---------------------------------------------------------------
     Sobre mí
     --------------------------------------------------------------- */
  $("#avatar").innerHTML = d.foto ? `<img src="${esc(d.foto)}" alt="Foto de ${esc(d.nombre)}" width="72" height="72" />` : esc(initials);
  $("#aboutText").innerHTML = (d.sobreMi || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#goals").innerHTML = (d.objetivos || []).map((o) => `<li>${esc(o)}</li>`).join("");
  $("#knowledge").innerHTML = (d.conocimientos || [])
    .map((k) => `
      <div class="col-sm-6 col-lg-3 reveal">
        <article class="panel feature">
          <div class="feature-icon">${icon(k.icono)}</div>
          <h3>${esc(k.titulo)}</h3>
          <p>${esc(k.texto)}</p>
        </article>
      </div>`)
    .join("");

  /* ---------------------------------------------------------------
     Habilidades
     --------------------------------------------------------------- */
  const groups = [
    { titulo: "Lenguajes", ic: "code", items: visibles(d.lenguajes) },
    { titulo: "Backend y datos", ic: "db", items: visibles(d.basesDeDatos) },
    { titulo: "Frameworks y librerías", ic: "layers", items: visibles(d.frameworks) },
    { titulo: "Herramientas", ic: "tool", items: visibles(d.herramientas) },
    { titulo: "Ofimática, diseño e IA", ic: "file", items: visibles(d.otrasHerramientas) },
  ].filter((g) => g.items.length);
  $("#skills").innerHTML = groups
    .map((g) => `
      <div class="col-md-6 col-lg-4 reveal">
        <article class="panel skill-group h-100">
          <h3>${icon(g.ic)}${esc(g.titulo)}</h3>
          <ul class="skill-list list-unstyled mb-0">
            ${g.items.map((s) => `<li class="skill-item"><span class="d-flex align-items-center"><span class="dotmark"></span>${esc(s.nombre)}</span>${s.nivel ? `<span class="level">${esc(s.nivel)}</span>` : ""}</li>`).join("")}
          </ul>
        </article>
      </div>`)
    .join("");

  /* ---------------------------------------------------------------
     Proyectos (+ filtros por tipo si están completados)
     --------------------------------------------------------------- */
  const projects = d.proyectos || [];
  $("#projects").innerHTML = projects
    .map((p) => {
      const tipo = d.mostrarTipoProyecto ? TIPOS[normTipo(p.tipo)] : null;
      const links = [
        p.github && `<a class="btn btn-outline-electric" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${icon("github", "ico-sm")} Código</a>`,
        p.demo && `<a class="btn btn-electric" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Ver demo ${icon("external", "ico-sm")}</a>`,
      ].filter(Boolean).join("");
      return `
      <div class="${p.destacado ? "col-12" : "col-md-6"} project-col reveal" data-tipo="${tipo ? normTipo(p.tipo) : ""}">
        <article class="project-card${p.destacado ? " project-card--featured" : ""}">
          <div class="project-media">
            ${tipo ? `<span class="project-type ${tipo.cls}">${tipo.label}</span>` : ""}
            ${p.imagen ? `<img src="${esc(p.imagen)}" alt="Vista del proyecto ${esc(p.nombre)}" loading="lazy" width="800" height="500" />` : ""}
          </div>
          <div class="project-body">
            <h3>${esc(p.nombre)}</h3>
            <p>${esc(p.resumen)}</p>
            ${p.detalles && p.detalles.length ? `<ul class="project-features">${p.detalles.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            <ul class="tech-list" aria-label="Tecnologías utilizadas">${(p.tecnologias || []).map((t) => `<li class="tech">${esc(t)}</li>`).join("")}</ul>
            ${links ? `<div class="project-links">${links}</div>` : ""}
          </div>
        </article>
      </div>`;
    })
    .join("");

  const tiposUsados = d.mostrarTipoProyecto ? [...new Set(projects.map((p) => normTipo(p.tipo)).filter((t) => TIPOS[t]))] : [];
  if (tiposUsados.length) {
    const filters = $("#filters");
    filters.classList.remove("d-none");
    filters.innerHTML =
      `<button type="button" class="filter-btn active" data-filter="todos" aria-pressed="true">Todos</button>` +
      tiposUsados.map((t) => `<button type="button" class="filter-btn" data-filter="${t}" aria-pressed="false">${TIPOS[t].label}</button>`).join("");
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", filters).forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
      const f = btn.dataset.filter;
      $$(".project-col").forEach((col) => col.classList.toggle("is-hidden", f !== "todos" && col.dataset.tipo !== f));
    });
  }

  /* ---------------------------------------------------------------
     Experiencia laboral
     --------------------------------------------------------------- */
  if ((d.experiencia || []).length) {
    $("#experience").innerHTML = d.experiencia
      .map((x) => `
      <li class="timeline-item reveal">
        <article class="panel">
          <div class="d-flex flex-wrap justify-content-between gap-2 align-items-start">
            <div>
              <h3 class="edu-title mb-1">${esc(x.puesto)}</h3>
              <p class="edu-inst">${esc(x.empresa)}</p>
            </div>
            ${x.periodo ? `<span class="level">${esc(x.periodo)}</span>` : ""}
          </div>
          ${(x.detalles || []).length ? `<ul class="project-features mt-3 mb-0">${x.detalles.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${(x.tecnologias || []).length ? `<ul class="tech-list mt-3 mb-0">${x.tecnologias.map((t) => `<li class="tech">${esc(t)}</li>`).join("")}</ul>` : ""}
        </article>
      </li>`)
      .join("");
  } else {
    $("#experiencia")?.remove();
    $('#navLinks a[href="#experiencia"]')?.parentElement.remove();
  }

  /* ---------------------------------------------------------------
     Formación e idiomas
     --------------------------------------------------------------- */
  $("#education").innerHTML = (d.formacion || [])
    .map((f) => `
      <li class="timeline-item reveal">
        <article class="panel">
          <h3 class="edu-title">${esc(f.titulo)}</h3>
          ${f.institucion ? `<p class="edu-inst">${esc(f.institucion)}</p>` : ""}
          ${f.estado || f.periodo ? `<div class="edu-meta">${f.estado ? `<span class="level">${esc(f.estado)}</span>` : ""}${f.periodo ? `<span class="level">${esc(f.periodo)}</span>` : ""}</div>` : ""}
        </article>
      </li>`)
    .join("");
  $("#languages").innerHTML = visibles(d.idiomas)
    .map((l) => `<li><strong>${esc(l.idioma)}</strong><span>${esc(l.nivel)}</span></li>`)
    .join("");

  /* ---------------------------------------------------------------
     Contacto: tarjetas
     --------------------------------------------------------------- */
  const waText = encodeURIComponent(`Hola ${d.nombre.split(" ")[0]}, vi tu portfolio y me gustaría contactarte.`);
  const shortUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const cards = [
    c.email && { href: `mailto:${c.email}`, ic: "email", label: "Email", value: c.email },
    c.whatsapp && { href: `https://wa.me/${c.whatsapp}?text=${waText}`, ic: "whatsapp", label: "WhatsApp", value: c.telefono || `+${c.whatsapp}` },
    c.linkedin && { href: c.linkedin, ic: "linkedin", label: "LinkedIn", value: shortUrl(c.linkedin) },
    c.github && { href: c.github, ic: "github", label: "GitHub", value: shortUrl(c.github) },
    c.gitlab && { href: c.gitlab, ic: "gitlab", label: "GitLab", value: shortUrl(c.gitlab) },
    d.ubicacion && { href: "", ic: "location", label: "Ubicación", value: d.ubicacion },
  ].filter(Boolean);
  $("#contactCards").innerHTML = cards
    .map((k) => {
      const inner = `<span class="contact-icon">${icon(k.ic)}</span><span><small>${k.label}</small><strong>${esc(k.value)}</strong></span>`;
      return k.href
        ? `<a class="contact-card" href="${esc(k.href)}" ${k.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${inner}${icon("arrow", "arrow")}</a>`
        : `<div class="contact-card">${inner}</div>`;
    })
    .join("");

  /* ---------------------------------------------------------------
     Contacto: formulario
     - Con endpoint (Formspree / FormSubmit): envío real por fetch.
     - Sin endpoint: abre el cliente de correo con el mensaje armado.
     --------------------------------------------------------------- */
  const form = $("#contactForm");
  const alertBox = $("#formAlert");
  const submitBtn = $("#submitBtn");
  const endpoint = (d.formulario && d.formulario.endpoint) || "";
  $("#formHint").textContent = endpoint ? "Te respondo a la brevedad." : "Se abrirá tu programa de correo para enviar el mensaje.";

  const showAlert = (type, msg) => {
    alertBox.className = `alert alert-${type} mb-0`;
    alertBox.textContent = msg;
  };
  const setLoading = (on) => {
    submitBtn.disabled = on;
    $(".spinner-border", submitBtn).classList.toggle("d-none", !on);
    $(".btn-label", submitBtn).textContent = on ? "Enviando…" : "Enviar mensaje";
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      showAlert("danger", "Revisá los campos marcados.");
      form.querySelector(":invalid")?.focus();
      return;
    }
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // bot detectado

    if (!endpoint) {
      const subject = encodeURIComponent(`Contacto desde el portfolio — ${data.get("nombre")}`);
      const body = encodeURIComponent(
        `${data.get("mensaje")}\n\n— ${data.get("nombre")}${data.get("empresa") ? ` (${data.get("empresa")})` : ""}\n${data.get("email")}`
      );
      window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
      showAlert("info", "Se abrió tu programa de correo con el mensaje listo para enviar.");
      return;
    }

    setLoading(true);
    try {
      data.append("_subject", `Nuevo mensaje desde el portfolio — ${data.get("nombre")}`);
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      form.classList.remove("was-validated");
      showAlert("success", "¡Gracias! Tu mensaje fue enviado. Te respondo a la brevedad.");
    } catch (err) {
      console.error(err);
      showAlert("danger", `No se pudo enviar el mensaje. Escribime directamente a ${c.email}.`);
    } finally {
      setLoading(false);
    }
  });

  /* ---------------------------------------------------------------
     Navegación: fondo al hacer scroll y cierre del menú en celular
     --------------------------------------------------------------- */
  const nav = $("#mainNav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const collapseEl = $("#navLinks");
  $$("#navLinks .nav-link, #navLinks .btn").forEach((a) =>
    a.addEventListener("click", () => {
      if (collapseEl.classList.contains("show") && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
    })
  );

  /* ---------------------------------------------------------------
     Animación de aparición al hacer scroll
     --------------------------------------------------------------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );
    reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 80}ms`; io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Scrollspy de Bootstrap: refrescar tras generar el contenido dinámico
  if (window.bootstrap) bootstrap.ScrollSpy.getOrCreateInstance(document.body, { target: "#mainNav", offset: 90 }).refresh();

  $("#year").textContent = new Date().getFullYear();
})();
