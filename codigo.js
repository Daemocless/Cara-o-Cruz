function iniciarJuego() {
  const seleccion = document.querySelector('input[name="choice"]:checked');
  const info = document.getElementById("infoText");
  const imagen = document.getElementById("coinImage");
  const button = document.getElementById("start"); //
  if (!seleccion) {
    info.innerText = "¡Elige una opción!";
    return;
  }

  button.disabled = true;
  info.innerText = "Lanzando...";

  const tiempoTotal = Math.floor(Math.random() * 1001) + 1000;

  let cara = true;
  const animacion = setInterval(() => {
    imagen.src = cara ? "assets/cara.webp" : "assets/cruz.webp";
    cara = !cara;
  }, 200);

  setTimeout(() => {
    clearInterval(animacion);
    const resultado = Math.random() < 0.5 ? "cara" : "cruz";
    imagen.src = "assets/" + resultado + ".webp";

    info.innerHTML =
      seleccion.value === resultado ? "¡GANASTE!" : "PERDISTE...";

    button.disabled = false;
  }, tiempoTotal);
}
