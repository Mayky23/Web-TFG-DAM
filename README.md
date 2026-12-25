# Web TFG-DAM

![License](https://img.shields.io/badge/license-MIT-green)
![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white)
![Version](https://img.shields.io/badge/version-1.1-blue)

Página web desarrollada como parte del **Trabajo de Fin de Grado (TFG) del ciclo de Desarrollo de Aplicaciones Multiplataforma (DAM)**.

## Descripción

Sitio web estático que sirve de escaparate de **Glory Star Company**, el proyecto de TFG. Se adapta a móvil y escritorio.

| Página | Contenido |
| --- | --- |
| `index` | Portada, juegos y jugador del mes |
| `store` | Tienda de merchandising con carrito |
| `pagos` | Resumen del pedido y pago simulado |
| `login` | Formulario de registro de demostración |
| `support` | Contacto con soporte |
| `aboutus` | El equipo |

> [!NOTE]
> Es una demostración: no hay servidor, no se cobra nada y no se guardan cuentas. El pago solo acepta el número de tarjeta de prueba `4242 4242 4242 4242`. El formulario de soporte abre tu programa de correo; la dirección se cambia en `js/support.js`.

## Estructura

```
Web-TFG-DAM/
├── index.html   # Redirige a html/index.html
├── html/        # Páginas
├── css/         # base.css y panel.css son comunes; el resto, uno por página
├── js/          # carrito.js lo comparten la tienda y el pago
└── img/         # Imágenes, logos y merchandising
```

## Uso

Al ser un sitio estático, basta con abrir `index.html` en el navegador o servir la carpeta en local:

```bash
python -m http.server 8000
```

---

## Licencia

Distribuido bajo licencia [MIT](LICENSE). © 2026 Miguel Ángel Roldán de Haro ([Mayky23](https://github.com/Mayky23)).
