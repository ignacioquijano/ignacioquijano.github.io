# Portfolio + CV — Ignacio Quijano

Web personal de presentación profesional y CV en PDF, con una identidad visual en común (negro, gris oscuro y azul eléctrico).

- **Web:** HTML5, CSS3, JavaScript y Bootstrap 5. Es responsive y no necesita servidor ni instalación.
- **CV:** PDF en A4, de una página, compatible con sistemas ATS y descargable desde la web.
- **Una sola fuente de datos:** todo el contenido está en `assets/js/data.js`. Si lo cambiás ahí, se actualizan la web y el CV.

---

## 📁 Estructura

```
mi cv/
├── index.html                  ← La web (portfolio)
├── cv.html                     ← El CV en HTML (de acá sale el PDF)
├── robots.txt
├── README.md
├── assets/
│   ├── css/
│   │   ├── styles.css          ← Estilos de la web
│   │   └── cv.css              ← Estilos del CV (A4)
│   ├── js/
│   │   ├── data.js             ← ✏️ TUS DATOS (lo único que tenés que editar)
│   │   ├── main.js             ← Lógica de la web
│   │   └── cv.js               ← Arma el CV desde data.js
│   ├── img/
│   │   ├── favicon.svg
│   │   ├── og-image.png        ← Imagen que se ve al compartir el link
│   │   └── proyectos/          ← Imágenes de los proyectos
│   ├── docs/
│   │   └── CV-Ignacio-Quijano.pdf   ← El CV listo para enviar
│   └── vendor/bootstrap/       ← Bootstrap 5.3.3 (local, sin depender de internet)
└── tools/
    ├── generar-cv.bat          ← Doble clic = regenera el PDF
    └── generar-cv.ps1
```

---

## ✅ 1. Completar tus datos (lo primero)

Abrí `assets/js/data.js` con Visual Studio Code y buscá la palabra **`COMPLETAR`**. Lo que falta:

| Dato | Dónde |
|---|---|
| Email, teléfono, WhatsApp, LinkedIn, GitHub | `contacto` |
| Estado y años de cada estudio (En curso / Finalizado) | `formacion` |
| Tipo de cada proyecto: `personal`, `academico` o `cliente` | `proyectos[].tipo` |
| Links a GitHub o demo de cada proyecto | `proyectos[].github` / `demo` |
| Tecnologías reales de la tienda y del panel admin | `proyectos[].tecnologias` |
| PHP, MySQL, Git, GitLab (hoy **ocultos**) | `lenguajes`, `basesDeDatos`, `herramientas` |
| Nivel real de cada tecnología (opcional) | campo `nivel` |
| Nivel de inglés (hoy **oculto**) | `idiomas` |
| Foto (opcional) | `foto` |

**Habilidades ocultas:** las que tienen `mostrar: false` no aparecen ni en la web ni en el CV. Si las sabés, cambiá a `mostrar: true` y poné un nivel **real** en `nivel` (`"Básico"`, `"Intermedio"` o `"Avanzado"`).

**Tipo de proyecto:** cuando completes el `tipo` de al menos un proyecto, en la web aparecen etiquetas de color y botones para filtrar (Personal / Académico / Cliente), y en el CV se agrega al lado del nombre.

**Imágenes de proyectos:** las de `assets/img/proyectos/` son ilustraciones de referencia. Reemplazalas por **capturas reales** de tus sistemas (formato 16:10, por ejemplo 1280×800, en PNG o JPG) y actualizá la ruta en `imagen`.

---

## 📄 2. Regenerar el CV en PDF

Cada vez que cambies `data.js`:

1. Entrá a la carpeta `tools`.
2. Hacé doble clic en **`generar-cv.bat`**.
3. Se actualiza `assets/docs/CV-Ignacio-Quijano.pdf`. Ese mismo archivo es el que se descarga desde la web.

Usa Microsoft Edge (que viene con Windows) o Google Chrome. Si no funciona, abrí `cv.html` en el navegador, tocá **Imprimir / Guardar PDF** y elegí *Guardar como PDF* con tamaño **A4**, márgenes **Ninguno** y *Gráficos de fondo* activado.

> El PDF tiene texto real y seleccionable, en una columna y en orden de lectura, que es lo que necesitan los sistemas ATS.

---

## 💻 3. Ver la web en tu computadora (Windows)

**Opción A — la más simple:** doble clic en `index.html`. Se abre en el navegador y funciona todo, salvo el envío real del formulario (ver punto 4).

**Opción B — con Visual Studio Code (recomendada para trabajar):**
1. Instalá la extensión **Live Server** (de Ritwick Dey).
2. Abrí la carpeta `mi cv` en VS Code.
3. Clic derecho sobre `index.html` → **Open with Live Server**.
4. Cada vez que guardás un cambio, la página se recarga sola.

**Opción C — con Python (si lo tenés instalado):**
```powershell
cd "C:\Programacion_Aplicaciones_Down\Proyectos o Sistemas (Mios)\Proyecto subidos\mi cv"
python -m http.server 8000
```
Después abrí <http://localhost:8000>.

---

## ✉️ 4. Configurar el formulario de contacto

Si no configurás nada, el botón **Enviar mensaje** abre el programa de correo de quien escribe, con el mensaje ya armado. Para que los mensajes te lleguen directo a tu casilla, elegí **una** de estas opciones:

### Opción A — Formspree (recomendada)
1. Creá una cuenta gratis en <https://formspree.io> (el plan gratis incluye 50 mensajes por mes).
2. **New Form** → ponele un nombre → copiá la URL que te da (por ejemplo `https://formspree.io/f/abcdwxyz`).
3. En `data.js` pegala en:
   ```js
   formulario: { endpoint: "https://formspree.io/f/abcdwxyz" },
   ```

### Opción B — FormSubmit (sin registrarte)
1. En `data.js` poné:
   ```js
   formulario: { endpoint: "https://formsubmit.co/ajax/TU-EMAIL@gmail.com" },
   ```
2. Mandate un mensaje de prueba desde la web **ya publicada**. Te llega un mail para **activar** el formulario. Hacé clic en el enlace y listo.

El formulario ya incluye validación de campos y un campo oculto anti-spam.

---

## 🌐 5. Publicar gratis en Internet

### Opción A — GitHub Pages (recomendada: suma a tu perfil de GitHub)
1. Creá una cuenta en <https://github.com> si no tenés.
2. Creá un repositorio **público** llamado exactamente `TU-USUARIO.github.io`.
3. En la carpeta del proyecto, abrí una terminal y ejecutá:
   ```powershell
   git init
   git add .
   git commit -m "Portfolio y CV"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-USUARIO.github.io.git
   git push -u origin main
   ```
4. En GitHub, entrá al repositorio → **Settings → Pages** → *Source*: `Deploy from a branch` → *Branch*: `main` / `root` → **Save**.
5. En 1 o 2 minutos la web queda online en `https://TU-USUARIO.github.io`.

### Opción B — Netlify Drop (en 1 minuto, sin Git)
1. Entrá a <https://app.netlify.com/drop>.
2. Arrastrá la carpeta `mi cv` completa.
3. Te da una URL al instante. Si creás una cuenta gratis, podés cambiarla por algo como `ignacio-quijano.netlify.app`.

### Después de publicar (importante para SEO y redes)
1. En `data.js`, completá `urlSitio` con tu URL. Así aparece en el CV.
2. En `index.html`:
   - Descomentá la línea `<link rel="canonical" ...>` y poné tu URL.
   - En `og:image` y `twitter:image`, poné la URL **completa** de la imagen, por ejemplo `https://TU-USUARIO.github.io/assets/img/og-image.png`. LinkedIn y WhatsApp necesitan la dirección completa para mostrar la vista previa.
3. Regenerá el PDF (`tools/generar-cv.bat`) y volvé a subir los cambios (`git add . && git commit -m "..." && git push`).
4. Probá cómo se ve el link en <https://www.linkedin.com/post-inspector/>.

---

## 🚀 6. Recomendaciones para GitHub, LinkedIn y tu búsqueda

### GitHub (es tu portfolio técnico)
- **Subí cada proyecto a su propio repositorio**, con nombres claros (`sistema-gestion-ventas`, `control-stock-winforms`).
- **Escribí un README en cada proyecto** con qué hace, capturas de pantalla, tecnologías y cómo ejecutarlo. Incluí el script `.sql` para crear la base de datos.
- **Nunca subas contraseñas ni cadenas de conexión reales.** Usá un archivo de ejemplo (`App.config.example`) y agregá el real al `.gitignore`.
- **Creá un README de perfil:** es un repositorio con tu mismo nombre de usuario y se muestra en tu página de GitHub. Hacé una presentación breve y poné el link al portfolio.
- **Fijá (*Pin*)** tus 4 a 6 mejores repositorios en el perfil.
- Hacé commits con mensajes descriptivos y frecuentes: los reclutadores técnicos miran la actividad.

### LinkedIn
- **Titular:** `Desarrollador de Software Junior | C# · SQL Server · Desarrollo Web`.
- **Acerca de:** podés reutilizar el texto de *Perfil profesional* del CV.
- **Destacados:** agregá el link al portfolio y el PDF del CV.
- **Proyectos:** cargá los mismos 4 proyectos, con links a GitHub.
- **Formación:** cargá la Tecnicatura con su estado real.
- Activá **"Open to Work"** (podés hacerlo visible solo para reclutadores).
- Personalizá tu URL: `linkedin.com/in/ignacio-quijano`.

### Otros servicios útiles
- **Portales de empleo IT de Argentina:** Get on Board, Computrabajo, Bumeran, ZonaJobs y LinkedIn Jobs.
- **Email profesional:** usá uno con tu nombre (por ejemplo `ignacio.quijano@...`).
- **Proyecto con demo online:** la tienda online podés publicarla gratis igual que este portfolio (GitHub Pages o Netlify), así los reclutadores la pueden probar.

### Antes de enviar el CV
- [ ] Completé todos los `COMPLETAR` de `data.js`.
- [ ] Regeneré el PDF y lo revisé (que entre en una página).
- [ ] Los links de LinkedIn y GitHub funcionan.
- [ ] Los repositorios que figuran en el CV tienen README.
- [ ] Probé el formulario de contacto ya publicado.
- [ ] Revisé la ortografía.

---

## 🛠️ Notas técnicas

- **Bootstrap 5.3.3** se incluye en local (`assets/vendor`). Se usa para la grilla, la navegación con menú colapsable, el *scrollspy* y la validación de formularios.
- **Accesibilidad:** enlace "Saltar al contenido", etiquetas en todos los campos, foco visible, contraste alto, `aria-*` en navegación y formulario, y respeto de `prefers-reduced-motion`.
- **SEO:** título y descripción, Open Graph y Twitter Cards, datos estructurados `schema.org/Person` y `robots.txt`.
- **Rendimiento:** sin frameworks pesados, imágenes SVG livianas con `loading="lazy"`, scripts con `defer` y fuentes con `display=swap`.
- **Seguridad:** todo el texto de `data.js` se escapa antes de insertarse en la página, y los enlaces externos usan `rel="noopener noreferrer"`.
