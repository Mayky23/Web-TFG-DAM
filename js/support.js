// No hay servidor: al enviar se abre el programa de correo con el mensaje ya escrito.
// Cambia la dirección por la del equipo.
const CORREO_SOPORTE = "soporte@example.com";

document.getElementById("formulario").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(evento.target);
    const asunto = `Soporte: mensaje de ${datos.get("nombre")}`;
    const cuerpo = `${datos.get("mensaje")}\n\nResponder a: ${datos.get("email")}`;

    document.getElementById("estadoFormulario").textContent = "Se ha abierto tu programa de correo. Envía el mensaje desde ahí.";
    window.location.href = `mailto:${CORREO_SOPORTE}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
});
