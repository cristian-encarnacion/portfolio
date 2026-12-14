# Estilos, diseño visual y animaciones (Sistema Nido)

El sistema visual del portfolio adapta el design system **Nido** (inspirado en escritorios Hyprland: formas redondeadas, atmósfera tranquila y rosa malva como acento) implementado íntegramente en **CSS modular puro** con Custom Properties para tema claro y oscuro.

---

## Contenedor y retícula

- **Ancho de contenedor (`--container`):** `70%` del ancho de pantalla en escritorio/tablet (`90%` en móvil `<= 640px`), aplicado de manera uniforme en cabecera, secciones y pie de página.
- **Imágenes acordes a su contenedor:** tarjetas de proyecto y miniaturas con recorte limpio a sangre (`object-fit: cover`, `object-position: top center`), carrusel principal de cada proyecto al `100%` del ancho manteniendo su proporción natural y lightbox ajustado a la captura completa.
- **Reserva y estilo de scroll:** `scrollbar-gutter: stable` en `html` para evitar saltos de layout al abrir modales o cambiar de página, combinado con barra de desplazamiento fina personalizada en tonos Nido (`scrollbar-width: thin` y `::-webkit-scrollbar`).
- **Separación modular:** `4 · 8 · 12 · 16 · 24 · 32 px`.
- **Radios Nido:** `10px` (filas), `14px` (ventanas y tarjetas), `18px` (paneles elevados) y `999px` (botones píldora).
- **Bordes de ventana:** `2px` sólidos en `--nido-line`, iluminados con `--nido-primary` al activar o pasar el puntero.

---

## Paleta Nido (Claro · Oscuro)

Definida en `src/styles/core/tokens.css`. El rosa malva (`--nido-primary`) se usa como relleno con texto oscuro encima (`--nido-primary-fg`); para texto sobre fondos claros se emplea `--nido-ink` para asegurar contraste legible.

| Token | Tema claro | Tema oscuro | Uso |
|---|---|---|---|
| `primary` | `#E6C7D7` | `#E6C7D7` | Relleno de botones primarios, bordes activos y acentos |
| `ink` | `#8A4569` | `#E6C7D7` | Texto de acento, kickers, enlaces y foco |
| `bg` | `#FAF5F8` | `#171215` | Lienzo base |
| `surface` | `#FFFFFF` | `#211A1F` | Superficies de tarjetas y ventanas |
| `raised` | `#F3E9EF` | `#2D232A` | Paneles elevados, barras de terminal y filas activas |
| `fg` | `#2A1F27` | `#F4EAF0` | Texto principal |
| `muted` | `#6E5C68` | `#B7A3AF` | Metadatos y texto secundario |
| `line` | `#E5D5DE` | `#43343E` | Líneas divisorias y bordes |
| `ok` | `#2F6B4F` | `#8FD0AE` | Estado activo / disponible (`●`) |
| `warn` | `#8A5A0A` | `#E8BC72` | Estado en progreso (`◐`) |
| `bad` | `#A8323E` | `#F29AA1` | Estado bloqueado (`✖`) |

### Gestión del tema claro/oscuro

1. En `BaseLayout.astro`, un `<script is:inline>` en `<head>` lee `localStorage.getItem('theme')` o cae en `prefers-color-scheme` antes del primer pintado para evitar parpadeos.
2. `ThemeToggle.tsx` alterna `document.documentElement.dataset.theme` entre `light` y `dark` y guarda la preferencia.

---

## Tipografía

- **Display y títulos (`--font-display`)**: `Quicksand` (600/700, empaquetada localmente con `@fontsource/quicksand`).
- **Interfaz y lectura (`--font-sans`)**: `Nunito` (400/500/600/700, empaquetada localmente con `@fontsource/nunito`).
- **Terminal, fechas y métricas (`--font-mono`)**: `JetBrains Mono` en WOFF2 local (`src/assets/fuentes/jetbrains-mono.woff2`) con `font-variant-numeric: tabular-nums`.

---

## Fondos animados, View Transitions y movimiento

Toda la capa de movimiento (`src/styles/core/animations.css`) anima únicamente propiedades de compositor (`transform` y `opacity`) con transiciones base de `180ms ease`.

1. **Fondo atmosférico animado (`.ambient-bg`)**: malla punteada suave de `32px`, haz diagonal y tres orbes malva/ciruela difusos que flotan lentamente (`transition:persist` entre rutas).
2. **Transiciones entre vistas (`ClientRouter`)**: navegación rápida (`140ms`) entre páginas y morfología compartida (`view-transition-name`) entre las tarjetas de proyecto y su ficha de detalle.
3. **Cinta divisoria (`.marquee-strip`)** y **progreso de lectura (`.header-progress`)**: cinta continua pausable con hover y barra de `2px` en la cabecera.
4. **Revelados en scroll (`[data-reveal]`)** y **spotlight en tarjetas**: observador progresivo reinicializado en `astro:page-load` y halo malva sutil en `.project-card` para punteros finos.

---

## Accesibilidad e impresión

- **`prefers-reduced-motion: reduce`**: detiene todas las animaciones continuas, revelados y transiciones.
- **Foco visible (`:focus-visible`)**: anillo de `2px` en `--color-focus`.
- **Impresión A4 (`src/styles/pages/cv.css`)**: oculta `.ambient-bg`, `.marquee-strip`, `.header-progress`, cabecera y pie para generar un PDF limpio sobre blanco.
