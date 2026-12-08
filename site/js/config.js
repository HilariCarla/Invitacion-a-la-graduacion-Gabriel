/* ============================================================
   DATOS DE LA INVITACIÓN  ·  edita solo este archivo
   ============================================================ */
window.CONFIG = {
  nombre:     "Juan Gabriel",
  apellidos:  "Hilari Pacosillo",
  promo:      "2026",
  subtitulo:  "Colegio San Martín de Porres · Don Bosco",
  mensaje:    "Después de años de esfuerzo, sueños y mucho aprendizaje, llegó el momento de cerrar una hermosa etapa. Quiero compartirlo con las personas que más quiero.",

  /* Fecha (la cuenta regresiva usa esto). Formato: AAAA-MM-DDTHH:MM:SS-04:00 (hora de Bolivia) */
  fechaISO:   "2026-12-19T00:00:00-04:00",
  fechaTexto: "SÁBADO 19 DE DICIEMBRE · 2026",

  /* 1) Acto de graduación (en el colegio) */
  acto: {
    lugar:   "Colegio: San Martín de Porres · Don Bosco",
    hora:    "Hora por confirmar",
    mapsUrl: ""            // opcional: enlace de Google Maps del colegio (si está vacío, no se muestra el botón)
  },

  /* 2) Celebración familiar (en el salón de eventos) */
  fiesta: {
    lugar:     "Salón de eventos Universo",           // pon aquí el nombre del salón cuando lo sepas
    direccion: "El Alto · Cerca de Cruce Mayo",
    codigo:    "Código Plus: FR94+23Q",
    hora:      "Hora por confirmar",
    mapsUrl:   "https://maps.app.goo.gl/RMyPqDjGPLvxG7946?g_st=aw"
  },

  /* Programa del día (edita, agrega o borra líneas) */
  programa: [
    { hora: "Por confirmar", titulo: "Acto de graduación",     detalle: "Colegio San Martín de Porres · Don Bosco" },
    { hora: "Por confirmar", titulo: "Recepción de invitados", detalle: "Salón de eventos" },
    { hora: "Por confirmar", titulo: "Brindis y corte de torta", detalle: "Junto a mis padrinos y padrinos de torta" },
    { hora: "Por confirmar", titulo: "Almuerzo y celebración familiar", detalle: "¡A compartir y disfrutar!" }
  ],
  vestimenta: "Elegante",
  nota:       "Se ruega puntualidad. Tu presencia es mi mejor regalo.",

  /* Familia */
  padres:        ["Gabriel Hilari Quenta", "Martha Viviana Pacosillo Huaricalle"],
  padrinos:      ["Lic. Benjamin Tintaya Hilari", "Lic. Gladys López de Tintaya"],
  padrinosTorta: ["Judith Gabriela Hilari Pacosillo", "Rolando Choque Apaza"],   // ← escribe los nombres reales

  /* WhatsApp: número con código de país, sin + ni espacios. Ej: "59170000000" */
  whatsapp:   "59171942143",
  confirmarAntes: "17 de diciembre",

  /* Archivos */
  fotos:  ["assets/img/foto1.jpg", "assets/img/foto2.jpg", "assets/img/foto3.jpg"],
  musica: "assets/audio/musica.mp3"
};
