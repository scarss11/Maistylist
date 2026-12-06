/* =========================================================
   MAISTYLIST · SERVICIOS (sin precios)
   Cada categoría:
   - grupo: bajo qué título aparece (Cabello, Rostro, Cuerpo, Manos y pies)
   - foto: archivo en assets/img/servicios/nuevas/
   - respaldo: lo que se muestra mientras no exista la foto nueva
   - items: cada servicio que se puede agendar
       n = nombre, d = qué incluye, min = duración aproximada en minutos
   Los servicios y tiempos son una base de ejemplo: ajústalos a los tuyos.
   ========================================================= */

const SERVICIOS = [
  { id:'color', grupo:'Cabello', nombre:'Colorimetría',
    resumen:'Tintura, mechas y técnicas de color hechas a tu medida, siempre con diagnóstico previo.',
    foto:'color.jpg', respaldo:'ilustraciones/color.svg',
    items:[
      { n:'Tinte completo', d:'Color uniforme de raíz a puntas, con diagnóstico de tono.', min:120 },
      { n:'Retoque de raíz', d:'Cubre canas y crecimiento manteniendo tu color.', min:90 },
      { n:'Balayage', d:'Iluminación degradada hecha a mano. El diseño se define en el diagnóstico.', min:180 },
      { n:'Mechas o reflejos', d:'Luces finas o marcadas para dar dimensión al cabello.', min:150 },
      { n:'Baño de color / matizante', d:'Refresca el tono y neutraliza reflejos no deseados.', min:45 },
      { n:'Corrección de color', d:'Para cambiar o corregir un color anterior. Requiere valoración.', min:240 }
    ] },

  { id:'alisados', grupo:'Cabello', nombre:'Alisados',
    resumen:'Cabello liso, manejable y sin frizz por semanas.',
    foto:'alisados.jpg', respaldo:'ilustraciones/alisados.svg',
    items:[
      { n:'Alisado con keratina', d:'Elimina el frizz y deja el cabello liso y brillante.', min:180 },
      { n:'Alisado orgánico', d:'Alisado con fórmula libre de formol.', min:180 },
      { n:'Botox capilar', d:'Rellena la fibra, reduce volumen y da brillo sin alisar del todo.', min:120 },
      { n:'Retoque de alisado', d:'Mantenimiento de la raíz en cabellos ya alisados.', min:120 }
    ] },

  { id:'hidratacion', grupo:'Cabello', nombre:'Hidratación capilar',
    resumen:'Tratamientos profundos para cabello seco, procesado o con puntas maltratadas.',
    foto:'hidratacion.jpg', respaldo:'ilustraciones/hidratacion.svg',
    items:[
      { n:'Hidratación profunda', d:'Mascarilla intensiva con calor para devolver suavidad.', min:60 },
      { n:'Nutrición y reconstrucción', d:'Repara cabellos dañados por químicos o calor.', min:75 },
      { n:'Cauterización', d:'Sella la cutícula y reduce el quiebre.', min:90 }
    ] },

  { id:'cortes', grupo:'Cabello', nombre:'Cortes',
    resumen:'Cortes pensados para tu rostro, tu tipo de cabello y tu día a día.',
    foto:'cortes.jpg', respaldo:'ilustraciones/cortes.svg',
    items:[
      { n:'Corte de dama', d:'Corte con asesoría según tu rostro y estilo.', min:60 },
      { n:'Corte de puntas', d:'Sanea las puntas manteniendo el largo.', min:30 },
      { n:'Cambio de look', d:'Corte con transformación completa de forma o largo.', min:75 },
      { n:'Flequillo', d:'Diseño o mantenimiento del flequillo.', min:20 }
    ] },

  { id:'peinados', grupo:'Cabello', nombre:'Peinados',
    resumen:'Para el día a día o para tu evento especial.',
    foto:'peinados.jpg', respaldo:'actuales/cabello.jpg',
    items:[
      { n:'Cepillado', d:'Cabello liso, con movimiento y brillo.', min:45 },
      { n:'Ondas', d:'Ondas suaves o marcadas con herramienta de calor.', min:60 },
      { n:'Recogido para evento', d:'Moños y semirecogidos para grados, bodas y fiestas.', min:75 },
      { n:'Trenzas', d:'Trenzas decorativas o de diario.', min:45 }
    ] },

  { id:'maquillaje', grupo:'Rostro', nombre:'Maquillaje',
    resumen:'Maquillaje social y para eventos que resalta tus rasgos y dura toda la jornada.',
    foto:'maquillaje.jpg', respaldo:'actuales/maquillaje.jpg',
    items:[
      { n:'Maquillaje social', d:'Natural y luminoso para reuniones o el día.', min:60 },
      { n:'Maquillaje para evento', d:'Más definido y de larga duración para la noche.', min:75 },
      { n:'Maquillaje de quince o grado', d:'Look especial pensado para fotos.', min:90 },
      { n:'Maquillaje de novia', d:'Maquillaje de larga duración para tu boda.', min:120 }
    ] },

  { id:'depilacion', grupo:'Cuerpo', nombre:'Depilación tradicional',
    resumen:'Depilación con cera para rostro y cuerpo, rápida y cuidadosa.',
    foto:'depilacion.jpg', respaldo:'actuales/depilacion.jpg',
    items:[
      { n:'Cejas', d:'Limpieza y forma con cera.', min:15 },
      { n:'Bozo o mentón', d:'Zona del rostro con cera suave.', min:10 },
      { n:'Axilas', d:'Depilación completa de axilas.', min:20 },
      { n:'Media pierna', d:'De la rodilla al tobillo.', min:30 },
      { n:'Pierna completa', d:'Pierna entera.', min:50 },
      { n:'Bikini', d:'Línea de bikini.', min:30 }
    ] },

  { id:'manos', grupo:'Manos y pies', nombre:'Manicura y pedicura',
    resumen:'Acabado tradicional o semipermanente de larga duración.',
    foto:'manos-pies.jpg', respaldo:'actuales/unas.jpg',
    items:[
      { n:'Manicura tradicional', d:'Limpieza, cutícula y esmalte tradicional.', min:45 },
      { n:'Manicura semipermanente', d:'Esmalte en gel que dura hasta 3 semanas.', min:60 },
      { n:'Pedicura tradicional', d:'Limpieza, exfoliación y esmalte tradicional.', min:50 },
      { n:'Pedicura semipermanente', d:'Esmalte en gel de larga duración.', min:60 },
      { n:'Retiro de semipermanente', d:'Retiro cuidadoso sin dañar la uña.', min:20 }
    ] }
];
