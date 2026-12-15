// Arranque y sesión. Se carga el último: todo lo demás ya está definido.

let sesion = null; // { id, nombre, email } · id "invitado" si entra sin cuenta

function entrarComo(usuario) {
  sesion = usuario;
  cargarDatos(usuario.id);
  document.body.classList.remove("sin-sesion");
  pintarBarra();
  ir("inicio");
}

function entrarConFirebase(usuario) {
  entrarComo({ id: usuario.uid, nombre: usuario.displayName || usuario.email.split("@")[0], email: usuario.email });
}

function cerrarSesion() {
  if (sesion && sesion.id !== "invitado") return Auth.salir(); // alCambiarUsuario hará el resto
  salirDeLaApp();
}

function salirDeLaApp() {
  sesion = null;
  datos = null;
  q = null;
  document.body.classList.add("sin-sesion");
  mostrarLogin();
}

// Firebase avisa al abrir la app, al entrar y al salir
function alCambiarUsuario(usuario) {
  if (!usuario) {
    if (!sesion || sesion.id !== "invitado") salirDeLaApp();
    return;
  }
  if (!usuario.emailVerified) return mostrarVerificar(usuario.email);
  entrarConFirebase(usuario);
}

Auth.iniciar(alCambiarUsuario);
