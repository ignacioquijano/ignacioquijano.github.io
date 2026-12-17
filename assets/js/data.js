/* =====================================================================
   DATOS DEL CV Y DEL PORTFOLIO — Ignacio Quijano
   ---------------------------------------------------------------------
   Este archivo alimenta DOS cosas a la vez:
     1. La web (index.html)
     2. El CV en PDF (cv.html -> assets/docs/CV-Ignacio-Quijano.pdf)

   Después de editarlo, regenerá el PDF con doble clic en:
     tools\generar-cv.bat

   Reglas:
   - Lo marcado con  // COMPLETAR  son datos que faltan.
   - Si un campo queda vacío (""), no se muestra.
   - Los elementos con  mostrar: false  están ocultos en la web y en el PDF
     hasta que confirmes que los sabés y les pongas un nivel real.
   ===================================================================== */

const CV = {
  /* ---------- Identidad ---------- */
  nombre: "Ignacio Quijano",
  titulo: "Desarrollador de Software Junior",
  especialidad: "C# · SQL Server · React · Flutter",
  frase: "Desarrollo sistemas de gestión, soluciones web y apps móviles que resuelven problemas reales de negocio.",
  ubicacion: "Glew, Buenos Aires, Argentina",
  disponibilidad: "Disponible para incorporarme a un equipo", // o "" para ocultar
  foto: "", // ej: "assets/img/foto.jpg" (cuadrada, 600x600). Vacío = iniciales.

  // URL pública de la web una vez publicada (para SEO y redes). COMPLETAR
  urlSitio: "https://ignacioquijano.github.io/",

  /* ---------- Contacto (COMPLETAR) ---------- */
  contacto: {
    email: "ignacioquijano4@gmail.com",
    telefono: "+54 9 11 3287-9396", // así se muestra
    whatsapp: "5491132879396", // solo números: 549 + área sin 0 + número sin 15
    linkedin: "https://www.linkedin.com/in/ignacio-quijano-78345030b",
    github: "https://github.com/ignacioquijano",
    gitlab: "", // opcional
  },

  /* ---------- Formulario de contacto ----------
     Elegí UNA opción (instrucciones detalladas en README.md):
     A) Formspree: creá un formulario gratis en https://formspree.io y pegá
        la URL, ej: "https://formspree.io/f/abcdwxyz"
     B) FormSubmit: "https://formsubmit.co/ajax/TU-EMAIL" (el primer envío
        te llega un mail para activarlo).
     Si queda vacío, el botón abre el cliente de correo con el mensaje armado. */
  formulario: {
    endpoint: "https://formsubmit.co/ajax/ignacioquijano4@gmail.com",
  },

  /* ---------- Perfil ---------- */
  // Texto corto que va en el CV en PDF (4–5 líneas).
  perfil:
    "Técnico Superior en Análisis, Desarrollo y Programación de Aplicaciones, con experiencia en sistemas de gestión, aplicaciones web y móviles. Trabajo con C# y SQL Server, React, Node.js, Firebase y Flutter, y desarrollé soluciones para clientes reales. Hace 2 años soy profesor de robótica, electrónica e informática, lo que me da facilidad para explicar temas técnicos y trabajar en equipo. Busco sumarme a un equipo de desarrollo.",

  // Párrafos de la sección "Sobre mí" de la web.
  sobreMi: [
    "Soy desarrollador de software con formación en la Tecnicatura Superior en Análisis, Desarrollo y Programación de Aplicaciones. Me enfoco en construir software útil para negocios: sistemas que ordenan las ventas, controlan el stock y simplifican el trabajo diario.",
    "Desarrollé aplicaciones de escritorio en C# con Windows Forms y SQL Server, con módulos ABM, control de stock y generación de comprobantes y reportes en PDF. También desarrollo tiendas online y paneles administrativos para gestionar productos, precios y pedidos.",
    "Además trabajo con React y Angular para interfaces web, Node.js en el backend, Flutter para aplicaciones móviles multiplataforma, Supabase y Firebase como backend en la nube, y Docker para contenedores.",
    "Actualmente trabajo como profesor de robótica, electrónica e informática en el Colegio San José de San Vicente. La docencia me enseñó a explicar temas técnicos de forma clara, a organizarme y a trabajar con personas.",
    "Mi formación secundaria en Economía y Contabilidad me da una base para entender cómo funciona un negocio por dentro, algo que aplico al diseñar sistemas de gestión.",
  ],
  // ↑ REVISAR: podés aclarar "estudiante avanzado de..." o "Técnico Superior en..." según tu situación.

  objetivos: [
    "Incorporarme a un equipo de desarrollo de software como desarrollador junior.",
    "Trabajar con buenas prácticas, control de versiones y revisión de código.",
    "Seguir profundizando en .NET, React, Flutter y servicios en la nube.",
  ],

  /* ---------- Áreas de conocimiento (confirmadas) ----------
     texto: se muestra en la web · cv: versión corta para el PDF */
  conocimientos: [
    { icono: "desktop", titulo: "Aplicaciones de escritorio", texto: "Desarrollo en C# con Windows Forms: formularios, validaciones y lógica de negocio.", cv: "Aplicaciones de escritorio en C# con Windows Forms." },
    { icono: "db", titulo: "Bases de datos relacionales", texto: "Diseño de tablas y relaciones, consultas SQL y conexión de aplicaciones a SQL Server.", cv: "Diseño de bases de datos relacionales y consultas SQL sobre SQL Server." },
    { icono: "grid", titulo: "Sistemas ABM y de gestión", enCV: false, texto: "Altas, bajas y modificaciones de artículos, clientes y proveedores. Control de stock.", cv: "Sistemas ABM y de gestión: artículos, clientes, proveedores y control de stock." },
    { icono: "file", titulo: "Comprobantes y reportes PDF", enCV: false, texto: "Generación de comprobantes de venta y reportes en PDF desde la aplicación.", cv: "Generación de comprobantes de venta y reportes en PDF." },
    { icono: "web", titulo: "Desarrollo web", texto: "Interfaces responsive con React, Angular, HTML, CSS y Bootstrap.", cv: "Desarrollo web responsive con React, Angular, HTML, CSS y Bootstrap; apps móviles con Flutter." },
    { icono: "mobile", titulo: "Apps móviles", enCV: false, texto: "Aplicaciones multiplataforma con Flutter.", cv: "Aplicaciones móviles multiplataforma con Flutter." },
    { icono: "cloud", titulo: "Backend, nube y Docker", texto: "Backend con Node.js, servicios con Supabase y Firebase, y contenedores con Docker.", cv: "Backend con Node.js, Supabase y Firebase; contenedores con Docker." },
    { icono: "cart", titulo: "E-commerce", enCV: false, texto: "Tiendas online con carrito de compras, panel administrativo y pedidos por WhatsApp.", cv: "E-commerce: carrito de compras, panel administrativo y pedidos por WhatsApp." },
  ],

  /* ---------- Habilidades técnicas ----------
     nivel: "Básico" | "Intermedio" | "Avanzado" | "" (vacío = no muestra nivel)
     mostrar: false = oculto hasta que lo confirmes. */
  lenguajes: [
    { nombre: "C#", nivel: "", mostrar: true },
    { nombre: "SQL", nivel: "", mostrar: true },
    { nombre: "HTML", nivel: "", mostrar: true },
    { nombre: "CSS", nivel: "", mostrar: true },
    { nombre: "JavaScript", nivel: "", mostrar: true }, // activado porque usás React — poné tu nivel real
    { nombre: "Dart", nivel: "", mostrar: true }, // activado porque usás Flutter — poné tu nivel real
    { nombre: "PHP", nivel: "", mostrar: false }, // COMPLETAR
  ],
  basesDeDatos: [ // backend, bases de datos y servicios en la nube
    { nombre: "Node.js", nivel: "", mostrar: true },
    { nombre: "SQL Server", nivel: "", mostrar: true },
    { nombre: "Supabase", nivel: "", mostrar: true },
    { nombre: "Firebase", nivel: "", mostrar: true },
    { nombre: "MySQL", nivel: "", mostrar: false }, // COMPLETAR
  ],
  frameworks: [
    { nombre: "React", nivel: "", mostrar: true },
    { nombre: "Angular", nivel: "", mostrar: true },
    { nombre: "Flutter", nivel: "", mostrar: true },
    { nombre: "Windows Forms (.NET)", nivel: "", mostrar: true },
    { nombre: "Tailwind CSS", nivel: "", mostrar: true },
    { nombre: "Bootstrap", nivel: "", mostrar: true },
  ],
  herramientas: [
    { nombre: "Docker", nivel: "", mostrar: true },
    { nombre: "Visual Studio", nivel: "", mostrar: true },
    { nombre: "Visual Studio Code", nivel: "", mostrar: true },
    { nombre: "Git y GitHub", nivel: "", mostrar: true },
    { nombre: "Vite", nivel: "", mostrar: true },
    { nombre: "Vercel", nivel: "", mostrar: true },
    { nombre: "GitLab", nivel: "", mostrar: false }, // COMPLETAR
  ],

  /* ---------- Experiencia laboral ----------
     periodo: ej "Mar 2024 – Actualidad" — COMPLETAR con mes y año de inicio */
  experiencia: [
    {
      puesto: "Desarrollador Web Freelance",
      empresa: "MYN Tecnología",
      periodo: "", // COMPLETAR: ej "2025 – Actualidad"
      detalles: [
        "Desarrollo de la tienda online con catálogo, pedidos por WhatsApp y panel de administración de productos, combos y pedidos.",
        "Desarrollo del sistema de control de ventas: registro con IMEI, garantías, cuotas con alertas de atraso y resumen de caja.",
      ],
      detallesCV: ["Desarrollo de la tienda online y del sistema de control de ventas del negocio (React, Node.js, Firebase)."],
      tecnologias: ["React", "Node.js", "Firebase", "Tailwind CSS", "Vercel"],
    },
    {
      puesto: "Profesor de Robótica, Electrónica e Informática",
      empresa: "Colegio San José — San Vicente",
      periodo: "2024 – Actualidad", // 2 años (ajustá el mes si querés: ej "Mar 2024 – Actualidad")
      detalles: [
        "Robótica y electrónica con Arduino (placa UNO), con programación por bloques en la plataforma RobotEducaBot.",
        "Informática: Microsoft Excel de nivel inicial a avanzado y Microsoft Word.",
        "Diseño gráfico con Canva: creación de flyers y piezas visuales.",
      ],
      detallesCV: ["Arduino UNO y programación por bloques (RobotEducaBot); Excel inicial a avanzado, Word y flyers en Canva."],
      tecnologias: ["Arduino", "Programación por bloques", "Excel", "Word", "Canva"],
    },
  ],

  // Ofimática, diseño e IA (se muestran aparte de las herramientas de desarrollo)
  otrasHerramientas: [
    { nombre: "Microsoft Excel (avanzado)", nivel: "", mostrar: true },
    { nombre: "Microsoft Word", nivel: "", mostrar: true },
    { nombre: "Canva", nivel: "", mostrar: true },
    { nombre: "ChatGPT", nivel: "", mostrar: true },
    { nombre: "Gemini", nivel: "", mostrar: true },
    { nombre: "Claude", nivel: "", mostrar: true },
  ],

  /* ---------- Formación ----------
     estado: "En curso" | "Finalizado" | "" — COMPLETAR
     periodo: ej "2022 – 2025" — COMPLETAR */
  formacion: [
    {
      titulo: "Licenciatura en Nuevas Tecnologías Digitales",
      institucion: "", // COMPLETAR (opcional): universidad / instituto
      estado: "A iniciar",
      periodo: "2027",
    },
    {
      titulo: "Tecnicatura Superior en Análisis, Desarrollo y Programación de Aplicaciones",
      institucion: "Instituto Superior San Vicente",
      estado: "Finalizada",
      periodo: "2025",
    },
    {
      titulo: "Bachiller en Economía y Contabilidad",
      institucion: "Nuevo Colegio Glew",
      estado: "", // COMPLETAR
      periodo: "", // COMPLETAR
    },
  ],

  // Mostrar la etiqueta Personal / Cliente / Académico en la web y el CV
  mostrarTipoProyecto: false,

  /* ---------- Proyectos ----------
     tipo: "personal" | "academico" | "cliente"  — COMPLETAR en cada uno.
           (vacío = no muestra etiqueta; cuando completes al menos uno,
            aparecen los filtros en la web)
     imagen: reemplazá la ilustración por una captura real (assets/img/proyectos/)
     github / demo: links (vacío = no se muestra el botón)
     destacado: true = tarjeta grande a todo el ancho en la web (usalo en uno solo)
     enCV: false = se muestra en la web pero no en el PDF (para que entre en una hoja) */
  proyectos: [
    {
      nombre: "Pedidos Sur",
      tipo: "personal",
      destacado: true,
      resumen: "Aplicación de pedidos con app móvil multiplataforma desarrollada en Flutter y versión web en React.",
      cv: "App de pedidos multiplataforma en Flutter, con versión web en React.", // versión corta para el PDF
      detalles: [
        "App móvil multiplataforma (Android / iOS) con Flutter.",
        "Versión web desarrollada con React.",
        // COMPLETAR: agregá 1 o 2 funciones concretas (ej: qué hace el usuario, qué backend usa)
      ],
      tecnologias: ["Flutter", "Dart", "React"], // COMPLETAR: sumá el backend (¿Supabase? ¿Firebase?)
      imagen: "assets/img/proyectos/pedidos-sur.svg", // ilustración: reemplazala por una captura real
      github: "", // repositorio privado — si lo hacés público, pegá el link
      demo: "", // COMPLETAR: link a la web o a la app publicada
    },
    {
      nombre: "MYN Tecnología — Tienda online y panel de administración",
      nombreCV: "MYN Tecnología — Tienda online y panel admin", // nombre corto para el PDF
      tipo: "cliente",
      resumen: "Sitio de venta de accesorios tecnológicos con catálogo público, pedidos por WhatsApp y panel de administración para gestionar productos, combos y pedidos.",
      cv: "Tienda online con catálogo, pedidos por WhatsApp y panel de administración de productos, combos y pedidos.", // versión corta para el PDF
      detalles: [
        "Catálogo público con categorías, ofertas y combos.",
        "Panel de administración con inicio de sesión (Firebase Auth).",
        "Productos, combos y pedidos guardados en Firestore.",
        "Pedidos y consultas por WhatsApp. Publicado en Vercel.",
      ],
      tecnologias: ["React", "Vite", "Tailwind CSS", "Firebase"],
      imagen: "assets/img/proyectos/myn-tech.png",
      github: "https://github.com/ignacioquijano/myn_tech_web_official",
      demo: "", // oculto a pedido; para volver a mostrarlo: "https://myntechwebofficial.vercel.app"
    },
    {
      nombre: "MYN Tech — Control de ventas, cuotas y garantías",
      tipo: "cliente",
      resumen: "Sistema de gestión para un comercio de equipos: registro de ventas con IMEI, seguimiento de garantías, ventas en cuotas con control de pagos y resumen de caja.",
      cv: "Gestión de ventas con IMEI, garantías, cuotas con alertas de atraso y resumen de caja.", // versión corta para el PDF
      detalles: [
        "Búsqueda de clientes por DNI con sus compras activas.",
        "Ventas con IMEI y seguimiento de garantías vigentes.",
        "Cuotas: cobros, saldo pendiente y alertas de atraso.",
        "Caja por período (cobrado, vendido, intereses) y avisos por WhatsApp.",
      ],
      tecnologias: ["React", "Node.js", "Firebase"],
      imagen: "assets/img/proyectos/control-ventas-myn.png",
      github: "", // COMPLETAR (si es público)
      demo: "",
    },
    {
      nombre: "Sistema de Gestión de Ventas",
      tipo: "academico",
      resumen: "Aplicación de escritorio para registrar ventas y administrar artículos, clientes y proveedores, con emisión de comprobantes en PDF.",
      cv: "App de escritorio para ventas, ABM de artículos, clientes y proveedores, y comprobantes en PDF.", // versión corta para el PDF
      detalles: [
        "ABM de artículos, clientes y proveedores.",
        "Registro de ventas con actualización de stock.",
        "Generación de comprobantes y reportes en PDF.",
        "Base de datos relacional en SQL Server.",
      ],
      tecnologias: ["C#", "Windows Forms", "SQL Server"],
      imagen: "assets/img/proyectos/ventas.svg",
      github: "", // COMPLETAR
      demo: "",
    },
    {
      nombre: "Sistema de Stock e Inventario", enCV: false,
      tipo: "academico",
      resumen: "Control de inventario con altas, bajas y modificaciones de productos y seguimiento del stock disponible.",
      cv: "Control de inventario: ABM de productos y seguimiento del stock disponible.", // versión corta para el PDF
      detalles: [
        "Gestión de productos y categorías.",
        "Control de stock y movimientos de mercadería.",
        "Consultas y reportes sobre SQL Server.",
      ],
      tecnologias: ["C#", "Windows Forms", "SQL Server"],
      imagen: "assets/img/proyectos/stock.svg",
      github: "", // COMPLETAR
      demo: "",
    },
    {
      nombre: "Tienda Online con Pedidos por WhatsApp",
      enCV: false, // solo en la web (en el CV ya la representa MYN Tecnología)
      tipo: "", // COMPLETAR
      resumen: "E-commerce responsive con catálogo de productos y carrito de compras que envía el pedido armado por WhatsApp.",
      cv: "E-commerce responsive con carrito de compras y envío del pedido por WhatsApp.", // versión corta para el PDF
      detalles: [
        "Catálogo de productos y carrito de compras.",
        "Envío del pedido completo por WhatsApp.",
        "Diseño responsive para celular y computadora.",
      ],
      tecnologias: ["HTML", "CSS", "Bootstrap"], // COMPLETAR: agregá JavaScript/PHP/MySQL si los usaste
      imagen: "assets/img/proyectos/tienda.svg",
      github: "", // COMPLETAR
      demo: "", // COMPLETAR: link a la tienda publicada
    },
  ],

  /* ---------- Idiomas ---------- */
  idiomas: [
    { idioma: "Español", nivel: "Nativo", mostrar: true },
    { idioma: "Inglés", nivel: "Básico", mostrar: true },
  ],
};
