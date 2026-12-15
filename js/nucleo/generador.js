// Genera preguntas combinando MARCOS × SUJETOS × VERBOS.

function conjugar(t, s, v) {
  const tercera = s.p === "3";
  const be = s.p === "1" ? "am" : tercera ? "is" : "are";
  const was = s.p === "1" || tercera ? "was" : "were";
  const have = tercera ? "has" : "have";
  switch (t) {
    case "presentSimple": return tercera ? v.s3 : v.b;
    case "agr": return tercera ? v.b : v.s3;
    case "presentContinuous": return `${be} ${v.ing}`;
    case "pastSimple": return v.past;
    case "pastContinuous": return `${was} ${v.ing}`;
    case "presentPerfect": return `${have} ${v.pp}`;
    case "presentPerfectContinuous": return `${have} been ${v.ing}`;
    case "pastPerfect": return `had ${v.pp}`;
    case "futureWill": return `will ${v.b}`;
    case "goingTo": return `${be} going to ${v.b}`;
  }
}

function rellenar(texto, s, v) {
  const tercera = s.p === "3";
  return texto
    .replace("{C}", v.c)
    .replace("{S}", s.sub[0].toUpperCase() + s.sub.slice(1))
    .replace("{sub}", s.sub)
    .replace("{pro}", s.pro)
    .replace(/\{pos\}/g, s.pos)
    .replace("{obj}", s.obj)
    .replace("{have}", tercera ? "has" : "have")
    .replace("{hasnt}", tercera ? "hasn't" : "haven't")
    .replace("{be}", s.p === "1" ? "am" : tercera ? "is" : "are");
}

const sujetosDe = (m) => SUJETOS.filter((s) => !(m.excl || []).includes(s.p));

function totalEjercicios(tiempos) {
  return MARCOS.filter((m) => tiempos.includes(m.t))
    .reduce((n, m) => n + sujetosDe(m).length * VERBOS.length, 0);
}

// recientes: Set de ids ya salidos en la sesión, para no repetir
function generarPregunta(tiempos, recientes) {
  for (let intento = 0; ; intento++) {
    const t = azar(tiempos);
    const m = azar(MARCOS.filter((x) => x.t === t));
    const s = azar(sujetosDe(m));
    const v = azar(VERBOS);
    const id = `${MARCOS.indexOf(m)}-${SUJETOS.indexOf(s)}-${VERBOS.indexOf(v)}`;
    if (recientes.has(id) && intento < 50) continue;

    const correcta = conjugar(t, s, v);
    const opciones = [{ texto: correcta, t }];
    m.d.forEach((d) => {
      const texto = conjugar(d, s, v);
      if (!opciones.some((o) => o.texto === texto)) opciones.push({ texto, t: d });
    });
    const [antes, despues] = rellenar(m.texto, s, v).split("___");
    return { id, t, antes, despues, base: v.b, correcta, opciones: barajar(opciones), razon: m.r, tercera: s.p === "3" };
  }
}
