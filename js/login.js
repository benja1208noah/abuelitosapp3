// JSON fijo del usuario
const usuario = {
  nombre: "marisol andrada"
};

// Referencias
const inputNombre = document.getElementById("inputNombre");
const btnEntrar = document.getElementById("btnEntrar");
const mensajeError = document.getElementById("mensajeError");

// Al presionar "Entrar"
btnEntrar.addEventListener("click", () => {

  const nombreIngresado = inputNombre.value.trim();

  if (nombreIngresado.toLowerCase() === usuario.nombre.toLowerCase()) {
    // Guardar sesión simulada
    localStorage.setItem("sesionActiva", "1");

    // Ir al home
    window.location.href = "home.html";
  } else {
    mensajeError.textContent = "Nombre incorrecto. Intente nuevamente.";
  }
});
