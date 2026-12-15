// Configuración de los modos: práctica libre, examen y "A tu medida".

const TODOS_LOS_TIEMPOS = Object.keys(TIEMPOS);

$("btnPractica").onclick = () =>
  empezar({ titulo: "⚡ Práctica libre", tiempos: TODOS_LOS_TIEMPOS, total: 0, tipo: "opciones", examen: false });

$("empezarExamen").onclick = () =>
  empezar({ titulo: "🏆 Examen", tiempos: TODOS_LOS_TIEMPOS, total: +valorSeg("examenN"), tipo: valorSeg("examenTipo"), examen: true });

// ---------- A tu medida ----------

const elegidos = new Set(TODOS_LOS_TIEMPOS);

function pintarChips() {
  $("chips").innerHTML = TODOS_LOS_TIEMPOS.map((k) =>
    `<button class="chipT ${elegidos.has(k) ? "on" : ""}" data-k="${k}" style="--c:${TIEMPOS[k].color}">${TIEMPOS[k].nombre}</button>`
  ).join("");
  $("disponibles").textContent = elegidos.size
    ? `${totalEjercicios([...elegidos]).toLocaleString("es")} ejercicios disponibles`
    : "Elige al menos un tiempo verbal";
  $("empezarMedida").disabled = !elegidos.size;
}

function elegir(claves) {
  elegidos.clear();
  claves.forEach((k) => elegidos.add(k));
  pintarChips();
}

$("chips").onclick = (e) => {
  const b = e.target.closest(".chipT");
  if (!b) return;
  const k = b.dataset.k;
  elegidos.has(k) ? elegidos.delete(k) : elegidos.add(k);
  pintarChips();
};
$("todos").onclick = () => elegir(TODOS_LOS_TIEMPOS);
$("ninguno").onclick = () => elegir([]);
$("debiles").onclick = () => {
  const debiles = tiemposDebiles();
  if (debiles.length) elegir(debiles);
  else toast("Aún no hay puntos débiles 💪 ¡Practica más!");
};

$("empezarMedida").onclick = () =>
  empezar({ titulo: "🎯 A tu medida", tiempos: [...elegidos], total: +valorSeg("medidaN"), tipo: valorSeg("medidaTipo"), examen: false });

pintarChips();
