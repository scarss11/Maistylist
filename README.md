# MAISTYLIST · Página de reservas

Página de reservas de MAISTYLIST · Estilista Integral. Al entrar se ve la foto de un servicio en grande, se desliza de lado para ver los demás, y la cita se agenda y se envía por WhatsApp.

## Estructura

```
maistylist-web/
├── index.html                  ← la página (estructura)
├── manifest.webmanifest        ← permite "instalarla" en el celular
├── README.md
└── assets/
    ├── css/
    │   └── estilos.css         ← colores, tipografías y diseño
    ├── js/
    │   ├── config.js           ← WhatsApp y horario  ✏️ EDITAR
    │   ├── servicios.js        ← servicios y duraciones aproximadas  ✏️ EDITAR
    │   └── app.js              ← funcionamiento (no hace falta tocarlo)
    └── img/
        ├── marca/              ← logo (claro para fondo oscuro, oscuro para fondo crema), favicon, íconos e imagen para compartir
        └── servicios/
            ├── nuevas/         ← fotos nuevas verticales (aquí van las de Canva)
            └── actuales/       ← fotos anteriores (se usan si falta una nueva)
```

## Colores de la marca

| Color | Código | Dónde se usa |
|---|---|---|
| Negro carbón | `#101111` | portada, barra superior, pie de página, textos |
| Vino profundo | `#5D1E21` | barra de resumen, números de los pasos, hora elegida, encabezado de la agenda |
| Dorado antiguo | `#A6824A` | botones, detalles, servicio y día elegidos |
| Crema suave | `#E6E2DA` | fondo de las secciones y textos sobre fondo oscuro |

Tipografías: Cormorant Garamond (títulos, en cursiva como en la paleta) y Jost (textos).

## Las dos vistas

- **Servicios** (`#inicio`): las categorías agrupadas en Cabello, Rostro, Cuerpo y Manos y pies, con atajos arriba. Cada categoría tiene una foto pequeña, un resumen y el botón "Ver servicios", que despliega todo lo que incluye (nombre, qué es y tiempo aproximado) con un botón "Agendar" en cada servicio.
- **Agendar** (`#agendar`): se elige uno o varios servicios dentro de cada categoría, luego el día, la hora y los datos; la cita se envía por WhatsApp. No se muestran precios.

## Fotos de las categorías (formato horizontal 16:9)

Cada categoría busca su foto en `assets/img/servicios/nuevas/`. Si no está, usa la de respaldo: una foto anterior relacionada o una ilustración dorada.

| Categoría | Archivo | Foto en Canva |
|---|---|---|
| Colorimetría | `color.jpg` | https://www.canva.com/M/MAHc1W3PPJ8 (sin personas) |
| Alisados | `alisados.jpg` | https://www.canva.com/M/MAHc1RVz0Sw (sin personas) |
| Hidratación capilar | `hidratacion.jpg` | pendiente · se muestra una ilustración |
| Cortes | `cortes.jpg` | pendiente · se muestra una ilustración |
| Peinados | `peinados.jpg` | pendiente · se muestra la foto anterior de cepillado |
| Maquillaje | `maquillaje.jpg` | pendiente · se muestra la foto anterior de maquillaje |
| Depilación | `depilacion.jpg` | pendiente · se muestra la foto anterior de cera |
| Manicura y pedicura | `manos-pies.jpg` | pendiente · se muestra la foto anterior de manos |

Pasos: abre el enlace, descarga en JPG, renombra como dice la tabla y guárdala en `assets/img/servicios/nuevas/`.

## Configuración

1. **WhatsApp**: en `assets/js/config.js`, escribe el número en `WHATSAPP` con indicativo y sin espacios (ej. `'573001234567'`).
2. **Horario**: en el mismo archivo, ajusta `HORARIO` (los días con `null` salen como cerrados).
3. **Servicios**: en `assets/js/servicios.js`. Cada categoría tiene su lista de servicios con nombre, qué incluye y duración aproximada. Los que trae son una base de ejemplo: ajústalos a lo que realmente ofreces.

> Los cupos por día y hora son simulados. Para mostrar la disponibilidad real hay que conectar la página a la agenda (el sistema de Google que usa la página actual).

## Publicar en GitHub Pages

1. Sube todo el contenido de `maistylist-web/` a la raíz del repositorio.
2. En el repositorio: **Settings → Pages → Branch: main / (root) → Save**.
3. En un par de minutos queda en `https://<usuario>.github.io/<repositorio>/`.

Para probar en tu computador basta con abrir `index.html` en el navegador.
