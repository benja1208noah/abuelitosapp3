const chatCont = document.getElementById("chatContainer");
const input = document.getElementById("chatInput");
const btn = document.getElementById("enviarBtn");

btn.addEventListener("click", enviarMensaje);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") enviarMensaje();
});

function enviarMensaje() {
  const texto = input.value.trim();
  if (texto === "") return;
  
  agregarMensaje(texto, "user");
  input.value = "";
  
  setTimeout(() => responder(texto), 600);
}

function agregarMensaje(texto, tipo) {
  const div = document.createElement("div");
  div.classList.add("mensaje", tipo);
  div.textContent = texto;
  chatCont.appendChild(div);
  chatCont.scrollTop = chatCont.scrollHeight;
}

function responder(texto) {
  texto = texto.toLowerCase();
  let respuesta = "";

  if (texto.includes("llamar")) {
    respuesta = "Para hacer una llamada:\n1. Abra la app Teléfono.\n2. Toque el botón del teclado.\n3. Marque el número.\n4. Toque Llamar. 📞";
  }
  else if (texto.includes("whatsapp")) {
    respuesta = "Para usar WhatsApp:\n1. Abra la app.\n2. Toque un contacto.\n3. Escriba un mensaje.\n4. Toque Enviar. 💬";
  }
  else if (texto.includes("video")) {
    respuesta = "Para hacer una videollamada:\n1. Entre a WhatsApp.\n2. Elija el contacto.\n3. Toque el botón de 📹 cámara.";
  }
  else if (texto.includes("contactos")) {
    respuesta = "Puede ver sus contactos desde el menú inferior → Contactos 👨‍👩‍👧.";
  }
  else {
    respuesta = "Lo siento, no entendí bien. ¿Podría repetirlo de otra manera? 😊";
  }

  agregarMensaje(respuesta, "bot");
}

// Botones rápidos
function respuestaRapida(tipo) {
  if (tipo === "cómo llamar") responder("llamar");
  if (tipo === "whatsapp") responder("whatsapp");
  if (tipo === "video") responder("video");
  if (tipo === "contactos") responder("contactos");
}