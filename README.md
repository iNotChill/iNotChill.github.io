# Omar Rodrigo — portafolio

Mi portafolio personal. Estudio Ingeniería de Sistemas de Información en la UPC (8.º ciclo) y me enfoco en el análisis de datos, la banca digital y las fintech.

**Ver en vivo → [inotchill.github.io](https://inotchill.github.io)**

![Portada del portafolio](img/og-cover.jpg)

## La idea

Quería un sitio que se sintiera hecho a mano y no salido de una plantilla. Por eso tiene un estilo editorial cálido: fondo de papel con grano sutil, tinta casi negra y un solo color de acento (terracota). Los títulos van en serif, hay notas escritas a mano y la foto es una polaroid pegada con cinta.

## Qué tiene

- **Bilingüe ES/EN**: detecta el idioma del navegador y recuerda tu elección.
- **Modo claro y oscuro**: sigue la preferencia del sistema, con una versión oscura igual de cálida.
- **Responsive**: funciona en escritorio y en móvil, con menú desplegable.
- **Animaciones suaves**: entrada del hero, subrayado que se dibuja solo y aparición al hacer scroll. Todo se desactiva si el visitante prefiere menos movimiento (`prefers-reduced-motion`).
- **Hora local de Lima** en el pie de página.
- **CV y certificaciones** para ver o descargar.
- **Sin frameworks ni dependencias**: HTML, CSS y JavaScript puro.

## Tipografía y color

| | |
|---|---|
| Títulos | [Fraunces](https://fonts.google.com/specimen/Fraunces) |
| Texto | [DM Sans](https://fonts.google.com/specimen/DM+Sans) |
| Notas a mano | [Caveat](https://fonts.google.com/specimen/Caveat) |
| Papel / tinta / acento | `#f3eee5` · `#1e1b17` · `#c4532f` |

## Estructura

```
├── index.html        # Página principal
├── css/style.css     # Estilos (variables de color, modo oscuro, responsive)
├── js/main.js        # Traducciones ES/EN, menú móvil, animaciones, hora de Lima
├── img/              # Foto, portada, imágenes de proyectos y favicon
├── cv/               # Currículum en PDF
└── certs/            # Certificaciones
```

Para cambiar o traducir un texto, edita el objeto `translations` en `js/main.js`.

## Ejecutar localmente

```bash
python3 -m http.server 5500
```

Luego abre [http://localhost:5500](http://localhost:5500).

---

Hecho en Lima por **Omar Alonzo Rodrigo Calderón** · [LinkedIn](https://www.linkedin.com/in/omar-alonzo-rodrigo-calderon-b128032a8) · [GitHub](https://github.com/iNotChill)
