/* ==========================================================
   1. CARRUSEL DE FOTOS
   Las fotos deben llamarse foto1.jpg ... foto37.jpg
   y estar dentro de la carpeta "fotos".
   ========================================================== */
const TOTAL_FOTOS = 65;
const CARPETA_FOTOS = "fotos/";
const EXTENSION_FOTOS = ".jpg";

const foto = document.getElementById("foto");
const fotoError = document.getElementById("foto-error");
const contador = document.getElementById("contador");
const botonMomentos = document.getElementById("btn-momentos");

let indiceFoto = 0;

function rutaDeFoto(indice) {
  return CARPETA_FOTOS + "foto" + (indice + 1) + EXTENSION_FOTOS;
}

function mostrarFoto(indice) {
  foto.classList.add("cargando");
  fotoError.hidden = true;
  foto.src = rutaDeFoto(indice);
  foto.alt = "Foto " + (indice + 1) + " de " + TOTAL_FOTOS;
  contador.textContent = indice + 1 + " / " + TOTAL_FOTOS;

  // Precarga la siguiente para que el próximo clic sea instantáneo
  new Image().src = rutaDeFoto((indice + 1) % TOTAL_FOTOS);
}

foto.addEventListener("load", () => {
  foto.classList.remove("cargando");
  fotoError.hidden = true;
});

foto.addEventListener("error", () => {
  foto.classList.remove("cargando");
  fotoError.textContent = "No se encontró el archivo " + rutaDeFoto(indiceFoto);
  fotoError.hidden = false;
});

botonMomentos.addEventListener("click", () => {
  // % (módulo): al llegar a la foto 37 vuelve a la 1
  indiceFoto = (indiceFoto + 1) % TOTAL_FOTOS;
  mostrarFoto(indiceFoto);
});

mostrarFoto(indiceFoto);

/* ==========================================================
   2. FOTOS DE LAS TARJETAS
   Si una foto no existe, se oculta y queda visible la inicial.
   ========================================================== */
document.querySelectorAll(".tarjeta__foto img").forEach((imagen) => {
  const ocultar = () => imagen.classList.add("sin-foto");
  imagen.addEventListener("error", ocultar);
  // Si el navegador ya intentó cargarla antes de que el script corriera
  if (imagen.complete && imagen.naturalWidth === 0) {
    ocultar();
  }
});

/* ==========================================================
   3. FECHA DE HOY Y FRASE DEL DÍA
   La primera frase se muestra el 29 de noviembre de 2026
   y cada día avanza una posición en la lista FRASES.
   ========================================================== */
const MILISEGUNDOS_POR_DIA = 24 * 60 * 60 * 1000;
// Los meses en JavaScript empiezan en 0 (noviembre = 10)
const INICIO_UTC = Date.UTC(2026, 10, 29);

const elementoFecha = document.getElementById("fecha");
const elementoFrase = document.getElementById("frase");
const elementoAutor = document.getElementById("autor");

function formatearFecha(fecha) {
  const texto = fecha.toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function calcularIndiceDelDia(fecha) {
  const hoyUTC = Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
  const dias = Math.round((hoyUTC - INICIO_UTC) / MILISEGUNDOS_POR_DIA);
  const total = FRASES.length;
  return ((dias % total) + total) % total;
}

function mostrarFraseDelDia() {
  const hoy = new Date();
  const [texto, autor] = FRASES[calcularIndiceDelDia(hoy)];
  // textContent inserta texto plano (más seguro que innerHTML)
  elementoFecha.textContent = formatearFecha(hoy);
  elementoFrase.textContent = "“" + texto + "”";
  elementoAutor.textContent = autor;
}

function programarActualizacionDeMedianoche() {
  const ahora = new Date();
  const medianoche = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + 1, 0, 0, 5);
  setTimeout(() => {
    mostrarFraseDelDia();
    programarActualizacionDeMedianoche();
  }, medianoche - ahora);
}

mostrarFraseDelDia();
programarActualizacionDeMedianoche();