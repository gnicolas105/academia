// Para sumar una clase: agregá un renglón con el título y el código del video de YouTube.
const CURSOS = [
  {
    id: "grandma2", area: "Iluminación", titulo: "grandMA2 onPC desde cero",
    resumen: "Programá luces en tu computadora, sin consola. Escenas, fades, efectos, MAtricks y móviles.",
    clases: [
      { titulo: "Primeros pasos: tu primer efecto sin consola", video: "s66XR1QHeWM" },
      { titulo: "Fades y escenas automáticas (cues)", video: "HdeCZAsueYk" },
      { titulo: "Efectos: fase, velocidad y chase", video: "a7VJD30k65k" },
      { titulo: "Pares e impares y MAtricks", video: "yJ2W_69JxXk" },
      { titulo: "Cabezas móviles, posiciones y círculos", video: "Uv_7dQrc6yg" },
    ],
  },
  { id: "audio", area: "Audio en vivo", titulo: "Sonido en vivo", resumen: "Encendido, ganancia, micrófonos y problemas típicos del show.", clases: [] },
  { id: "visuales", area: "Visuales", titulo: "Pantallas LED", resumen: "Resolución, brillo y contenido para que se vea bien.", clases: [] },
];

// Curso pago. "listo: true" cuando el módulo ya está grabado.
const PAGO = {
  titulo: "Armá un show completo en grandMA2 onPC",
  bajada: "De la hoja en blanco a un show sincronizado con la música, paso a paso y en español.",
  precio: "$30.000",
  muestra: "ewpH8rTMRyk",
  modulos: [
    { titulo: "El show ordenado", clases: "Rider y patch · Grupos · Numeración que no se rompe", logro: "Armar la base de cualquier show", listo: true },
    { titulo: "Presets para improvisar", clases: "Color, posición, gobo y beam · Presets globales y selectivos · Actualizarlos en otra sala", logro: "Reacomodar el show en minutos" },
    { titulo: "Vistas y pantalla de trabajo", clases: "Guardar vistas · Macros de limpieza y de vistas", logro: "Operar sin buscar ventanas" },
    { titulo: "Ejecutores y páginas", clases: "Secuencias, chasers y masters · Flash, temp y speed master · Organización por página", logro: "Manejar una fecha en vivo" },
    { titulo: "Efectos con intención", clases: "MAtricks aplicado · Efectos en presets · Intro, estrofa y estribillo", logro: "Que las luces acompañen el tema" },
    { titulo: "Cues con tiempos", clases: "Fade y delay por cue · Trigger automático · MIB", logro: "Tener secuencias que corren limpias" },
    { titulo: "Timecode", clases: "Grabar un tema · Corregir eventos", logro: "Sincronizar un show con la música" },
    { titulo: "El día del show", clases: "Backup · Cambiar equipos (clonar y reemplazar) · Errores comunes", logro: "Resolver imprevistos" },
  ],
};
