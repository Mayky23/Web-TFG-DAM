# Changelog

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [1.1.0] - 2026-12-25

### Añadido
- Carrito: las cantidades de la tienda llegan a la página de pago, con el total. Antes no servían para nada.
- Diseño adaptado a móvil. Antes la página se salía de la pantalla.
- Avisos de que el registro y el pago son una demostración.
- `index.html` en la raíz.

### Corregido
- El menú abría una pestaña nueva en cada clic. Ahora son enlaces normales, que también funcionan con el teclado.
- El formulario de soporte decía "enviado" aunque estuviera vacío y no enviaba nada.
- En la página de registro faltaba cerrar el formulario.

### Cambiado
- Los estilos repetidos en cada página están en `css/base.css` y `css/panel.css`.
- Todos los textos están en español.

### Eliminado
- `js/aboutus.js` y `js/login.js`, que ya no se usan.

## [1.0.0] - 2024-03-23

- Web del TFG de DAM: inicio, tienda, pagos, registro, soporte y equipo.

[1.1.0]: https://github.com/Mayky23/Web-TFG-DAM/releases/tag/v1.1.0
[1.0.0]: https://github.com/Mayky23/Web-TFG-DAM/releases/tag/v1.0.0
