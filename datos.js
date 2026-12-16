/* ============================================================
   LA CARRERA RATONERA · DATOS
   Este es el único archivo que hay que tocar para cambiar
   textos, horas, direcciones, mensajes y fotos.

   Reglas rápidas:
   - Los textos van siempre entre comillas "así".
   - Cada dato termina en coma.
   - mensaje: "" no muestra nada. Si escribes un texto, sale como
     una nota a mano firmada por ti. Si empieza por [PROVISIONAL],
     sale con un sello rojo de "provisional".
   - regalo: etiqueta de regalo que se da en esa etapa.
     adelanto: etiqueta de regalo que se da por adelantado.
   - Fotos: cada etapa tiene una polaroid con un botón para hacer
     la foto en el momento con la cámara del móvil. La foto se
     guarda en ese móvil y se puede repetir.
     Si prefieres poner una foto fija, guárdala en la carpeta
     "fotos" y escribe su nombre: foto: "fotos/retiro.jpg"
   - Iconos disponibles: zapatilla, regalo, cafe, banera, corona,
     pasta, flores, libros, luces, meta.
   - Mapa de carrera: cada etapa lleva  mapaPunto: [latitud, longitud].
     Para sacarlas, en Google Maps haz clic derecho sobre el sitio
     y pulsa el primer renglón (los dos números): se copian solos.
     Si añades "PROVISIONAL" como tercer dato, el punto sale con
     interrogación. Una etapa sin mapaPunto se dibuja junto a la
     anterior (como el regalo de bienvenida).
     mapaRecuadro: "Nombre" saca la etapa a un recuadro aparte,
     para sitios que quedan lejos (como Canarias en un mapa).
     Esos tramos no cuentan en los kilómetros.
   ============================================================ */

window.CARRERA = {
  nombre: "Sara Villar",
  dorsal: 27,
  edicion: "I Edición",
  ciudad: "Madrid",
  fecha: "28 de diciembre de 2026",
  fechaCorta: "28 · XII · 2026",
  categoria: "Ratona élite",
  firma: "Tu ratón",

  // Kilómetros del mapa. Se calculan solos a partir del recorrido
  // (andando por la calle) más lo que se corre en el Retiro.
  // Si prefieres poner la cifra a mano, escríbela en "distancia".
  kmCorriendo: 5,
  distancia: "",

  mensajeFinal: "",

  etapas: [
    {
      km: 1,
      tipo: "Salida",
      titulo: "Ratones al trote",
      icono: "zapatilla",
      hora: "09:00",
      horaFin: "",
      plan: "Pistoletazo de salida en el Retiro, como en nuestros tiempos mozos. Trotecito suave para calentar bigotes, que el día es largo y quedan nueve etapas.",
      lugar: "Parque del Retiro",
      direccion: "Puerta de la Independencia",
      mapa: "https://www.google.com/maps/search/?api=1&query=Puerta+de+la+Independencia+Retiro+Madrid",
      mapaPunto: [40.4197, -3.6874],
      regalo: "",
      mensaje: "",
      foto: "",
    },
    {
      km: 2,
      tipo: "Regalo de bienvenida",
      titulo: "La bolsa del corredor",
      icono: "regalo",
      hora: "10:00",
      horaFin: "",
      plan: "Toda corredora que se precie recibe su bolsa del corredor. Esta viene cargada de material de alto rendimiento para ratonas fuertes.",
      lugar: "",
      direccion: "",
      mapa: "",
      regalo: "Sorpresa. Se abre en esta etapa, ni un segundo antes.",
      mensaje: "",
      foto: "",
    },
    {
      km: 3,
      tipo: "Avituallamiento",
      titulo: "Desayuno de campeonas",
      icono: "cafe",
      hora: "10:15",
      horaFin: "",
      plan: "Primer avituallamiento oficial. Café y tostadas con tomate y jamón para recuperar fuerzas, que una ratona con hambre no corre (y se enfada).",
      lugar: "Anzest",
      direccion: "Av. de Menéndez Pelayo, 35",
      mapa: "https://www.google.com/maps/search/?api=1&query=Anzest+Avenida+de+Men%C3%A9ndez+Pelayo+35+Madrid",
      mapaPunto: [40.4183, -3.6759],
      regalo: "",
      mensaje: "",
      foto: "",
    },
    {
      km: 4,
      tipo: "Vuelta a la madriguera",
      titulo: "Caliqueño",
      icono: "banera",
      hora: "11:30",
      horaFin: "",
      plan: "Ducha en casa y… ¡Caliqueño de regalo! Un esfuerzo explosivo de unos 10 minutos (siendo generosos). Por la pérdida de fluidos, es obligatorio hidratarse bien al terminar.",
      lugar: "La madriguera",
      direccion: "Casa",
      mapa: "",
      mapaRecuadro: "Montecarmelo",
      regalo: "",
      mensaje: "",
      foto: "",
    },
    {
      km: 5,
      tipo: "Etapa cultural",
      titulo: "Ratones de palacio",
      icono: "corona",
      hora: "12:30",
      horaFin: "14:00",
      plan: "Visita exclusiva al Palacio Real de su majestad Ratón VI. Se ruega no roer los tapices ni hacer nido en el Salón del Trono.",
      lugar: "Palacio Real",
      direccion: "Calle de Bailén, s/n",
      mapa: "https://www.google.com/maps/search/?api=1&query=Palacio+Real+de+Madrid",
      mapaPunto: [40.4179, -3.7143],
      regalo: "",
      mensaje: "",
      foto: "",
    },
    {
      km: 6,
      tipo: "Carga de hidratos",
      titulo: "Mamma mia",
      icono: "pasta",
      hora: "14:15",
      horaFin: "15:45",
      plan: "Comida italiana para reponer glucógeno. Los expertos recomiendan no dejar ni una miga.",
      lugar: "IN Ristolab",
      direccion: "Calle de Francisco de Rojas, 2",
      mapa: "https://www.google.com/maps/search/?api=1&query=IN+Ristolab+Calle+de+Francisco+de+Rojas+2+Madrid",
      mapaPunto: [40.4290, -3.6997],
      regalo: "",
      adelanto: "Para ir preparando esta etapa, el ratón cocinero te ha dejado un lote de ingredientes italianos. Entrenamiento oficial: hoy cocinamos juntos.",
      mensaje: "",
      foto: "",
    },
    {
      km: 7,
      tipo: "Etapa botánica",
      titulo: "Entre flores",
      icono: "flores",
      hora: "16:00",
      horaFin: "17:00",
      plan: "Descanso con café y tarta de zanahoria al estilo ratón en el salón con flores más bonito de la ciudad. Zona de recuperación oficial: aquí no corre nadie.",
      lugar: "Salon des Fleurs",
      direccion: "Calle de Guzmán el Bueno, 106",
      mapa: "https://www.google.com/maps/search/?api=1&query=Salon+des+Fleurs+Calle+de+Guzm%C3%A1n+el+Bueno+106+Madrid",
      mapaPunto: [40.4418, -3.7124],
      regalo: "",
      adelanto: "Un adelanto para que vayas oliendo esta etapa: unas flores que ya son tuyas desde hoy.",
      mensaje: "",
      foto: "",
    },
    {
      km: 8,
      tipo: "Etapa literaria",
      titulo: "Ratones de biblioteca",
      icono: "libros",
      hora: "17:30",
      horaFin: "18:15",
      plan: "Parada en la mejor librería de Madrid. Misión: elegir un libro, sin prisa, que los ratones de biblioteca no se apuran.",
      lugar: "Librería La Mistral",
      direccion: "Travesía del Arenal, 2",
      mapa: "https://www.google.com/maps/search/?api=1&query=Librer%C3%ADa+La+Mistral+Traves%C3%ADa+del+Arenal+2+Madrid",
      mapaPunto: [40.4172, -3.7066],
      regalo: "Vale por el libro que elijas hoy",
      mensaje: "",
      foto: "",
    },
    {
      km: 9,
      tipo: "Etapa de las luces",
      titulo: "Madrid encendido",
      icono: "luces",
      hora: "18:15",
      horaFin: "19:50",
      plan: "Paseo por el centro de Madrid para ver las luces de Navidad. El tramo más bonito de la carrera; se recomienda hacerlo de la mano.",
      ruta: ["Plaza Mayor", "Puerta del Sol", "Calle de Preciados", "Callao", "Gran Vía"],
      lugar: "",
      direccion: "",
      mapa: "https://www.google.com/maps/dir/?api=1&origin=Plaza+Mayor+Madrid&destination=Gran+V%C3%ADa+Madrid&waypoints=Puerta+del+Sol+Madrid%7CCalle+de+Preciados+Madrid%7CPlaza+del+Callao+Madrid&travelmode=walking",
      mapaPunto: [40.4199, -3.7059],
      mapaRecorrido: [
        [40.4155, -3.7074], [40.4169, -3.7035], [40.4186, -3.7050],
        [40.4199, -3.7059], [40.4201, -3.7020], [40.4194, -3.6975],
      ],
      regalo: "",
      mensaje: "",
      foto: "",
    },
    {
      km: 10,
      tipo: "Meta",
      titulo: "Línea de meta",
      icono: "meta",
      hora: "20:00",
      horaFin: "",
      plan: "Subimos a nuestra tradicional azotea, como cada cuatro años, y cenamos por primera vez en su restaurante. Rituales de ratones.",
      lugar: "Azotea del Círculo de Bellas Artes",
      direccion: "Calle del Marqués de Casa Riera, 2",
      mapa: "https://www.google.com/maps/search/?api=1&query=Azotea+del+C%C3%ADrculo+de+Bellas+Artes+Madrid",
      mapaPunto: [40.4183, -3.6965],
      regalo: "Una dedicatoria escrita en tu libro",
      mensaje: "",
      foto: "",
    },
  ],
};
