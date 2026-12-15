// Árbol "¿Qué tiempo uso?": cada nodo es una pregunta;
// un destino que sea clave de TIEMPOS es el resultado.

const ARBOL = {
  inicio: {
    pregunta: "¿Cuándo ocurre la acción?",
    opciones: [
      ["⏪ En el pasado", "pasado"],
      ["⏺️ En el presente", "presente"],
      ["⏩ En el futuro", "futuro"],
      ["🔗 Empezó en el pasado y tiene que ver con ahora", "perfecto"],
    ],
  },
  presente: {
    pregunta: "¿Es algo habitual o algo que pasa en este momento?",
    opciones: [
      ["🔁 Habitual, rutina o verdad general", "presentSimple"],
      ["👀 Ahora mismo o temporal", "presentContinuous"],
    ],
  },
  pasado: {
    pregunta: "¿Qué quieres expresar?",
    opciones: [
      ["✅ Una acción terminada (sé cuándo)", "pastSimple"],
      ["⏳ Una acción en progreso o interrumpida", "pastContinuous"],
      ["⬅️ Algo que pasó ANTES de otra cosa pasada", "pastPerfect"],
    ],
  },
  futuro: {
    pregunta: "¿Ya lo tenías decidido o lo decides ahora?",
    opciones: [
      ["🗓️ Ya era un plan / hay pruebas", "goingTo"],
      ["💡 Lo decido ahora / predicción o promesa", "futureWill"],
    ],
  },
  perfecto: {
    pregunta: "¿Qué es lo importante?",
    opciones: [
      ["🏁 La experiencia o el resultado", "presentPerfect"],
      ["⏱️ Que sigue pasando y cuánto tiempo lleva", "presentPerfectContinuous"],
      ["📅 Digo cuándo pasó (yesterday, in 2020...)", "pastSimple"],
    ],
  },
};
