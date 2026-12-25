const pedido = Carrito.leer();
const lista = document.getElementById("pedido");
const total = document.getElementById("total");
const formularioPago = document.getElementById("formularioPago");

for (const [id, cantidad] of Object.entries(pedido)) {
    if (cantidad > 0) {
        const { nombre, precio } = Carrito.productos[id];
        const linea = document.createElement("li");
        linea.textContent = `${cantidad} × ${nombre}: ${Carrito.euros(cantidad * precio)}`;
        lista.append(linea);
    }
}

if (Carrito.unidades(pedido) === 0) {
    total.textContent = "Tu carrito está vacío.";
    formularioPago.hidden = true;
} else {
    total.textContent = `Total: ${Carrito.euros(Carrito.total(pedido))}`;
    formularioPago.addEventListener("submit", () => Carrito.guardar({}));
}
