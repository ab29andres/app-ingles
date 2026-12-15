// Pantallas de inicio de sesión, registro y verificación del correo.

const modoLogin = () => valorSeg("loginModo"); // "entrar" | "registro"

function mostrarLogin() {
  $("avisoConfig").hidden = Auth.activo;
  $("formLogin").hidden = !Auth.activo;
  $("separadorLogin").hidden = !Auth.activo;
  errorLogin("");
  ir("login");
}

function mostrarVerificar(email) {
  $("verificarEmail").textContent = email;
  ir("verificar");
}

function errorLogin(texto) {
  $("loginError").textContent = texto;
  $("loginError").hidden = !texto;
}

// Evita dobles clics mientras Firebase responde
async function conCarga(boton, accion) {
  boton.disabled = true;
  try { await accion(); }
  finally { boton.disabled = false; }
}

document.querySelector('.seg[data-grupo="loginModo"]').addEventListener("cambio", () => {
  const registro = modoLogin() === "registro";
  $("campoNombre").hidden = !registro;
  $("olvide").hidden = registro;
  $("loginBoton").textContent = registro ? "Crear cuenta ✨" : "Entrar";
  $("loginPass").autocomplete = registro ? "new-password" : "current-password";
  errorLogin("");
});

$("formLogin").onsubmit = (e) => {
  e.preventDefault();
  const email = $("loginEmail").value.trim();
  const pass = $("loginPass").value;
  conCarga($("loginBoton"), async () => {
    try {
      errorLogin("");
      if (modoLogin() === "registro") await Auth.registrar($("loginNombre").value.trim(), email, pass);
      else await Auth.entrar(email, pass);
      // Lo demás lo decide alCambiarUsuario (main.js)
    } catch (err) {
      errorLogin(Auth.mensajeError(err));
    }
  });
};

$("olvide").onclick = () => {
  const email = $("loginEmail").value.trim();
  if (!email) return errorLogin("Escribe tu correo arriba y vuelve a pulsar.");
  conCarga($("olvide"), async () => {
    try {
      await Auth.recuperar(email);
      errorLogin("");
      toast("📬 Te hemos enviado un correo para cambiar la contraseña");
    } catch (err) {
      errorLogin(Auth.mensajeError(err));
    }
  });
};

$("invitado").onclick = () => entrarComo({ id: "invitado", nombre: "Invitado", email: "" });

// ---------- Verificación ----------

$("yaVerifique").onclick = () => conCarga($("yaVerifique"), async () => {
  const usuario = await Auth.recargar();
  if (usuario.emailVerified) entrarConFirebase(usuario);
  else toast("Aún no está verificado. Revisa tu correo 📬");
});

$("reenviar").onclick = () => conCarga($("reenviar"), async () => {
  try {
    await Auth.reenviarVerificacion();
    toast("📬 Correo reenviado");
  } catch (err) {
    toast(Auth.mensajeError(err));
  }
});

$("otraCuenta").onclick = () => Auth.salir();
