/* =========================================================
   MAISTYLIST · SERVICIOS (sin precios)
   Cada categoría:
   - grupo: bajo qué título aparece (Cabello, Rostro, Cuerpo, Manos y pies)
   - foto: archivo en assets/img/servicios/nuevas/
   - respaldo: lo que se muestra mientras no exista la foto nueva
   - items: cada servicio que se puede agendar
       n = nombre, d = qué incluye, min = duración mínima en minutos
       max = duración máxima, solo si el tiempo es un rango
   ========================================================= */

const SERVICIOS = [
  { id:'color', grupo:'Cabello', nombre:'Diseño de color',
    resumen:'Tintura, mechas y técnicas de color hechas a tu medida, siempre con diagnóstico previo.',
    foto:'color.jpg', respaldo:'ilustraciones/color.svg',
    items:[
      { n:'Tinte completo', d:'Color uniforme de raíz a puntas, con diagnóstico de tono.', min:60 },
      { n:'Retoque de raíz', d:'Cubre el crecimiento manteniendo tu color.', min:60 },
      { n:'Balayage', d:'Iluminación degradada hecha a mano. El diseño se define en el diagnóstico.', min:180, max:240 },
      { n:'Mechas o reflejos', d:'Luces finas o marcadas para dar dimensión al cabello.', min:180, max:240 },
      { n:'Baño de color', d:'Refresca el tono y neutraliza reflejos no deseados.', min:30 }
    ] },

  { id:'alisados', grupo:'Cabello', nombre:'Aminoácidos y keratina',
    resumen:'Keratina y alineamiento cuticular para un cabello liso, suave y manejable.',
    foto:'alisados.jpg', respaldo:'ilustraciones/alisados.svg',
    items:[
      { n:'Aplicación de keratina', d:'Deja el cabello liso, brillante y sin frizz.', min:240, max:300 },
      { n:'Alineamiento cuticular (bioplastia)', d:'Alinea la cutícula y alisa el cabello.', min:240, max:300 }
    ] },

  { id:'hidratacion', grupo:'Cabello', nombre:'Hidratación capilar',
    resumen:'Tratamientos profundos para cabello seco, procesado o con puntas maltratadas.',
    foto:'hidratacion.jpg', respaldo:'ilustraciones/hidratacion.svg',
    items:[
      { n:'Hidratación profunda', d:'Mascarilla intensiva para devolver suavidad.', min:40 },
      { n:'Nutrición y reconstrucción capilar', d:'Repara cabellos dañados por químicos o calor.', min:40 },
      { n:'Cauterización', d:'Sella la cutícula y reduce el quiebre.', min:40 }
    ] },

  { id:'cortes', grupo:'Cabello', nombre:'Cortes',
    resumen:'Diseño de corte para dama y caballero, según tu rostro y tu día a día.',
    foto:'cortes.jpg', respaldo:'ilustraciones/cortes.svg',
    items:[
      { n:'Diseño de corte dama', d:'Corte con asesoría según tu rostro y estilo.', min:40, max:60 },
      { n:'Diseño de corte caballero', d:'Corte a tu medida.', min:30, max:45 }
    ] },

  { id:'peinados', grupo:'Cabello', nombre:'Peinados',
    resumen:'Ondas, recogidos y trenzas para el día a día o para tu evento.',
    foto:'peinados.jpg', respaldo:'actuales/cabello.jpg',
    items:[
      { n:'Cepillado + ondas', d:'Cepillado con ondas suaves o marcadas.', min:120 },
      { n:'Recogidos', d:'Moños y semirecogidos para grados, bodas y fiestas.', min:120 },
      { n:'Trenzas', d:'Trenzas decorativas o de diario.', min:30, max:240 },
      { n:'Cepillado + evento social', d:'Peinado con cepillado para un evento.', min:90, max:120 }
    ] },

  { id:'planchado', grupo:'Cabello', nombre:'Cepillado y/o planchado',
    resumen:'Cabello liso con cepillo o plancha.',
    foto:'planchado.jpg', respaldo:'actuales/cabello.jpg',
    items:[
      { n:'Cepillado y/o planchado', d:'Alisado con cepillo o plancha.', min:30, max:60 }
    ] },

  { id:'maquillaje', grupo:'Rostro', nombre:'Maquillaje',
    resumen:'Maquillaje social que resalta tus rasgos y dura toda la jornada.',
    foto:'maquillaje.jpg', respaldo:'actuales/maquillaje.jpg',
    items:[
      { n:'Maquillaje social', d:'Natural y luminoso para reuniones o el día.', min:60, max:90 }
    ] },

  { id:'depilacion', grupo:'Cuerpo', nombre:'Depilación',
    resumen:'Depilación con cera para rostro y cuerpo, rápida y cuidadosa.',
    foto:'depilacion.jpg', respaldo:'actuales/depilacion.jpg',
    items:[
      { n:'Cejas', d:'Limpieza y forma con cera.', min:15, max:20 },
      { n:'Bozo', d:'Zona del bozo con cera suave.', min:10, max:15 },
      { n:'Axilas', d:'Depilación completa de axilas.', min:20 },
      { n:'Media pierna', d:'De la rodilla al tobillo.', min:30, max:45 },
      { n:'Pierna completa', d:'Pierna entera.', min:60, max:75 },
      { n:'Bikini', d:'Línea de bikini.', min:45, max:60 }
    ] },

  { id:'manos', grupo:'Manos y pies', nombre:'Manicura y pedicura',
    resumen:'Manicura y pedicura tradicional, y manicura semipermanente.',
    foto:'manos-pies.jpg', respaldo:'actuales/unas.jpg',
    items:[
      { n:'Manicura tradicional', d:'Limpieza, cutícula y esmalte tradicional.', min:60 },
      { n:'Manicura semipermanente', d:'Limpieza, cutícula y esmalte semipermanente.', min:120 },
      { n:'Pedicura tradicional', d:'Limpieza, exfoliación y esmalte tradicional.', min:60 },
      { n:'Retiro de semipermanente', d:'Retiro cuidadoso sin dañar la uña.', min:20 }
    ] }
];
