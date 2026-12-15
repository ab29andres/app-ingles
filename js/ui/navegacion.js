// Cambio de pantalla, barra superior y controles segmentados.

const VISTAS_PUBLICAS = ["login", "verificar"];

function ir(vista) {
  if (!sesion && !VISTAS_PUBLICAS.includes(vista)) vista = "login";
  document.querySelectorAll(".vista").forEach((v) => v.classList.toggle("activa", v.id === "v-" + vista));
  window.scrollTo(0, 0);
  if (vista !== "quiz") pararReloj();
  if (vista === "inicio") pintarInicio();
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-ir]");
  if (b) ir(b.dataset.ir);
});

// ---------- Barra superior ----------

function pintarBarra() {
  $("racha").textContent = datos.racha;
  $("nivel").textContent = nivelDe(datos.xp);
  $("xpFill").style.width = ((datos.xp % XP_NIVEL) / XP_NIVEL) * 100 + "%";
  $("sonido").textContent = datos.sonido ? "🔊" : "🔇";
  $("avatar").textContent = sesion.nombre[0].toUpperCase();
  $("usuarioNombre").textContent = sesion.nombre;
}

$("sonido").onclick = () => {
  datos.sonido = !datos.sonido;
  guardarDatos();
  pintarBarra();
};

$("usuario").onclick = () => {
  if (confirm(`¿Cerrar la sesión de ${sesion.nombre}?`)) cerrarSesion();
};

// ---------- Controles segmentados ----------
// Al cambiar lanzan el evento "cambio" por si alguien necesita enterarse.

document.querySelectorAll(".seg").forEach((seg) => {
  seg.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    seg.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    seg.dispatchEvent(new Event("cambio"));
  });
});

const valorSeg = (grupo) => document.querySelector(`.seg[data-grupo="${grupo}"] .on`).dataset.v;
