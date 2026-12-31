/* ============================================================
   MI SITIO WEB — script.js
   ============================================================
   ★★★  AQUÍ VAN TUS ENLACES  ★★★

   Todas las tarjetas de la página salen de la lista PAGINAS
   de abajo. Para agregar una página nueva:

   1. Copia una línea completa de la lista (desde { hasta },).
   2. Pégala debajo de la última, antes del ]; final.
   3. Cambia el titulo, la descripcion, la categoria y el enlace.

   La categoria debe ser una de estas, escrita igual:
   "Estudio y lectura", "Juegos", "Mis herramientas",
   "Diarios y personal" o "Mis páginas publicadas".

   Ejemplo de una línea nueva (cambia el enlace por el tuyo):
   // { titulo: "Mi página nueva", descripcion: "De qué trata.", categoria: "Juegos", enlace: "https://ejemplo.com/mi-pagina" },
   ============================================================ */

const PAGINAS = [
  // ----- Estudio y lectura -----
  { titulo: "El origen de la familia y la propiedad privada", descripcion: "Resumen de Engels sobre la familia, la propiedad privada y el Estado.", categoria: "Estudio y lectura", enlace: "http://pedroriver.github.io/origenfamilia" },
  { titulo: "Principios de marxismo", descripcion: "Las ideas fundamentales del marxismo explicadas paso a paso.", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/marxismo1" },
  { titulo: "El sentido de la vida", descripcion: "Reflexiones sobre el sentido de la vida.", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/sentido" },
  { titulo: "Rosental, introducción y capítulos I y II — resumen", descripcion: "Resumen de la introducción y los capítulos I y II de Rosental.", categoria: "Estudio y lectura", enlace: "https:pedroriver.github.io/rosental" },
  { titulo: "Echeverría, lecciones I y II — resumen", descripcion: "Resumen de las lecciones I y II de Definición de la cultura, de Bolívar Echeverría.", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/echeverria" },
  { titulo: "Lafargue, El derecho a la pereza — resumen", descripcion: "Resumen de El derecho a la pereza, de Paul Lafargue.", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/derechopereza" },
  { titulo: "Federico Engels — El papel del trabajo en la transformación del mono en hombre", descripcion: "Resumen de El papel del trabajo en la transformación del mono en hombre.", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/transformacion" },
  { titulo: "Fernando Narváez — Ensayos", descripcion: "Dieciséis ensayos sobre familia, feminismo, fascismo y otros temas.", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/narvaez" },
  { titulo: "silvia frederic - Caliban y la bruja", descripcion: "resumen sobre la caceria de brujas", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/caliban" },
   { titulo: "martha haneken - principios elementales de materialismo historico", descripcion: "resumen sobre materialismo", categoria: "Estudio y lectura", enlace: "http://pedroriver.github.io/haneker" },
  { titulo: "mclellan- jovenes hegelianos", descripcion: "resumen sobre libro", categoria: "Estudio y lectura", enlace: "https://pedroriver.github.io/hegelianos" },
   { titulo: "apuntes de estetica", descripcion: "apuntes", categoria: "Estudio y lectura", enlace: "https://apuntes-de-estetica-codigo.vercel.app" },
    
   // ----- Juegos -----
  { titulo: "Ajedrez", descripcion: "aprende jugadas de libros.", categoria: "Juegos", enlace: "https://pedroriver.github.io/ajedrez" },
  { titulo: "Pacman", descripcion: "pacman y calamar.", categoria: "Juegos", enlace: "https://pedroriver.github.io/pacman" },
  { titulo: "Juego de carreras", descripcion: "Corre, esquiva y llega primero a la meta.", categoria: "Juegos", enlace: "/space/juego-de-carreras" },
  { titulo: "Juego de caza", descripcion: "Apunta bien y caza en este juego de puntería.", categoria: "Juegos", enlace: "/space/juego-de-caza" },

  // ----- Mis herramientas -----
  { titulo: "Cómo hacer una app", descripcion: "Guía paso a paso para crear tu propia aplicación.", categoria: "Mis herramientas", enlace: "/space/como-hacer-una-app" },
  { titulo: "Aprende con tus páginas", descripcion: "Aprende HTML, CSS y JavaScript con tus propias páginas.", categoria: "Mis herramientas", enlace: "/space/aprende-con-tus-paginas" },
  { titulo: "Currículum Vitae", descripcion: "Mi currículum vitae en una página web.", categoria: "Mis herramientas", enlace: "https://pedroriver.github.io/cv" },
  { titulo: "Preguntas y respuestas", descripcion: "Preguntas para responder y guardar tus respuestas.", categoria: "Mis herramientas", enlace: "/space/preguntas-y-respuestas" },

  // ----- Diarios y personal -----
  { titulo: "Web de noviembre", descripcion: "Mi diario de noviembre de 2026.", categoria: "Diarios y personal", enlace: "/space/web-de-noviembre" },
  { titulo: "navidad", descripcion: "Mi diario de diciembre de 2026.", categoria: "Diarios y personal", enlace: "https://pedroriver.github.io/navidad1" },
  { titulo: "Mis fotos y videos", descripcion: "Mi galería personal de fotos y videos.", categoria: "Diarios y personal", enlace: "/space/mis-fotos-y-videos" },

  // ----- Mis páginas publicadas -----
  { titulo: "Mi primera página web", descripcion: "Mi primera página, publicada en GitHub Pages.", categoria: "Mis páginas publicadas", enlace: "https://pedroriver.github.io/mi-primera-pagina-web/" },
  { titulo: "Principios de marxismo en GitHub", descripcion: "Principios de marxismo, publicado en GitHub Pages.", categoria: "Mis páginas publicadas", enlace: "https://pedroriver.github.io/marxismo1/" },

  // ★ Agrega tus páginas nuevas aquí arriba, una línea por página. ★
];

/* ============================================================
   De aquí para abajo no necesitas tocar nada:
   este código dibuja las tarjetas, filtra por categoría,
   busca por palabra y cambia el modo oscuro.
   ============================================================ */

const CATEGORIAS = ["Inicio", "Estudio y lectura", "Juegos", "Mis herramientas", "Diarios y personal", "Mis páginas publicadas"];
const COLORES = {
  "Estudio y lectura": "rojo",
  "Juegos": "ambar",
  "Mis herramientas": "azul",
  "Diarios y personal": "verde",
  "Mis páginas publicadas": "morado"
};

let categoriaActiva = "Inicio";
let textoBusqueda = "";

const rejilla = document.getElementById("rejilla");
const menu = document.getElementById("menu-categorias");
const buscador = document.getElementById("buscador");
const sinResultados = document.getElementById("sin-resultados");
const conteo = document.getElementById("conteo");

function sinAcentos(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function dibujarMenu() {
  menu.innerHTML = "";
  CATEGORIAS.forEach(function (cat) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "chip" + (cat === categoriaActiva ? " activo" : "");
    boton.textContent = cat;
    boton.setAttribute("aria-pressed", cat === categoriaActiva ? "true" : "false");
    boton.addEventListener("click", function () {
      categoriaActiva = cat;
      dibujarMenu();
      dibujarTarjetas();
      document.getElementById("paginas").scrollIntoView({ behavior: "smooth" });
    });
    menu.appendChild(boton);
  });
}

function dibujarTarjetas() {
  const q = sinAcentos(textoBusqueda.trim());
  const visibles = PAGINAS.filter(function (p) {
    const enCategoria = categoriaActiva === "Inicio" || p.categoria === categoriaActiva;
    const enBusqueda = !q || sinAcentos(p.titulo + " " + p.descripcion + " " + p.categoria).includes(q);
    return enCategoria && enBusqueda;
  });

  rejilla.innerHTML = "";
  visibles.forEach(function (p) {
    const numero = PAGINAS.indexOf(p) + 1;
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta color-" + (COLORES[p.categoria] || "rojo");
    tarjeta.innerHTML =
      '<div class="tarjeta-cabecera"><span class="numero">' + String(numero).padStart(2, "0") + '</span>' +
      '<span class="etiqueta">' + p.categoria + "</span></div>" +
      "<h3></h3><p></p>" +
      '<a class="boton-abrir" target="_blank" rel="noopener">Abrir página <span aria-hidden="true">→</span></a>';
    tarjeta.querySelector("h3").textContent = p.titulo;
    tarjeta.querySelector("p").textContent = p.descripcion;
    tarjeta.querySelector("a").href = p.enlace;
    rejilla.appendChild(tarjeta);
  });

  sinResultados.hidden = visibles.length > 0;
  conteo.textContent = visibles.length === PAGINAS.length
    ? PAGINAS.length + " páginas en total"
    : "Mostrando " + visibles.length + " de " + PAGINAS.length + " páginas";
}

buscador.addEventListener("input", function () {
  textoBusqueda = buscador.value;
  dibujarTarjetas();
});

/* Modo oscuro */
const botonTema = document.getElementById("boton-tema");
function aplicarTema(oscuro) {
  document.documentElement.setAttribute("data-tema", oscuro ? "oscuro" : "claro");
  botonTema.textContent = oscuro ? "☀ Modo claro" : "☾ Modo oscuro";
  botonTema.setAttribute("aria-pressed", oscuro ? "true" : "false");
}
let oscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
aplicarTema(oscuro);
botonTema.addEventListener("click", function () {
  oscuro = !oscuro;
  aplicarTema(oscuro);
});

/* Año del pie de página */
document.getElementById("anio").textContent = new Date().getFullYear();

dibujarMenu();
dibujarTarjetas();
