/**
 * ============================================================
 *  CONFIGURACIÓN PERSONALIZADA — CUMPLEAÑOS DE MARIAN RAMIREZ
 * ============================================================
 */

const CONFIG = {
  // 1. DATOS GENERALES Y APERTURA
  destinataria: "Marian Ramirez",
  nombreCorto: "Marian",
  remitente: "Miguel Garcia",
  fechaCumpleanos: "29 de diciembre",
  // Fecha para el contador de días especiales (27 de agosto de 2021)
  fechaInicio: "2021-08-27",
  etiquetaContador: "días compartiendo este universo",
  subtituloContador: "Desde el 27 de agosto de 2021",
  lugarInicio: "Trabajando y compartiendo bajo el mismo cielo",

  apertura: {
    etiqueta: "29 DE DICIEMBRE",
    titulo: "Un universo para ti",
    subtitulo: "Toca la estrella para encender la aurora",
    textoBoton: "Abrir regalo",
  },

  // 2. PORTADA (HERO)
  portada: {
    etiqueta: "FELIZ CUMPLEAÑOS",
    titulo: "Marian Ramirez",
    subtitulo: "29 de diciembre · Que tu nuevo año brille tan fuerte como tú",
    foto: "assets/Portada.jpg",
  },

  // 3. CANCIÓN
  cancion: {
    etiqueta: "MELODÍA BAJO LAS ESTRELLAS",
    tituloSeccion: "Una canción para ti",
    nombreCancion: "Mikrokosmos",
    artista: "BTS",
    portada: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=400&q=80",
    audioUrl: "assets/cancion.mp3",
    spotifyUrl: "https://open.spotify.com/intl-es/track/0jSccBRnhNU4KtACMQPvco?si=e18adf1df8da48cb",
    duracionDemoSegundos: 224,
  },

  // 4. GALERÍA DE FOTOS DESLIZABLE (sin pie de foto)
  galeria: {
    etiqueta: "GALERÍA",
    titulo: "Momentos que brillan",
    fotos: [
      { url: "assets/galeria-1.jpg", pie: "" },
      { url: "assets/galeria-2.jpg", pie: "" },
      { url: "assets/galeria-3.jpg", pie: "" },
      { url: "assets/galeria-4.jpeg", pie: "" },
      { url: "assets/galeria-5.jpg", pie: "" },
      { url: "assets/galeria-6.jpg", pie: "" },
      { url: "assets/galeria-7.jpg", pie: "" },
      { url: "assets/galeria-8.jpg", pie: "" },
      { url: "assets/galeria-9.jpg", pie: "" },
      { url: "assets/galeria-10.jpg", pie: "" },
    ],
  },

  // 5. CARTA DE CUMPLEAÑOS
  carta: {
    etiqueta: "CARTA DE CUMPLEAÑOS",
    saludo: "Feliz cumpleaños, Marian.",
    parrafos: [
      "Hoy, 29 de diciembre, quise regalarte algo distinto. Algo que no se guarda en una caja, sino en un pequeño rincón del universo hecho solo para ti.",
      "Sé cuánto amas mirar las estrellas y perderte imaginando auroras boreales. A veces siento que tienes exactamente esa misma magia: llegas sin avisar y llenas de luz todo lo que tocas.",
      "Gracias por cada risa inesperada, por las conversaciones que duran horas y por convertir los días normales en recuerdos que no quiero olvidar jamás.",
      "Deseo que este nuevo año de vida te regale sueños cumplidos, viajes increíbles, cielos despejados y millones de motivos para seguir sonriendo. Ojalá algún día veamos una aurora boreal real, tomados de la mano.",
      "Que nunca se apague esa luz tan tuya. Feliz vuelta al sol.",
    ],
    despedida: "Con todo mi cariño,",
    firma: "Miguel Garcia",
  },

  // 6. LÍNEA DEL TIEMPO EN CONSTELACIÓN (en orden cronológico)
  lineaTiempo: {
    etiqueta: "CONSTELACIÓN DE RECUERDOS",
    titulo: "Nuestra línea del tiempo",
    hitos: [
      {
        fecha: "29 DE SEPTIEMBRE DE 2024",
        titulo: "Inició todo",
        descripcion: "Celebración de amigo secreto en Bello Horizonte.",
        foto: "assets/hito-4.jpg",
      },
      {
        fecha: "5 DE JULIO DE 2025",
        titulo: "400 días",
        descripcion: "Celebrando nuestra racha.",
        foto: "assets/hito-3.jpg",
      },
      {
        fecha: "17 DE OCTUBRE DE 2026",
        titulo: "Texas",
        descripcion: "Primera vez en Texas BBQ, conociendo más lugares juntos.",
        foto: "assets/hito-2.jpg",
      },
      {
        fecha: "30 DE OCTUBRE DE 2026",
        titulo: "Mi Ruana",
        descripcion: "Ese día fuimos a ver micos y qué micos pa' tragones.",
        foto: "assets/hito-1.jpg",
      },
    ],
  },

  // 7. NOTA DE VOZ
  notaVoz: {
    etiqueta: "MENSAJE DE VOZ",
    autor: "De Miguel",
    subtitulo: "Escúchalo cuando quieras sonreír",
    audioUrl: "assets/nota-de-voz.m4a.mp4",
    duracionDemoSegundos: 18,
  },

  // 8. CONSTELACIÓN DE CAPRICORNIO + MÁS FOTOS
  capricornio: {
    etiqueta: "SIGNO ZODIACAL · 29 DE DICIEMBRE",
    titulo: "Constelación de Capricornio",
    simbolo: "♑",
    rasgos: [
      { etiqueta: "Elemento", valor: "Tierra" },
      { etiqueta: "Regente", valor: "Saturno" },
      { etiqueta: "Esencia", valor: "Luz y fuerza" },
    ],
    descripcion:
      "Nacida bajo la constelación de Capricornio: firme en sus sueños, noble de corazón y con una luz serena que se nota sin hacer ruido. Como las estrellas más constantes del cielo de diciembre, siempre sabes cómo hacer que todo brille un poco más.",
    fotos: [
      "assets/capri-1.jpg",
      "assets/capri-2.jpg",
      "assets/capri-3.jpeg",
      "assets/capri-4.jpg",
      "assets/capri-5.jpg",
      "assets/caapri-6.jpg",
    ],
  },

  // 9. CIERRE
  cierre: {
    foto: "assets/galeria-1.jpg",
    frase: "Entre miles de millones de estrellas, siempre elegiría coincidir contigo.",
    subtitulo: "Feliz cumpleaños, Marian",
    firma: "— Miguel Garcia · 29 de diciembre",
  },
};
