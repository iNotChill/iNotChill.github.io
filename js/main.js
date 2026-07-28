/* =====================================================
   Portafolio — JS principal
   1. Traducciones ES/EN
   2. Menú móvil
   3. Navbar con sombra al hacer scroll
   4. Animación de aparición (reveal)
   ===================================================== */

/* =====================================================
   1. Traducciones
   Cada clave corresponde a un data-i18n en el HTML.
   Editá los textos acá: el HTML se actualiza solo.
   ===================================================== */
const translations = {
  es: {
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.certs": "Certificaciones",
    "nav.contact": "Contacto",

    "hero.greeting": "Hola, mi nombre es",
    "hero.role": "Ingeniería de Sistemas · Análisis de Datos",
    "hero.description":
      "Estudiante de 7.º ciclo de Ingeniería de Sistemas de Información en la UPC. Me apasionan los datos, la tecnología y la música: me gusta convertir información en decisiones y las ideas en soluciones reales.",
    "hero.cta": "Ver proyectos",
    "hero.cv": "Descargar CV",

    "about.title": "Sobre mí",
    "about.p1":
      "Soy Omar Alonzo Rodrigo Calderón, estudiante de Ingeniería de Sistemas de Información en la Universidad Peruana de Ciencias Aplicadas (UPC), actualmente en 7.º ciclo. La curiosidad por entender cómo funcionan las cosas me llevó a la programación, y en el camino descubrí que lo que más disfruto es trabajar con datos: modelarlos, consultarlos y convertirlos en información útil para tomar mejores decisiones.",
    "about.p2":
      "Me interesa especialmente el análisis de datos aplicado al sector financiero, la banca digital y las fintech. Hoy estoy fortaleciendo mis habilidades en SQL, Python y Power BI, y busco una práctica preprofesional donde pueda aportar soluciones tecnológicas de valor y seguir creciendo profesionalmente. Y cuando no estoy frente al código, seguramente me encuentres con la música.",
    "about.photo": "[ Tu foto acá ]",

    "skills.title": "Habilidades",
    "skills.data": "Análisis de Datos",
    "skills.web": "Desarrollo Web",
    "skills.tools": "Herramientas",

    "projects.title": "Proyectos",
    "projects.image": "[ Captura del proyecto ]",
    "projects.p1desc":
      "Plataforma web de salud preventiva con recordatorios personalizados de vacunas, citas médicas y medicación. Desarrollé el frontend y la lógica de recordatorios según el perfil de cada usuario, trabajando en equipo con metodología ágil.",
    "projects.p2title": "Sistema de Gestión de Base de Datos",
    "projects.p2desc":
      "Diseño e implementación de una base de datos relacional para gestión de inventario y reportes: modelado entidad-relación, normalización hasta 3FN y consultas complejas con JOINs, subconsultas y procedimientos almacenados.",
    "projects.p3title": "Portafolio Web Personal",
    "projects.p3desc":
      "Este mismo sitio: portafolio bilingüe (ES/EN) construido desde cero sin frameworks, con diseño responsive, animaciones al hacer scroll y modo de traducción dinámica con JavaScript puro.",
    "projects.demo": "Demo",
    "projects.code": "Código",

    "certs.title": "Certificaciones",
    "certs.view": "Ver credencial →",
    "certs.ga.meta": "Google · Junio 2026",
    "certs.aws.meta": "AWS Academy · 2026",
    "certs.scrum.meta": "SCRUMstudy · Abril 2024",
    "certs.langs": "Idiomas",
    "certs.lang.es": "Español — Nativo",
    "certs.lang.en": "Inglés — Intermedio B2",

    "contact.title": "Contacto",
    "contact.text":
      "¿Tienes un proyecto en mente o quieres que trabajemos juntos? Escríbeme y te respondo lo antes posible.",
    "contact.cta": "Envíame un email",

    "footer.text": "Diseñado y construido por",
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.certs": "Certifications",
    "nav.contact": "Contact",

    "hero.greeting": "Hi, my name is",
    "hero.role": "Information Systems · Data Analytics",
    "hero.description":
      "7th-cycle Information Systems Engineering student at UPC. Passionate about data, technology and music — I enjoy turning information into decisions and ideas into real solutions.",
    "hero.cta": "View projects",
    "hero.cv": "Download CV",

    "about.title": "About me",
    "about.p1":
      "I'm Omar Alonzo Rodrigo Calderón, an Information Systems Engineering student at Universidad Peruana de Ciencias Aplicadas (UPC), currently in my 7th cycle. Curiosity about how things work led me to programming, and along the way I discovered that what I enjoy most is working with data: modeling it, querying it and turning it into useful information for better decisions.",
    "about.p2":
      "I'm especially interested in data analytics applied to the financial sector, digital banking and fintech. I'm currently strengthening my skills in SQL, Python and Power BI, and I'm looking for an internship where I can contribute valuable tech solutions and keep growing professionally. And when I'm not in front of code, you'll probably find me with music.",
    "about.photo": "[ Your photo here ]",

    "skills.title": "Skills",
    "skills.data": "Data Analytics",
    "skills.web": "Web Development",
    "skills.tools": "Tools",

    "projects.title": "Projects",
    "projects.image": "[ Project screenshot ]",
    "projects.p1desc":
      "Preventive-health web platform with personalized reminders for vaccines, medical appointments and medication. I built the frontend and the reminder logic based on each user's profile, working in a team with agile methodology.",
    "projects.p2title": "Database Management System",
    "projects.p2desc":
      "Design and implementation of a relational database for inventory management and reporting: entity-relationship modeling, normalization up to 3NF and complex queries with JOINs, subqueries and stored procedures.",
    "projects.p3title": "Personal Web Portfolio",
    "projects.p3desc":
      "This very site: a bilingual (ES/EN) portfolio built from scratch with no frameworks, featuring responsive design, scroll animations and dynamic translation with vanilla JavaScript.",
    "projects.demo": "Live",
    "projects.code": "Code",

    "certs.title": "Certifications",
    "certs.view": "View credential →",
    "certs.ga.meta": "Google · June 2026",
    "certs.aws.meta": "AWS Academy · 2026",
    "certs.scrum.meta": "SCRUMstudy · April 2024",
    "certs.langs": "Languages",
    "certs.lang.es": "Spanish — Native",
    "certs.lang.en": "English — Intermediate B2",

    "contact.title": "Contact",
    "contact.text":
      "Have a project in mind or want to work together? Send me a message and I'll get back to you as soon as possible.",
    "contact.cta": "Send me an email",

    "footer.text": "Designed and built by",
  },
};

/* ===== Aplicar idioma ===== */
const langToggle = document.getElementById("langToggle");

function setLanguage(lang) {
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);

  langToggle.querySelectorAll(".lang-option").forEach((opt) => {
    opt.classList.toggle("active", opt.dataset.lang === lang);
  });
}

langToggle.addEventListener("click", () => {
  const current = localStorage.getItem("lang") || "es";
  setLanguage(current === "es" ? "en" : "es");
});

// Idioma guardado de la visita anterior; si es la primera visita,
// se detecta el idioma del navegador (español o inglés)
const browserLang = navigator.language.startsWith("es") ? "es" : "en";
setLanguage(localStorage.getItem("lang") || browserLang);

/* =====================================================
   2. Menú móvil
   ===================================================== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Cerrar el menú al tocar un enlace
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  }
});

/* =====================================================
   3. Navbar: sombra al hacer scroll
   ===================================================== */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
});

/* =====================================================
   4. Animación de aparición al hacer scroll
   ===================================================== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
