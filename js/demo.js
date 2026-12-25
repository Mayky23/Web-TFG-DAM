// Formularios de demostración: se validan, pero no envían ni guardan nada.
document.querySelectorAll("form[data-demo]").forEach((formulario) => {
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        formulario.reset();
        formulario.querySelector("button").disabled = true;
        formulario.querySelector(".estado").textContent = formulario.dataset.demo;
    });
});
