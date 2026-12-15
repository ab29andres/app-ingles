// Sesión de preguntas, común a todos los modos.
// cfg: { titulo, tiempos, total (0 = sin fin), tipo: "opciones" | "escribir", examen }

const FRASES_BIEN = ["¡Correcto! 🎉", "¡Genial! ✨", "¡Eso es! 💯", "¡Perfecto! 🚀", "¡Muy bien! 🙌", "¡Crack! 😎"];

let q = null; // sesión actual
let reloj = null;

function empezar(cfg) {
  q = { cfg, n: 0, aciertos: 0, historial: [], recientes: new Set(), actual: null, respondida: false, inicio: Date.now() };
  $("quizTitulo").textContent = cfg.titulo;
  $("barraProgreso").hidden = !cfg.total;
  $("reloj").hidden = !cfg.examen;
  ir("quiz");
  if (cfg.examen) reloj = setInterval(pintarReloj, 1000);
  pintarReloj();
  siguiente();
}

function pararReloj() {
  clearInterval(reloj);
}

function tiempoSesion() {
  const s = Math.floor((Date.now() - q.inicio) / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function pintarReloj() {
  $("reloj").textContent = "⏱ " + tiempoSesion();
}

function siguiente() {
  if (q.cfg.total && q.n >= q.cfg.total) return terminar();
  const p = generarPregunta(q.cfg.tiempos, q.recientes);
  q.recientes.add(p.id);
  q.actual = p;
  q.respondida = false;

  $("quizContador").textContent = q.cfg.total
    ? `Pregunta ${q.n + 1} de ${q.cfg.total}`
    : `Pregunta ${q.n + 1} · ${q.aciertos} aciertos`;
  $("quizBarra").style.width = q.cfg.total ? (q.n / q.cfg.total) * 100 + "%" : "0";

  $("etiqueta").className = "etiqueta-tiempo";
  const pista = q.cfg.tipo === "escribir" ? ` <span class="pista">(${p.base})</span>` : "";
  $("frase").innerHTML = `${p.antes}<span class="hueco" id="hueco">?</span>${pista}${p.despues}`;

  const conOpciones = q.cfg.tipo === "opciones";
  $("opciones").hidden = !conOpciones;
  $("escribir").hidden = conOpciones;
  if (conOpciones) {
    $("opciones").innerHTML = p.opciones
      .map((o, i) => `<button class="opcion" data-i="${i}" style="--d:${i * 60}ms"><kbd>${i + 1}</kbd><span>${o.texto}</span></button>`)
      .join("");
  } else {
    const entrada = $("entrada");
    entrada.value = "";
    entrada.disabled = false;
    entrada.classList.remove("bien", "mal");
    entrada.focus();
  }
  $("feedback").hidden = true;
  $("siguiente").hidden = true;
  animar($("tarjeta"), "entrar");
}

function responder(op, elemento) {
  const p = q.actual;
  const ok = norm(op.texto) === norm(p.correcta);
  q.respondida = true;
  q.n++;
  if (ok) q.aciertos++;
  q.historial.push({ p, ok, respuesta: op.texto });

  const premio = registrarRespuesta(p.t, ok);
  if (ok) {
    flotar(`+${premio.ganado} XP`, elemento);
    sonar("bien");
    celebrarRacha();
    if (premio.subeNivel) { toast(`⭐ ¡Subes al nivel ${nivelDe(datos.xp)}!`); confeti(220); sonar("nivel"); }
    else if (premio.metaCumplida) { toast("🎯 ¡Meta diaria cumplida!"); confeti(); }
  } else {
    sonar("mal");
    animar($("tarjeta"), "temblar");
  }
  pintarBarra();
  marcarRespuesta(p, ok, elemento);

  // En el examen no se explica nada hasta el final
  if (q.cfg.examen) {
    setTimeout(() => { if (q && q.actual === p) siguiente(); }, ok ? 800 : 1500);
    return;
  }
  mostrarExplicacion(p, ok, op);
}

function marcarRespuesta(p, ok, elemento) {
  const hueco = $("hueco");
  hueco.textContent = p.correcta;
  hueco.className = "hueco " + (ok ? "bien" : "mal");

  const t = TIEMPOS[p.t];
  $("etiqueta").textContent = t.nombre;
  $("etiqueta").style.setProperty("--c", t.color);
  $("etiqueta").className = "etiqueta-tiempo ver";

  if (q.cfg.tipo === "opciones") {
    document.querySelectorAll(".opcion").forEach((b) => {
      b.disabled = true;
      if (b.querySelector("span").textContent === p.correcta) b.classList.add("bien");
    });
    if (!ok) elemento.classList.add("mal");
    document.activeElement.blur(); // para que Enter pase a la siguiente
  } else {
    $("entrada").disabled = true;
    $("entrada").classList.add(ok ? "bien" : "mal");
  }
}

function mostrarExplicacion(p, ok, op) {
  let extra = "";
  if (!ok && op.t === "agr") {
    extra = p.tercera ? "<br>👉 Con he/she/it el verbo lleva <b>-s</b>." : "<br>👉 Con I/you/we/they el verbo va <b>sin -s</b>.";
  } else if (!ok && op.t) {
    extra = `<br>👉 Elegiste <b>${TIEMPOS[op.t].nombre}</b>, que se usa para: ${TIEMPOS[op.t].uso.join(", ").toLowerCase()}.`;
  } else if (!ok) {
    extra = `<br>Tu respuesta: <s>${escapar(op.texto)}</s>`;
  }
  $("feedback").className = "feedback " + (ok ? "bien" : "mal");
  $("feedback").innerHTML = `<div class="fb-titulo">${ok ? azar(FRASES_BIEN) : "Casi… ✋"}</div><p><b>${p.correcta}</b> · ${p.razon}${extra}</p>`;
  $("feedback").hidden = false;
  $("siguiente").hidden = false;
}

// ---------- Eventos ----------

$("opciones").onclick = (e) => {
  const b = e.target.closest(".opcion");
  if (b && !q.respondida) responder(q.actual.opciones[b.dataset.i], b);
};

$("escribir").onsubmit = (e) => {
  e.preventDefault();
  const texto = norm($("entrada").value);
  if (texto && !q.respondida) responder({ texto, t: null }, $("entrada"));
};

$("siguiente").onclick = () => siguiente();
$("salir").onclick = () => (q && q.historial.length ? terminar() : ir("inicio"));

document.addEventListener("keydown", (e) => {
  if (!q || !$("v-quiz").classList.contains("activa")) return;
  if (e.target.closest("input, button")) return;
  if (!q.respondida && q.cfg.tipo === "opciones" && /^[1-4]$/.test(e.key)) {
    const b = document.querySelectorAll(".opcion")[e.key - 1];
    if (b) b.click();
  } else if (q.respondida && !q.cfg.examen && e.key === "Enter") {
    e.preventDefault();
    siguiente();
  }
});
