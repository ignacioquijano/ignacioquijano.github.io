/* =====================================================================
   cv.js — Arma el CV (cv.html) a partir de data.js
   Diseño de una columna con texto real: compatible con sistemas ATS.
   ===================================================================== */
(function () {
  "use strict";

  const d = typeof CV !== "undefined" ? CV : null;
  const root = document.getElementById("cv");
  if (!d || !root) return;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const visibles = (list) => (list || []).filter((x) => x && x.mostrar !== false);
  const shortUrl = (u) => String(u || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const TIPOS = { personal: "Personal", academico: "Académico", cliente: "Cliente" };
  const normTipo = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const c = d.contacto || {};

  /** Lista de habilidades "C# · SQL (Intermedio) · ..." */
  const skillLine = (list) => visibles(list).map((s) => esc(s.nombre) + (s.nivel ? ` (${esc(s.nivel)})` : "")).join(" · ");

  /* ---------- Encabezado + contacto ---------- */
  const contactItems = [
    d.ubicacion && `<li>${esc(d.ubicacion)}</li>`,
    c.email && `<li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`,
    c.telefono && `<li><a href="https://wa.me/${esc(c.whatsapp || "")}">${esc(c.telefono)}</a></li>`,
    c.linkedin && `<li><a href="${esc(c.linkedin)}">${esc(shortUrl(c.linkedin))}</a></li>`,
    c.github && `<li><a href="${esc(c.github)}">${esc(shortUrl(c.github))}</a></li>`,
    c.gitlab && `<li><a href="${esc(c.gitlab)}">${esc(shortUrl(c.gitlab))}</a></li>`,
  ].filter(Boolean).join("");

  const section = (title, body) => (body ? `<section class="cv-section"><h2>${title}</h2>${body}</section>` : "");

  /* ---------- Habilidades ---------- */
  const lenguajes = skillLine(d.lenguajes);
  const frameworks = skillLine(d.frameworks);
  const datos = skillLine(d.basesDeDatos);
  const herramientas = skillLine(d.herramientas);
  const otras = skillLine(d.otrasHerramientas);

  /* ---------- Experiencia ---------- */
  const experiencia = (d.experiencia || [])
    .map((x) => `
      <article class="project">
        <div class="row-head">
          <h3>${esc(x.puesto)} <span class="kind">— ${esc(x.empresa)}</span></h3>
          ${x.periodo ? `<span class="meta">${esc(x.periodo)}</span>` : ""}
        </div>
        ${(x.detallesCV || x.detalles || []).length ? `<ul class="bullets sub">${(x.detallesCV || x.detalles).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      </article>`)
    .join("");

  /* ---------- Proyectos ---------- */
  const proyectos = (d.proyectos || [])
    .filter((p) => p.enCV !== false)
    .map((p) => {
      const tipo = d.mostrarTipoProyecto ? TIPOS[normTipo(p.tipo)] : null;
      // En el PDF se muestra un solo link: la demo si existe, si no el repositorio
      const link = p.demo || p.github;
      const links = link ? `<a href="${esc(link)}">${esc(shortUrl(link))}</a>` : "";
      return `
      <article class="project">
        <div class="row-head">
          <h3>${esc(p.nombreCV || p.nombre)}${tipo ? ` <span class="kind">— ${tipo}</span>` : ""}</h3>
          <span class="meta">${(p.tecnologias || []).map(esc).join(" · ")}</span>
        </div>
        <p>${esc(p.cv || p.resumen)}${links ? ` <span class="links">— ${links}</span>` : ""}</p>
      </article>`;
    })
    .join("");

  /* ---------- Formación ---------- */
  const formacion = (d.formacion || [])
    .map((f) => {
      const meta = [f.estado, f.periodo].filter(Boolean).map(esc).join(" · ");
      return `
      <article class="edu">
        <div class="row-head">
          <h3>${esc(f.titulo)}</h3>
          ${meta ? `<span class="meta">${meta}</span>` : ""}
        </div>
        ${f.institucion ? `<p>${esc(f.institucion)}</p>` : ""}
      </article>`;
    })
    .join("");

  const idiomas = visibles(d.idiomas).map((l) => `${esc(l.idioma)}: ${esc(l.nivel)}`).join(" · ");

  /* ---------- Documento ---------- */
  root.innerHTML = `
    <header class="cv-header">
      <div class="cv-id">
        <h1>${esc(d.nombre)}</h1>
        <p class="cv-title">${esc(d.titulo)}</p>
        ${d.especialidad ? `<p class="cv-spec">${esc(d.especialidad)}</p>` : ""}
        ${d.urlSitio ? `<p class="cv-web">Portfolio: <a href="${esc(d.urlSitio)}">${esc(shortUrl(d.urlSitio))}</a></p>` : ""}
      </div>
      <section class="cv-contact" aria-label="Datos de contacto">
        <h2 class="sr-only">Datos de contacto</h2>
        <ul>${contactItems}</ul>
      </section>
    </header>

    ${section("Perfil profesional", `<p>${esc(d.perfil)}</p>`)}

    ${section("Experiencia", experiencia)}

    ${section(
      "Conocimientos técnicos",
      `<ul class="bullets">${(d.conocimientos || []).filter((k) => k.enCV !== false).map((k) => `<li>${esc(k.cv || `${k.titulo}: ${k.texto}`)}</li>`).join("")}</ul>`
    )}

    ${section(
      "Tecnologías, herramientas e idiomas",
      `<dl class="skills">
        ${lenguajes ? `<dt>Lenguajes de programación:</dt><dd>${lenguajes}</dd>` : ""}
        ${frameworks ? `<dt>Frameworks:</dt><dd>${frameworks}</dd>` : ""}
        ${datos ? `<dt>Backend y datos:</dt><dd>${datos}</dd>` : ""}
        ${herramientas ? `<dt>Herramientas:</dt><dd>${herramientas}</dd>` : ""}
        ${otras ? `<dt>Ofimática, diseño e IA:</dt><dd>${otras}</dd>` : ""}
        ${idiomas ? `<dt>Idiomas:</dt><dd>${idiomas}</dd>` : ""}
      </dl>`
    )}

    ${section("Proyectos desarrollados", proyectos)}
    ${section("Formación académica", formacion)}
  `;

  document.title = `CV — ${d.nombre} — ${d.titulo}`;
})();
