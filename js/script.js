// Imágenes de la portada: cada botón muestra la suya.
const imagenMostrada = document.getElementById("imagenMostrada");
const botones = document.querySelectorAll(".paginacion button");

botones.forEach((boton, indice) => {
    boton.addEventListener("click", () => {
        imagenMostrada.src = "../img/" + boton.dataset.imagen;
        imagenMostrada.alt = `Imagen ${indice + 1} de ${botones.length}`;
        botones.forEach((otro) => otro.removeAttribute("aria-current"));
        boton.setAttribute("aria-current", "true");
    });
});
