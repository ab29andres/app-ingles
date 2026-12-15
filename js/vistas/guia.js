// Guía de tiempos y asistente "¿Qué tiempo uso?".

$("tarjetas").innerHTML = Object.values(TIEMPOS).map((t, i) => tarjetaHTML(t, i * 60)).join("");

let camino = []; // nodos visitados, para el botón "Atrás"

function mostrarNodo(clave) {
  camino.push(clave);
  $("atras").hidden = camino.length < 2;

  if (TIEMPOS[clave]) {
    $("pregunta").textContent = "✨ Usa este tiempo:";
    $("ramas").innerHTML = "";
    $("resultado").innerHTML = tarjetaHTML(TIEMPOS[clave]);
    sonar("bien");
    return;
  }
  const nodo = ARBOL[clave];
  $("pregunta").textContent = nodo.pregunta;
  $("resultado").innerHTML = "";
  $("ramas").innerHTML = nodo.opciones
    .map(([texto, destino], i) => `<button class="rama" data-destino="${destino}" style="--d:${i * 70}ms">${texto}</button>`)
    .join("");
}

$("ramas").onclick = (e) => {
  const b = e.target.closest(".rama");
  if (b) mostrarNodo(b.dataset.destino);
};
$("atras").onclick = () => { camino.pop(); mostrarNodo(camino.pop()); };
$("reiniciar").onclick = () => { camino = []; mostrarNodo("inicio"); };

mostrarNodo("inicio");
