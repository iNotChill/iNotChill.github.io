/* =====================================================
   Portafolio — Omar Rodrigo
   1. Traducciones ES/EN
   2. Menú móvil + navbar
   3. Enlace activo según la sección visible
   4. Animación de aparición (reveal)
   5. Hora local de Lima en el footer
   ===================================================== */

/* =====================================================
   1. Traducciones
   Cada clave corresponde a un data-i18n en el HTML.
   Editá los textos acá: el HTML se actualiza solo.
   ===================================================== */
const translations = {
  es: {
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.certs": "Certificaciones",
    "nav.contact": "Contacto",

    "hero.badge": "Lima, Perú — disponible para prácticas",
    "hero.description":
      "Estudio Ingeniería de Sistemas de Información en la UPC y disfruto hacerles preguntas a los datos hasta que me cuentan algo útil. Me interesan las finanzas, la banca digital y, siempre, la música.",
    "hero.cta": "Ver proyectos",
    "hero.cv": "Descargar CV",
    "hero.caption": "este soy yo, 8.º ciclo",

    "facts.study": "Estudio",
    "facts.studyVal": "Ing. de Sistemas de Información · UPC, 8.º ciclo",
    "facts.focus": "Enfoque",
    "facts.english": "Inglés",
    "facts.englishVal": "Intermedio, B2",

    "about.title": "Sobre mí",
    "about.quote":
      "Llegué a la programación por curiosidad y me quedé por los datos: modelarlos, consultarlos y convertirlos en algo que ayude a decidir mejor.",
    "about.p1":
      "Soy Omar Alonzo Rodrigo Calderón, estudiante de Ingeniería de Sistemas de Información en la Universidad Peruana de Ciencias Aplicadas (UPC), actualmente en 8.º ciclo. La curiosidad por entender cómo funcionan las cosas me llevó a la programación, y en el camino descubrí que lo que más disfruto es trabajar con datos.",
    "about.p2":
      "Me interesa especialmente el análisis de datos aplicado al sector financiero, la banca digital y las fintech. Hoy estoy fortaleciendo mis habilidades en SQL, Python y Power BI, y busco una práctica preprofesional donde pueda aportar y seguir creciendo. Y cuando no estoy frente al código, seguramente me encuentres con la música.",
    "about.photo": "tu foto acá",
    "about.focus": "Datos · Banca digital · Fintech",

    "skills.title": "Habilidades",
    "skills.data": "Análisis de datos",
    "skills.web": "Desarrollo web",
    "skills.tools": "Herramientas",
    "skills.note": "reforzando ahora mismo: SQL, Python y Power BI",

    "projects.title": "Proyectos",
    "projects.p1meta": "Web · Trabajo en equipo · Metodología ágil",
    "projects.p1desc":
      "Plataforma web de salud preventiva con recordatorios personalizados de vacunas, citas médicas y medicación. Desarrollé el frontend y la lógica de recordatorios según el perfil de cada usuario.",
    "projects.p2meta": "Bases de datos · Modelado",
    "projects.p2title": "Sistema de gestión de base de datos",
    "projects.p2desc":
      "Diseño e implementación de una base de datos relacional para gestión de inventario y reportes: modelado entidad-relación, normalización hasta 3FN y consultas complejas con JOINs, subconsultas y procedimientos almacenados.",
    "projects.p3meta": "Web · Proyecto personal",
    "projects.p3title": "Este portafolio",
    "projects.p3desc":
      "Sitio bilingüe (ES/EN) hecho desde cero, sin frameworks: diseño responsive, traducción dinámica con JavaScript puro y mucho ensayo y error con la tipografía.",
    "projects.demo": "Ver demo",
    "projects.code": "Código",

    "certs.title": "Certificaciones",
    "certs.ga.meta": "Google · junio 2026",
    "certs.aws.meta": "AWS Academy · 2026",
    "certs.scrum.meta": "SCRUMstudy · abril 2024",
    "certs.langs": "Idiomas",
    "certs.lang.es": "Español, nativo",
    "certs.lang.en": "Inglés, intermedio B2",

    "contact.title": "Contacto",
    "contact.big": "¿Conversamos?",
    "contact.text":
      "Si tienes una práctica, un proyecto o simplemente una pregunta sobre datos, escríbeme. Respondo rápido.",

    "footer.text": "Hecho a mano en Lima",
    "footer.time": "son las",
    "footer.here": "aquí",
    "footer.top": "volver arriba ↑",
  },

  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.certs": "Certifications",
    "nav.contact": "Contact",

    "hero.badge": "Lima, Peru — open to internships",
    "hero.description":
      "I study Information Systems Engineering at UPC and I enjoy asking data questions until it tells me something useful. I'm into finance, digital banking and, always, music.",
    "hero.cta": "See projects",
    "hero.cv": "Download CV",
    "hero.caption": "that's me, 8th cycle",

    "facts.study": "Studying",
    "facts.studyVal": "Information Systems Eng. · UPC, 8th cycle",
    "facts.focus": "Focus",
    "facts.english": "English",
    "facts.englishVal": "Upper-intermediate, B2",

    "about.title": "About me",
    "about.quote":
      "I came to programming out of curiosity and stayed for the data: modeling it, querying it and turning it into something that helps people decide better.",
    "about.p1":
      "I'm Omar Alonzo Rodrigo Calderón, an Information Systems Engineering student at Universidad Peruana de Ciencias Aplicadas (UPC), currently in my 8th cycle. Curiosity about how things work led me to programming, and along the way I discovered that what I enjoy most is working with data.",
    "about.p2":
      "I'm especially interested in data analytics applied to finance, digital banking and fintech. I'm currently strengthening my SQL, Python and Power BI skills, and I'm looking for an internship where I can contribute and keep growing. And when I'm not in front of code, you'll probably find me with music.",
    "about.photo": "your photo here",
    "about.focus": "Data · Digital banking · Fintech",

    "skills.title": "Skills",
    "skills.data": "Data analytics",
    "skills.web": "Web development",
    "skills.tools": "Tools",
    "skills.note": "working on right now: SQL, Python and Power BI",

    "projects.title": "Projects",
    "projects.p1meta": "Web · Teamwork · Agile",
    "projects.p1desc":
      "Preventive-health web platform with personalized reminders for vaccines, medical appointments and medication. I built the frontend and the reminder logic based on each user's profile.",
    "projects.p2meta": "Databases · Modeling",
    "projects.p2title": "Database management system",
    "projects.p2desc":
      "Design and implementation of a relational database for inventory management and reporting: entity-relationship modeling, normalization up to 3NF and complex queries with JOINs, subqueries and stored procedures.",
    "projects.p3meta": "Web · Personal project",
    "projects.p3title": "This portfolio",
    "projects.p3desc":
      "A bilingual (ES/EN) site built from scratch with no frameworks: responsive design, dynamic translation in vanilla JavaScript and a lot of trial and error with typography.",
    "projects.demo": "Live demo",
    "projects.code": "Code",

    "certs.title": "Certifications",
    "certs.ga.meta": "Google · June 2026",
    "certs.aws.meta": "AWS Academy · 2026",
    "certs.scrum.meta": "SCRUMstudy · April 2024",
    "certs.langs": "Languages",
    "certs.lang.es": "Spanish, native",
    "certs.lang.en": "English, B2",

    "contact.title": "Contact",
    "contact.big": "Let's talk?",
    "contact.text":
      "If you have an internship, a project or just a question about data, write to me. I reply fast.",

    "footer.text": "Handmade in Lima",
    "footer.time": "it's",
    "footer.here": "here",
    "footer.top": "back to top ↑",
  },
};

/* ===== Aplicar idioma ===== */
const langToggle = document.getElementById("langToggle");
let currentLang = "es";

// localStorage puede fallar (modo privado, cookies bloqueadas)
function guardarIdioma(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) { /* sin persistencia */ }
}

function leerIdioma() {
  try { return localStorage.getItem("lang"); } catch (e) { return null; }
}

function setLanguage(lang) {
  const dict = translations[lang];
  currentLang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.documentElement.lang = lang;
  guardarIdioma(lang);

  langToggle.querySelectorAll(".lang-option").forEach((opt) => {
    opt.classList.toggle("active", opt.dataset.lang === lang);
  });
}

langToggle.addEventListener("click", () => {
  setLanguage(currentLang === "es" ? "en" : "es");
});

// Idioma guardado de la visita anterior; si es la primera visita,
// se detecta el idioma del navegador (español o inglés)
const browserLang = navigator.language.startsWith("es") ? "es" : "en";
setLanguage(leerIdioma() || browserLang);

/* =====================================================
   2. Menú móvil + navbar
   ===================================================== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");

function cerrarMenu() {
  hamburger.classList.remove("open");
  navLinks.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", () => {
  const open = hamburger.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
});

// Cerrar el menú al tocar un enlace o con Escape
navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) cerrarMenu();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarMenu();
});

function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* =====================================================
   3. Resalta en el menú la sección que se está viendo
   ===================================================== */
const enlaces = new Map(
  [...document.querySelectorAll('.nav-links a[href^="#"]')].map((a) => [
    a.getAttribute("href").slice(1),
    a,
  ])
);

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      enlaces.forEach((a) => a.classList.remove("active"));
      const link = enlaces.get(entry.target.id);
      if (link) link.classList.add("active");
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((s) => navObserver.observe(s));

/* =====================================================
   4. Animación de aparición al hacer scroll
   ===================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* =====================================================
   5. Hora local de Lima en el footer
   ===================================================== */
const limaTime = document.getElementById("limaTime");
const formatoHora = new Intl.DateTimeFormat("es-PE", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "America/Lima",
});

function actualizarHora() {
  limaTime.textContent = formatoHora.format(new Date());
}

actualizarHora();
setInterval(actualizarHora, 30000);
