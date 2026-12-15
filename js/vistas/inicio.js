// Pantalla de inicio: saludo, meta diaria y progreso por tiempo.

function pintarInicio() {
  const claves = Object.keys(TIEMPOS);
  $("saludo").textContent = `Hello, ${sesion.nombre}! 👋`;
  $("numEjercicios").textContent = totalEjercicios(claves).toLocaleString("es");
  $("metaNum").textContent = Math.min(datos.hoyOk, META);
  $("metaAnillo").style.strokeDashoffset = 326.7 * (1 - Math.min(1, datos.hoyOk / META));

  let ok = 0, total = 0;
  Object.values(datos.stats).forEach((s) => { ok += s.ok; total += s.total; });
  $("statAciertos").textContent = ok;
  $("statPrecision").textContent = total ? Math.round((ok / total) * 100) + "%" : "—";
  $("statMejor").textContent = datos.mejor;

  $("progreso").innerHTML = filasTiempos((k) => datos.stats[k] || { ok: 0, total: 0 }, claves);
  animarBarras($("progreso"));
}
