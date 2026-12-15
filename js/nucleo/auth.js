// Cuentas con Firebase Authentication: correo + contraseña.
// Firebase envía los correos de verificación y de recuperar contraseña.

const ERRORES_AUTH = {
  "auth/email-already-in-use": "Ese correo ya tiene una cuenta. Prueba a entrar.",
  "auth/invalid-email": "El correo no es válido.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/invalid-credential": "Correo o contraseña incorrectos.",
  "auth/user-not-found": "No hay ninguna cuenta con ese correo.",
  "auth/wrong-password": "Correo o contraseña incorrectos.",
  "auth/missing-email": "Escribe tu correo.",
  "auth/too-many-requests": "Demasiados intentos. Espera un poco y vuelve a probar.",
  "auth/network-request-failed": "Sin conexión a internet.",
};

const Auth = {
  activo: false,

  // alCambiar(usuario | null) se llama al entrar, salir o al abrir la app
  iniciar(alCambiar) {
    this.activo = typeof firebase !== "undefined" && Boolean(FIREBASE_CONFIG.apiKey);
    if (!this.activo) return alCambiar(null);
    firebase.initializeApp(FIREBASE_CONFIG);
    this.auth = firebase.auth();
    this.auth.languageCode = "es";
    this.auth.onAuthStateChanged(alCambiar);
  },

  usuario() {
    return this.auth && this.auth.currentUser;
  },

  async registrar(nombre, email, pass) {
    const { user } = await this.auth.createUserWithEmailAndPassword(email, pass);
    if (nombre) await user.updateProfile({ displayName: nombre });
    await user.sendEmailVerification();
  },

  entrar(email, pass) {
    return this.auth.signInWithEmailAndPassword(email, pass);
  },

  recuperar(email) {
    return this.auth.sendPasswordResetEmail(email);
  },

  reenviarVerificacion() {
    return this.usuario().sendEmailVerification();
  },

  // Vuelve a pedir el usuario a Firebase (para saber si ya verificó el correo)
  async recargar() {
    await this.usuario().reload();
    return this.usuario();
  },

  salir() {
    return this.auth.signOut();
  },

  mensajeError(e) {
    return ERRORES_AUTH[e.code] || "Algo salió mal. Inténtalo de nuevo.";
  },
};
