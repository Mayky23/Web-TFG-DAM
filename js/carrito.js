// Productos y carrito, compartidos por la tienda y la página de pago.
// El carrito se conserva hasta que se cierra la pestaña.
const Carrito = {
    productos: {
        camiseta: { nombre: "Camiseta", precio: 25 },
        libreta: { nombre: "Libreta", precio: 25 },
        taza: { nombre: "Taza", precio: 25 },
        llavero: { nombre: "Llavero", precio: 25 }
    },
    maximo: 99,

    leer() {
        let guardado = {};
        try {
            guardado = JSON.parse(sessionStorage.getItem("carrito")) || {};
        } catch (error) {
            // Contenido dañado o almacenamiento bloqueado: se empieza con el carrito vacío.
        }
        const cantidades = {};
        for (const id of Object.keys(this.productos)) {
            const cantidad = Math.trunc(Number(guardado[id])) || 0;
            cantidades[id] = Math.min(this.maximo, Math.max(0, cantidad));
        }
        return cantidades;
    },

    guardar(cantidades) {
        try {
            sessionStorage.setItem("carrito", JSON.stringify(cantidades));
        } catch (error) {
            console.error("No se ha podido guardar el carrito:", error);
        }
    },

    unidades(cantidades) {
        return Object.values(cantidades).reduce((suma, cantidad) => suma + cantidad, 0);
    },

    total(cantidades) {
        return Object.entries(cantidades).reduce((suma, [id, cantidad]) => suma + cantidad * this.productos[id].precio, 0);
    },

    euros(importe) {
        return importe.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
    }
};
