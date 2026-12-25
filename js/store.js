const cantidades = Carrito.leer();
const resumen = document.getElementById("resumenCarrito");
const comprar = document.getElementById("comprar");

function actualizarResumen() {
    const unidades = Carrito.unidades(cantidades);
    resumen.textContent = unidades === 0
        ? "Tu carrito está vacío."
        : `${unidades} ${unidades === 1 ? "producto" : "productos"}, ${Carrito.euros(Carrito.total(cantidades))}`;
    comprar.hidden = unidades === 0;
}

document.querySelectorAll(".item").forEach((item) => {
    const id = item.dataset.producto;
    const contador = item.querySelector(".counter");
    const quitar = item.querySelector(".decrement");
    const anadir = item.querySelector(".increment");

    function cambiar(diferencia) {
        cantidades[id] += diferencia;
        Carrito.guardar(cantidades);
        mostrar();
    }

    function mostrar() {
        contador.textContent = cantidades[id];
        quitar.disabled = cantidades[id] === 0;
        anadir.disabled = cantidades[id] === Carrito.maximo;
        actualizarResumen();
    }

    item.querySelector(".precio").textContent = Carrito.euros(Carrito.productos[id].precio);
    quitar.addEventListener("click", () => cambiar(-1));
    anadir.addEventListener("click", () => cambiar(1));
    mostrar();
});
