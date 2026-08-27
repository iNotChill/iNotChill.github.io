/* =====================================================
   Portafolio — Omar Rodrigo
   1. Traducciones ES/EN
   2. Efecto de tipeo en el hero
   3. Menú móvil + navbar
   4. Enlace activo según la sección visible
   5. Barra de progreso de lectura
   6. Animación de aparición (reveal)
   7. Resplandor que sigue al cursor
   8. Fondo de partículas
   ===================================================== */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    "hero.badge": "Disponible para prácticas preprofesionales",
    "hero.greeting": "Hola, mi nombre es",
    "hero.description":
      "Estudiante de 7.º ciclo de Ingeniería de Sistemas de Información en la UPC. Me apasionan los datos, la tecnología y la música: me gusta convertir información en decisiones y las ideas en soluciones reales.",
    "hero.cta": "Ver proyectos",
    "hero.cv": "Descargar CV",
    "hero.scroll": "scroll",

    "stats.cycle": "Ciclo · UPC",
    "stats.projects": "Proyectos",
    "stats.certs": "Certificaciones",
    "stats.english": "Inglés",

    "about.title": "Sobre mí",
    "about.p1":
      "Soy Omar Alonzo Rodrigo Calderón, estudiante de Ingeniería de Sistemas de Información en la Universidad Peruana de Ciencias Aplicadas (UPC), actualmente en 7.º ciclo. La curiosidad por entender cómo funcionan las cosas me llevó a la programación, y en el camino descubrí que lo que más disfruto es trabajar con datos: modelarlos, consultarlos y convertirlos en información útil para tomar mejores decisiones.",
    "about.p2":
      "Me interesa especialmente el análisis de datos aplicado al sector financiero, la banca digital y las fintech. Hoy estoy fortaleciendo mis habilidades en SQL, Python y Power BI, y busco una práctica preprofesional donde pueda aportar soluciones tecnológicas de valor y seguir creciendo profesionalmente. Y cuando no estoy frente al código, seguramente me encuentres con la música.",
    "about.photo": "[ Tu foto acá ]",
    "about.focus": "Datos · Banca digital · Fintech",
    "about.status": "Buscando prácticas",

    "skills.title": "Habilidades",
    "skills.data": "Análisis de Datos",
    "skills.web": "Desarrollo Web",
    "skills.tools": "Herramientas",

    "projects.title": "Proyectos",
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
    "footer.top": "volver arriba ↑",

    // Frases que se escriben solas en el hero
    roles: [
      "Análisis de Datos",
      "Ingeniería de Sistemas",
      "Business Intelligence",
      "SQL · Python · Power BI",
    ],
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.certs": "Certifications",
    "nav.contact": "Contact",

    "hero.badge": "Available for an internship",
    "hero.greeting": "Hi, my name is",
    "hero.description":
      "7th-cycle Information Systems Engineering student at UPC. Passionate about data, technology and music — I enjoy turning information into decisions and ideas into real solutions.",
    "hero.cta": "View projects",
    "hero.cv": "Download CV",
    "hero.scroll": "scroll",

    "stats.cycle": "Cycle · UPC",
    "stats.projects": "Projects",
    "stats.certs": "Certifications",
    "stats.english": "English",

    "about.title": "About me",
    "about.p1":
      "I'm Omar Alonzo Rodrigo Calderón, an Information Systems Engineering student at Universidad Peruana de Ciencias Aplicadas (UPC), currently in my 7th cycle. Curiosity about how things work led me to programming, and along the way I discovered that what I enjoy most is working with data: modeling it, querying it and turning it into useful information for better decisions.",
    "about.p2":
      "I'm especially interested in data analytics applied to the financial sector, digital banking and fintech. I'm currently strengthening my skills in SQL, Python and Power BI, and I'm looking for an internship where I can contribute valuable tech solutions and keep growing professionally. And when I'm not in front of code, you'll probably find me with music.",
    "about.photo": "[ Your photo here ]",
    "about.focus": "Data · Digital banking · Fintech",
    "about.status": "Looking for an internship",

    "skills.title": "Skills",
    "skills.data": "Data Analytics",
    "skills.web": "Web Development",
    "skills.tools": "Tools",

    "projects.title": "Projects",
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
    "footer.top": "back to top ↑",

    roles: [
      "Data Analytics",
      "Information Systems",
      "Business Intelligence",
      "SQL · Python · Power BI",
    ],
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

  startTyping(dict.roles);
}

langToggle.addEventListener("click", () => {
  const current = localStorage.getItem("lang") || "es";
  setLanguage(current === "es" ? "en" : "es");
});

/* =====================================================
   2. Efecto de tipeo en el hero
   ===================================================== */
const typedEl = document.getElementById("typedRole");
let typeTimer;

function startTyping(roles) {
  clearTimeout(typeTimer);

  // Sin animación si el visitante prefiere menos movimiento
  if (reducedMotion) {
    typedEl.textContent = roles[0];
    return;
  }

  let i = 0;
  let pos = 0;
  let deleting = false;
  typedEl.textContent = "";

  function tick() {
    const word = roles[i];
    pos += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, pos);

    let delay = deleting ? 35 : 75;

    if (!deleting && pos === word.length) {
      delay = 2000; // pausa al terminar la palabra
      deleting = true;
    } else if (deleting && pos === 0) {
      deleting = false;
      i = (i + 1) % roles.length;
      delay = 400;
    }

    typeTimer = setTimeout(tick, delay);
  }

  tick();
}

// Idioma guardado de la visita anterior; si es la primera visita,
// se detecta el idioma del navegador (español o inglés)
const browserLang = navigator.language.startsWith("es") ? "es" : "en";
setLanguage(localStorage.getItem("lang") || browserLang);

/* =====================================================
   3. Menú móvil + navbar
   ===================================================== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");

hamburger.addEventListener("click", () => {
  const open = hamburger.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
});

// Cerrar el menú al tocar un enlace
navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }
});

/* =====================================================
   4 y 5. Scroll: navbar, progreso y enlace activo
   ===================================================== */
const progressBar = document.getElementById("scrollProgress");

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 10);

  const alto = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = alto > 0 ? (y / alto) * 100 + "%" : "0";
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Resalta en el menú la sección que se está viendo
const secciones = document.querySelectorAll("main section[id]");
const enlaces = new Map(
  [...document.querySelectorAll('.nav-links a[href^="#"]')].map((a) => [
    a.getAttribute("href").slice(1),
    a,
  ])
);

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = enlaces.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        enlaces.forEach((a) => a.classList.remove("active"));
        link.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

secciones.forEach((s) => navObserver.observe(s));

/* =====================================================
   6. Animación de aparición al hacer scroll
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
   7. Resplandor que sigue al cursor
   ===================================================== */
const cursorGlow = document.getElementById("cursorGlow");
const punteroFino = window.matchMedia("(pointer: fine)").matches;

if (punteroFino && !reducedMotion) {
  let mx = 0;
  let my = 0;
  let dibujando = false;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursorGlow.style.opacity = "1";

    if (!dibujando) {
      dibujando = true;
      requestAnimationFrame(() => {
        cursorGlow.style.transform = `translate(${mx}px, ${my}px)`;
        dibujando = false;
      });
    }
  });

  // Resplandor interno de cada tarjeta, siguiendo al cursor
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });
}

/* =====================================================
   8. Fondo de partículas
   ===================================================== */
const canvas = document.getElementById("particles");

if (canvas && !reducedMotion) {
  const ctx = canvas.getContext("2d", { alpha: true });
  let ancho = 0;
  let alto = 0;
  let particulas = [];
  let animId;

  function dimensionar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ancho = canvas.clientWidth;
    alto = canvas.clientHeight;
    canvas.width = ancho * dpr;
    canvas.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Menos partículas en pantallas chicas
    const cantidad = Math.round(Math.min(70, Math.max(24, (ancho * alto) / 26000)));
    particulas = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.5 + 0.6,
    }));
  }

  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto);

    for (const p of particulas) {
      p.x += p.vx;
      p.y += p.vy;

      // Rebote suave en los bordes
      if (p.x < 0 || p.x > ancho) p.vx *= -1;
      if (p.y < 0 || p.y > alto) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(148, 197, 255, 0.55)";
      ctx.fill();
    }

    // Líneas entre partículas cercanas
    for (let i = 0; i < particulas.length; i++) {
      for (let j = i + 1; j < particulas.length; j++) {
        const dx = particulas[i].x - particulas[j].x;
        const dy = particulas[i].y - particulas[j].y;
        const dist2 = dx * dx + dy * dy;

        if (dist2 < 16000) {
          ctx.beginPath();
          ctx.moveTo(particulas[i].x, particulas[i].y);
          ctx.lineTo(particulas[j].x, particulas[j].y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.13 * (1 - dist2 / 16000)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(dibujar);
  }

  dimensionar();
  dibujar();

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animId);
    dimensionar();
    dibujar();
  });

  // Pausar cuando la pestaña no está visible (ahorra batería)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animId);
    } else {
      dibujar();
    }
  });
}
