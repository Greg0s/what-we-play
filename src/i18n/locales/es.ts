import type { Translation } from "./en";

export const es: Translation = {
  meta: {
    title:
      "¿A qué jugamos? ¡Encuentra un juego para jugar en línea con tus amigos!",
    description:
      "Encuentra el mejor juego para jugar en línea con tus amigos según el número de jugadores: juegos de navegador gratis, sin instalar nada, solo o en grupo.",
    countTitle: (games: number, players: number) =>
      players === 1
        ? `${games} juegos en línea para jugar solo`
        : `${games} juegos en línea para jugar entre ${players} amigos`,
    countDescription: (games: number, players: number, examples: string[]) =>
      players === 1
        ? `${games} juegos de navegador para jugar en solitario, todos gratis y sin instalar nada: ${examples.join(", ")}…`
        : `${games} juegos de navegador para ${players} jugadores, todos gratis y sin instalar nada: ${examples.join(", ")}…`,
  },
  header: {
    title: "¿A qué jugamos?",
    question: (players: number) =>
      players === 1
        ? (["¿A qué juego", "en solitario?"] as const)
        : (["¿A qué jugamos", `entre ${players}?`] as const),
    playerCount: "Número de jugadores",
    howMany: "¿Cuántos somos?",
    addPlayer: "Añadir un jugador",
    removePlayer: "Quitar un jugador",
    players: { one: "jugador", other: "jugadores" },
    handPicked: (count: number) => `${count} juegos elegidos a mano`,
  },
  preview: {
    tape: "Juegos online con amigos",
    sticker: "Juegos gratis elegidos a mano",
    alt: "What we play? Una tele retro les propone a cuatro peones juegos online para jugar con amigos",
  },
  language: {
    label: "Idioma",
  },
  theme: {
    light: "Cambiar a tema claro",
    dark: "Cambiar a tema oscuro",
  },
  relief: {
    to3d: "Pasar la tele a 3D",
    to2d: "Volver a la tele en 2D",
  },
  content: {
    playerRange: (min: number, max: number) => {
      const label = (count: number) =>
        count === 1 ? "1 jugador" : `${count} jugadores`;
      if (max === -1) return `${label(min)} o más`;
      if (min === max) return label(min);
      return `${min} a ${max} jugadores`;
    },
  },
  howItWorks: {
    trigger: "Cómo funciona",
    title: "Cómo funciona",
    intro:
      "¿A qué jugamos? es un sitio que reúne juegos en línea geniales para vuestras mejores noches con amigos y familia.",
    paragraph1: {
      before: "Los juegos están elegidos con 💖 por ",
      linkText: "una persona real",
      after: " que ha pasado muchas horas descubriéndolos todos.",
    },
    paragraph2:
      "Todos los juegos son gratis, fácilmente accesibles desde un navegador en cualquier dispositivo (ordenador, teléfono, tableta, nevera conectada), jugables en solitario o en grupo: indica cuántos sois, tus filtros, recorre la lista y ¡diviértete!",
    close: "Cerrar",
  },
  catalogue: {
    searchLabel: "Buscar un juego",
    searchPlaceholder: "Busca un juego, un tema…",
    clearSearch: "Borrar búsqueda",
    genresLabel: "¿Te apetece…",
    allGenres: "Todo",
    optionsLabel: "Opciones",
    strangers: "Con desconocidos",
    screenShare: "Pantalla compartida",
    mobileFriendly: "Apto para móvil",
    noAccountNeeded: "Sin cuenta",
    fresh: "Nuevo",
    resetFilters: "Borrar todo",
    resultCount: (count: number) => (count === 1 ? "1 juego" : `${count} juegos`),
    scopeForPlayers: (players: number) =>
      players === 1 ? "para 1 jugador" : `para ${players} jugadores`,
    scopeFree: "gratis, en el navegador",
    scopeSearch: (query: string) => `para «${query}», en todo el catálogo`,
    scopeScreenShare: "para jugar por pantalla compartida, sea cual sea el número de jugadores",
    tagStrangers: "Con desconocidos",
    tagScreenShare: "Pantalla compartida",
    tagAccount: "Requiere cuenta",
    tagNotMobile: "No en móvil",
    tagNew: "Nuevo",
    tagFeatured: "Flechazo del momento",
    play: "Jugar",
    emptyTitle: (query: string) => `Nada para «${query}»`,
    emptyFilters: "Ningún juego cumple todas estas condiciones",
    emptyHint: "La tele lo ha buscado todo. Prueba «dibujo», «música», o quita una opción.",
  },
  news: {
    line: (count: number) => (count === 1 ? "¡Psst, una novedad!" : `¡Psst, ${count} novedades!`),
    see: "Ver",
    show: "Ver los juegos nuevos",
  },
  // « La tele » hasta que la tele tenga nombre.
  featured: {
    noteTitle: "La nota de la tele",
    readNote: "Leer la nota de la tele",
  },
  genres: {
    creative: { chip: "Creativo", band: "Creativo" },
    words: { chip: "Palabras", band: "Palabras" },
    trivia: { chip: "Quiz", band: "Quiz y cultura" },
    estimation: { chip: "Estimación", band: "Estimación" },
    music: { chip: "Música", band: "Música" },
    geography: { chip: "Geo", band: "Geografía" },
    movies: { chip: "Cine y juegos", band: "Cine y videojuegos" },
    fun: { chip: "Para reír", band: "Para reír" },
  },
  pick: {
    button: (players: number) => (players === 1 ? "Elige por mí" : "Elige por nosotros"),
    title: "Sorteo",
    noGame: "No hay ningún juego que sortear",
    firstLine: (players: number) =>
      players === 1 ? "Para ti, será…" : `Para los ${players}, será…`,
    rerollLines: [
      [
        "Si no, está…",
        "O si no…",
        "¡Venga, este!",
        "¿Y por qué no…?",
        "Tengo algo mejor:",
        "Esperad, esperad…",
        "Mmm, mejor…",
        "Probad este:",
        "Me ha dicho un pajarito…",
        "Me da buena espina:",
      ],
      [
        "Vale. Este, entonces…",
        "Qué exigente…",
        "¿Otra vez? Vale…",
        "Tengo más disquetes…",
        "¡En este sí que creo!",
        "Me sobrecaliento…",
        "Última idea…",
        "De verdad, la última…",
      ],
      [
        "¿Lo hacéis a propósito?",
        "¿Elijo yo por vosotros?",
        "Habrá que jugar, ¿no?",
        "Vale, cierro los ojos y…",
        "Solo soy una tele, ¿eh?",
        "La culpa es del azar…",
        "Ya son muchos noes.",
      ],
      [
        "Quedan 3. Es broma.",
        "¿El juego es el sorteo?",
        "¿El juego era esto?",
        "Huelga. … Bueno, vale:",
        "¿Nos dan las tantas?",
      ],
    ],
    lastLine: "Último disquete:",
    againLines: ["¡Han salido todos! Otra:", "Se acabaron. Barajo…"],
    fewLine: "No hay cincuenta, ¿eh?",
    chosen: (name: string) => `El azar eligió: ${name}`,
    launch: "Empezar a jugar",
    newTab: "se abre en una pestaña nueva",
    reroll: "Otra vez",
    loading: "Barajando los disquetes…",
    note: (count: number, players: number | null) =>
      `Sorteado entre ${count === 1 ? "1 juego" : `${count} juegos`}${
        players === null ? "" : players === 1 ? " para 1 jugador" : ` para ${players} jugadores`
      }`,
    close: "Cerrar el sorteo",
    back: "Volver a la lista",
  },
  footer: {
    about: (count: number) =>
      `¿A qué jugamos? reúne ${count} juegos en línea elegidos a mano, para jugar con amigos, en familia o solo. Todos son gratis y se juegan en el navegador, sin instalar nada: indica cuántos sois y afina por género, por juegos para móvil o sin cuenta.`,
    byPlayers: "Juegos por número de jugadores",
    countLink: (players: number) =>
      players === 1 ? "Juegos para jugar solo" : `Juegos para ${players} jugadores`,
  },
  install: {
    title: "Siempre a mano",
    native: "Instala ¿A qué jugamos? y ábrelo de un toque, incluso sin conexión.",
    ios: {
      before: "Toca ",
      share: "Compartir",
      middle: " y luego ",
      add: "Añadir a pantalla de inicio",
      after: ".",
    },
    accept: "Instalar",
    later: "Ahora no",
    close: "Cerrar",
  },
  featuredNotes: {},
  gameDescriptions: {
    "uwufufu": "Vota en torneos sobre temas muy variados.",
    "wikipedia-speedruns":
      "Recorre páginas de Wikipedia para llegar al artículo objetivo lo más rápido posible.",
    "more-or-less-game":
      "Adivina si el siguiente elemento tiene un valor mayor o menor que el anterior.",
    "damn-dog": "Adivina el título del artículo de Wikihow.",
    "framed": "Adivina la película viendo un fotograma cada vez.",
    "the-higher-lower-game": "Adivina qué se busca más en Google.",
    "le-petit-bac":
      "Juego de palabras en el que hay que encontrar palabras que empiecen por la misma letra.",
    "connect-the-stars": "Encuentra los vínculos entre famosos.",
    "make-it-meme":
      "Compite por crear los memes más divertidos a partir de plantillas aleatorias.",
    "tier-list-maker":
      "Ordena objetos, personajes o ideas en tier lists personalizadas.",
    "guess-the-game":
      "Identifica un videojuego a partir de una captura que se revela poco a poco.",
    "tixid":
      "Un juego de cartas narrativo en el que se usan ilustraciones abstractas para dar pistas creativas y adivinar las de los demás.",
    "bombparty":
      "Escribe palabras que contengan las sílabas indicadas antes de que explote la bomba.",
    "popsauce":
      "Juego de preguntas que mezcla cultura pop, imágenes y respuestas rápidas.",
    "rentguessr":
      "Adivina el precio del alquiler a partir de fotos de viviendas.",
    "openguessr":
      "Adivina lugares en el mapa a partir de imágenes de Street View.",
    "maptap":
      "Coloca ciudades y monumentos en un mapa del mundo, solo o en duelo.",
    "squiz": "Quiz en línea con muchas categorías y partidas trepidantes.",
    "codenames":
      "Da pistas ingeniosas para que tu equipo acierte las palabras correctas del tablero.",
    "skribbl-io": "Dibuja y adivina palabras.",
    "gartic-phone": "El juego del teléfono con dibujos y frases.",
    "linkterpol": "Adivina si el retrato es de LinkedIn o de Interpol.",
    "pedantix": "Descubre la página de Wikipedia.",
    "lyrix": "Descubre la letra para adivinar la canción.",
    "cemantix": "Descubre la palabra.",
    "brandcolorgame": "Adivina el color de la marca.",
    "blindtest-gg":
      "Adivina las canciones más rápido que nadie en un blind test musical.",
    "what-the-tune":
      "Blind test musical: adivina la canción a partir de un breve fragmento de audio.",
    "ethnoguessr":
      "Adivina el origen étnico o geográfico de un rostro promediado y coloca tu respuesta en el mapa.",
    "spotle-movies": "Adivina la película del día haciendo propuestas.",
    "spotle-music": "Adivina el artista musical del día haciendo propuestas.",
    "songspot": "Adivina la canción a partir de un fragmento que empieza en 0,1 segundos y se alarga con cada fallo.",
    "fermi": "Estima lo más cerca posible la respuesta a tres preguntas imposibles cada día.",
    "gamedle": "Adivina el videojuego a partir de una captura pixelada, su portada, un personaje o palabras clave.",
    "doggoguessr": "Adivina de dónde viene una raza de perro en un mapa del mundo.",
    "movieguessr": "Adivina la película a partir de un plano al azar. Reto diario, solo o salas de hasta 50 jugadores.",
    "gameguessr": "Adivina el videojuego a partir de una captura al azar.",
    "serieguessr": "Adivina la serie a partir de un plano al azar.",
    "curvytron2": "Un snake multijugador: guía una curva que crece sin chocar con las paredes ni los rastros. Gana el último que siga vivo.",
    "1-in-8-billion": "Nace al azar entre los bebés del día, en algún lugar de la Tierra, y vive una vida entera hecha de estadísticas reales.",
    "timeguessr": "Adivina dónde y cuándo se tomó una foto histórica. Solo, reto diario o duelos 1 contra 1.",
    "abyssion": "Cada día, siete preguntas « Nombra un… »: cuanto más rara tu respuesta, más hondo te hundes. En francés; duelos 1 contra 1 con cuenta.",
    "zequestion": "Quiz de cultura general sobre 18 temas, Bluff y otros juegos de fiesta. En francés.",
  },
  gameKeywords: {
    "uwufufu": ["torneo", "votar", "favorito", "clasificación", "opinión", "debate"],
    "wikipedia-speedruns": [
      "wiki", "carrera", "enlaces", "cultura", "conocimientos", "velocidad",
    ],
    "more-or-less-game": [
      "más o menos", "comparación", "números", "estimación", "estadísticas",
    ],
    "damn-dog": ["wikihow", "imágenes", "gracioso", "ilustración", "tutorial", "absurdo"],
    "framed": ["películas", "cine", "diario", "fotograma", "wordle", "cultura"],
    "the-higher-lower-game": [
      "google", "búsquedas", "tendencias", "comparación", "popularidad", "más o menos",
    ],
    "le-petit-bac": [
      "tutti frutti", "basta", "stop", "palabras", "categorías", "letras", "vocabulario",
    ],
    "connect-the-stars": [
      "famosos", "celebridades", "películas", "actores", "vínculos", "cine", "cultura",
    ],
    "make-it-meme": ["meme", "humor", "gracioso", "votar", "creatividad", "fiesta"],
    "tier-list-maker": ["clasificación", "ranking", "tier list", "debate", "opinión"],
    "guess-the-game": ["videojuegos", "gaming", "captura", "diario", "wordle", "cultura"],
    "tixid": [
      "dixit", "cartas", "historias", "farol", "imaginación", "ilustraciones", "creatividad", "juego de mesa",
    ],
    "bombparty": [
      "palabras", "mecanografía", "teclado", "ortografía", "sílabas", "velocidad", "vocabulario",
    ],
    "popsauce": [
      "trivia", "preguntas", "cultura pop", "imágenes", "velocidad", "cultura general",
    ],
    "rentguessr": [
      "inmobiliaria", "vivienda", "piso", "alquiler", "precio", "estimación", "geografía",
    ],
    "openguessr": [
      "geoguessr", "geografía", "mapa", "street view", "viajes", "países", "mundo",
    ],
    "maptap": [
      "geografía", "mapa", "mundo", "ciudades", "monumentos", "países", "diario",
    ],
    "squiz": [
      "quiz", "trivia", "cultura general", "preguntas", "conocimientos", "kahoot",
    ],
    "codenames": [
      "palabras", "pistas", "equipos", "asociación", "espías", "juego de mesa", "deducción",
    ],
    "skribbl-io": ["dibujo", "pictionary", "boceto", "adivinar", "palabras", "fiesta"],
    "gartic-phone": [
      "dibujo", "teléfono descompuesto", "teléfono escacharrado", "boceto", "gracioso", "fiesta",
    ],
    "linkterpol": ["linkedin", "interpol", "caras", "retratos", "criminales", "gracioso"],
    "pedantix": ["palabras", "semántica", "diario", "acertijo", "cultura", "francés"],
    "lyrix": ["música", "canciones", "letras", "pedantix", "diario", "acertijo", "artistas"],
    "cemantix": ["palabras", "semántica", "diario", "acertijo", "vocabulario", "francés"],
    "brandcolorgame": ["logos", "marcas", "colores", "diseño", "marketing", "memoria"],
    "blindtest-gg": [
      "música", "canciones", "blind test", "quiz", "artistas", "velocidad",
    ],
    "what-the-tune": ["música", "canciones", "blind test", "quiz", "heardle", "audio"],
    "ethnoguessr": ["caras", "geografía", "mapa", "orígenes", "países", "mundo"],
    "spotle-movies": ["películas", "cine", "diario", "wordle", "actores", "pistas"],
    "spotle-music": ["música", "artista", "cantante", "diario", "wordle", "pistas"],
    "songspot": ["música", "canción", "blind test", "fragmento", "heardle", "adivinar"],
    "fermi": ["estimación", "cálculo", "matemáticas", "números", "diario", "cultura general", "rompecabezas"],
    "gamedle": ["videojuego", "quiz", "diario", "wordle", "adivinar", "trivia"],
    "doggoguessr": ["perro", "raza", "geografía", "mapa", "diario", "adivinar"],
    "movieguessr": ["película", "cine", "quiz", "diario", "adivinar", "trivia"],
    "gameguessr": ["videojuego", "captura", "quiz", "diario", "adivinar", "movieguessr"],
    "serieguessr": ["serie", "televisión", "quiz", "diario", "adivinar", "movieguessr"],
    "curvytron2": ["curva", "serpiente", "tron", "achtung", "arcade", "multijugador", "último vivo", "reflejos", "divertido"],
    "1-in-8-billion": ["1 entre 8 mil millones", "vida", "simulación", "nacimiento", "países", "estadísticas", "mundo", "historia"],
    "timeguessr": ["historia", "foto", "año", "fecha", "mapa", "geografía", "diario", "adivinar", "geoguessr"],
    "abyssion": ["cultura general", "nombra un", "respuestas raras", "diario", "francés", "clasificación", "submarino"],
    "zequestion": ["quiz", "trivia", "fiesta", "código", "farol", "kahoot", "francés", "preguntas"],
  },
};
