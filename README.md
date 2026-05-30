# Café Aroma — Landing Page

Landing page de una sola página para cafetería de especialidad. Mobile-first, accesible (WCAG) y optimizada para SEO.

## Estructura del proyecto

```
├── index.html          # Estructura semántica HTML5
├── css/
│   └── styles.css      # Estilos modulares (variables CSS, responsive)
├── js/
│   └── main.js         # Navegación, filtros, formulario, animaciones
└── README.md
```

## Cómo ver el sitio

Abre `index.html` directamente en el navegador, o usa un servidor local:

```bash
npx serve .
```

## Personalización

| Elemento | Dónde cambiar |
|----------|---------------|
| Nombre de la cafetería | `index.html` — logo y títulos |
| Menú y precios | `index.html` — sección `#menu` |
| Dirección y horarios | `index.html` — sección `#ubicacion` |
| Google Maps | iframe en `#ubicacion` — genera embed en [Google Maps](https://www.google.com/maps) |
| WhatsApp | enlace `wa.me` al final de `index.html` |
| Colores | `css/styles.css` — variables en `:root` |
| Imágenes | URLs de Unsplash en CSS o sustituye por archivos locales en `/assets` |

## Conectar el formulario

El formulario valida en el cliente y simula el envío. Para producción, integra con:

- [Formspree](https://formspree.io)
- [EmailJS](https://www.emailjs.com)
- Tu propio backend (API REST)

## Accesibilidad

- Enlace "Saltar al contenido"
- Roles ARIA y etiquetas en navegación y formulario
- Contraste de colores en paleta cálida
- `prefers-reduced-motion` desactiva animaciones
- Navegación por teclado (Escape cierra menú móvil)

## Licencia

Proyecto de demostración — libre para uso y modificación.
