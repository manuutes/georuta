const PAISES_DATA = [
  {
    id: "espana",
    name: "España",
    region: "Europa",
    domain: ".es",
    drive: "Derecha",
    plates: "Blanca con banda azul UE",
    language: "Español (y cooficiales: catalán, gallego, euskera)",
    summary: "Pasos de peatones con 8 franjas blancas, bolardos blancos con franja amarilla o naranja y arquitectura mediterránea o atlántica muy reconocible.",
    bollards: "Bolardos blancos rectangulares o cilíndricos con banda reflectante amarilla/naranja en la parte superior.",
    poles: "Postes de madera o de hormigón rectangular con agujeros; cables eléctricos cruzando fachadas en pueblos.",
    signs: "Señal de paso de peatones con 8 rayas (en casi toda Europa son 5). Carteles de autovía azules (A-) y nacionales rojas (N-).",
    images: [
      {
        src: "./img/espana-bolardo1.png",
        alt: "Bolardo de carretera en España visto por delante",
        caption: "Bolardo: vista por delante"
      },
      {
        src: "./img/espana-bolardo2.png",
        alt: "Bolardo de carretera en España visto por detrás",
        caption: "Bolardo: vista por detrás"
      },
      {
        src: "./img/espana-postes2.jpg",
        alt: "Poste rectangular de hormigón con huecos en camino rural junto a olivar",
        caption: "Poste de hormigón con huecos"
      },
      {
        src: "./img/espana-postes1.jpg",
        alt: "Torre metálica de alta tensión en zona abierta",
        caption: "Torre eléctrica metálica"
      },
      {
        src: "./img/espana-pasodepeatones.png",
        alt: "Señal azul de paso de peatones en España con 8 franjas blancas",
        caption: "Paso de peatones (8 franjas)"
      },
      {
        src: "./img/espana-autovia.png",
        alt: "Cartel azul de autovía en España con prefijo A-",
        caption: "Cartel de autovía (A-)"
      },
      {
        src: "./img/espana-nacional.png",
        alt: "Cartel rojo de carretera nacional en España con prefijo N-",
        caption: "Cartel de carretera nacional (N-)"
      },
      {
  src: "./img/espana-matricula.svg",
  alt: "Matrícula española con banda azul europea y la letra E",
  caption: "Matrícula española (banda azul UE con 'E')"
      }
    ],
    tips: [
      "En el norte (Galicia, Asturias, Cantabria, País Vasco) el paisaje es muy verde, húmedo y con tejados de teja oscura o pizarra.",
      "En el centro y sur predominan campos de olivos, tierra ocre y pueblos encalados en blanco (Andalucía, Extremadura, Castilla-La Mancha).",
      "Si ves rótulos bilingües con 'Carrer' o 'Avinguda', estás en Cataluña, Comunidad Valenciana o Baleares."
    ]
  },
  {
    id: "portugal",
    name: "Portugal",
    region: "Europa",
    domain: ".pt",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y franja amarilla a la derecha",
    language: "Portugués",
    summary: "Muy parecido a España en paisaje ibérico, pero con matrículas que llevan franja amarilla a la derecha, calçadas de piedra y azulejos frecuentes.",
    bollards: "Bolardos blancos con catadióptricos rojos y blancos, o hitos de piedra/hormigón en zonas secundarias.",
    poles: "Postes de madera o de hormigón con crucetas y cables visibles en zonas rurales.",
    signs: "Carteles de autopista y vías principales azules (A y IP/IC), con topónimos en portugués (Rua, Avenida, Estrada).",
    images: [
  {
    src: "./img/portugal-matricula.png",
    alt: "Matrícula portuguesa con franja amarilla en el lado derecho",
    caption: "Matrícula portuguesa (franja amarilla a la derecha)"
  },
  {
    src: "./img/portugal-poste.png",
    alt: "Poste eléctrico portugués de hormigón escalonado",
    caption: "Poste eléctrico portugués de hormigón escalonado"
  }
  ],
    tips: [
      "La franja amarilla en el extremo derecho de las matrículas es un rasgo muy rápido para diferenciarlo de España.",
      "El suelo adoquinado con dibujos geométricos en paseos y plazas es muy característico de ciudades y pueblos portugueses."
    ]
  },
  {
    id: "francia",
    name: "Francia",
    region: "Europa",
    domain: ".fr",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y código regional a la derecha",
    language: "Francés",
    summary: "Red viaria muy señalizada con rutas departamentales (D), nacionales (N) y autopistas (A), además de abundante mobiliario urbano y rotondas.",
    bollards: "Bolardos blancos con banda reflectante roja o blanca, y hitos kilométricos clásicos en los arcenes.",
    poles: "Postes de madera, metal o líneas eléctricas ordenadas con transformadores compactos en zonas rurales.",
    signs: "Señales de dirección con flechas y códigos en rojo/azul/blanco, y abundantes palabras como 'Rue', 'Route' o 'Sortie'.",
    images: [
  {
    src: "./img/francia-bolardo.jpg",
    alt: "Bolardo de carretera francés blanco con franja negra inclinada y reflectante naranja",
    caption: "Bolardo francés (franja negra inclinada y punto naranja)"
  },
  {
    src: "./img/francia-matricula.jpg",
    alt: "Matrícula francesa con banda azul a ambos lados",
    caption: "Matrícula francesa (banda azul a ambos lados)"
  },
  {
    src: "./img/francia-poste.png",
    alt: "Poste eléctrico de carretera en Francia",
    caption: "Poste eléctrico francés"
  }
  ],
    tips: [
      "Las matrículas modernas llevan dos bandas azules laterales con el logo de la UE a la izquierda y un número de departamento a la derecha.",
      "La densidad de rotondas en Francia es altísima, incluso en carreteras secundarias."
    ]
  },
  {
    id: "reino-unido",
    name: "Reino Unido",
    region: "Europa",
    domain: ".uk",
    drive: "Izquierda",
    plates: "Blanca delante y amarilla detrás",
    language: "Inglés (y galés / gaélico en zonas concretas)",
    summary: "Conducción por la izquierda, matrícula trasera amarilla y arquitectura de ladrillo o piedra con calles estrechas y setos.",
    bollards: "Bolardos variados según el ayuntamiento, a menudo negros con franjas reflectantes blancas o rojas.",
    poles: "Postes de madera o metal con cableado aéreo muy común en barrios residenciales y carreteras rurales.",
    signs: "Distancias y límites en millas (mph), carteles de carretera con prefijos M, A y B, y señalización en inglés.",
    images: [],
    tips: [
      "Ver coches circulando por la izquierda y una matrícula amarilla detrás reduce muchísimo las opciones.",
      "En Gales verás carteles bilingües en inglés y galés (con doble 'l' o 'w' e 'y' frecuentes)."
    ]
  },
  {
    id: "irlanda",
    name: "Irlanda",
    region: "Europa",
    domain: ".ie",
    drive: "Derecha? No, izquierda",
    plates: "Blanca delante y roja detrás",
    language: "Inglés e irlandés (gaélico)",
    summary: "Conducción por la izquierda, prados verdes con muros de piedra o setos y señalización bilingüe en inglés y gaélico.",
    bollards: "Bolardos blancos con reflectantes en carreteras principales y bordes estrechos en vías rurales.",
    poles: "Postes de madera tratada con cables eléctricos y telefónicos muy habituales en zonas rurales.",
    signs: "Señales de velocidad en km/h pero distancias a veces en km/millas según el cartel, con topónimos en gaélico arriba o junto al inglés.",
    images: [],
    tips: [
      "Las matrículas traseras rojas y los carteles con nombres en irlandés (por ejemplo 'Baile Átha Cliath' para Dublín) son pistas muy claras.",
      "El paisaje rural suele ser muy verde, con parcelas pequeñas separadas por muros de piedra seca."
    ]
  },
  {
    id: "belgica",
    name: "Bélgica",
    region: "Europa",
    domain: ".be",
    drive: "Derecha",
    plates: "Blanca con letras rojas y banda azul UE",
    language: "Neerlandés (flamenco), francés y alemán",
    summary: "Matrículas con caracteres rojos, alumbrado público muy presente en autopistas y cambio de idioma entre Flandes y Valonia.",
    bollards: "Bolardos blancos con bandas reflectantes y señalización densa por la alta densidad de población.",
    poles: "Postes metálicos y de hormigón con abundante iluminación vial.",
    signs: "Carteles en neerlandés al norte (Straat, Steenweg) y en francés al sur (Rue, Chaussée).",
    images: [],
    tips: [
      "Las matrículas belgas con texto en rojo son una pista inmediata.",
      "Fíjate en el idioma de los carteles: neerlandés en Flandes, francés en Valonia y Bruselas bilingüe."
    ]
  },
  {
    id: "paises-bajos",
    name: "Países Bajos",
    region: "Europa",
    domain: ".nl",
    drive: "Derecha",
    plates: "Amarilla delante y detrás",
    language: "Neerlandés",
    summary: "Terreno muy llano, canales, carriles bici separados en rojo o asfalto marcado y matrículas amarillas.",
    bollards: "Bolardos blancos y negros o con bandas reflectantes junto a carriles bici y carreteras.",
    poles: "Postes metálicos de alumbrado y señalización muy estandarizados.",
    signs: "Señales azules y blancas con tipografía característica y palabras como 'Straat', 'Weg', 'Fiets' o 'Provinciale weg'.",
    images: [],
    tips: [
      "Matrícula amarilla en ambos sentidos más carriles bici muy marcados y terreno plano apuntan fuerte a Países Bajos.",
      "Los ladrillos oscuros o rojizos en casas y aceras son muy habituales."
    ]
  },
  {
    id: "alemania",
    name: "Alemania",
    region: "Europa",
    domain: ".de",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y pegatinas de inspección",
    language: "Alemán",
    summary: "Red de autobahn azules y carreteras federales amarillas (B), arquitectura ordenada y señales con tipografía muy reconocible.",
    bollards: "Bolardos blancos con banda reflectante negra/roja o blanca según el tipo de vía.",
    poles: "Postes metálicos y de hormigón bien mantenidos en zonas urbanas y rurales.",
    signs: "Autopistas con escudo azul y letra 'A', carreteras federales en amarillo con 'B', y abundantes 'Straße' o 'Weg'.",
    images: [],
    tips: [
      "La letra 'ß' (Eszett) y palabras compuestas largas en carteles son típicas del alemán.",
      "Las matrículas suelen empezar por 1 a 3 letras de ciudad o distrito seguidas de guiones y números."
    ]
  },
  {
    id: "suiza",
    name: "Suiza",
    region: "Europa",
    domain: ".ch",
    drive: "Derecha",
    plates: "Blanca con escudo del cantón y bandera suiza",
    language: "Alemán, francés, italiano y romanche",
    summary: "Entorno alpino o de colinas muy cuidado, carreteras limpias y cuatro idiomas según la zona del país.",
    bollards: "Bolardos blancos con franjas negras o reflectantes y quitamiedos muy presentes en zonas de montaña.",
    poles: "Postes metálicos y líneas eléctricas adaptadas a zonas de nieve y pendiente.",
    signs: "Autopistas verdes (a diferencia de las azules de muchos vecinos) y topónimos en alemán, francés o italiano.",
    images: [],
    tips: [
      "Las autopistas suizas están señalizadas en verde, un detalle muy distintivo.",
      "En las matrículas verás el escudo de dos letras del cantón (como ZH, BE, GE o TI)."
    ]
  },
  {
    id: "italia",
    name: "Italia",
    region: "Europa",
    domain: ".it",
    drive: "Derecha",
    plates: "Blanca con banda azul UE a ambos lados",
    language: "Italiano",
    summary: "Carreteras con líneas y detalles característicos, arquitectura mediterránea y abundante señalización con 'Via', 'Corso' o 'Strada'.",
    bollards: "Bolardos blancos o grises con reflectantes en carreteras y curvas.",
    poles: "Postes de hormigón, madera o metal con cableado visible en pueblos y zonas rurales.",
    signs: "Autopistas verdes (Autostrade) y carreteras estatales/provinciales con códigos como SS o SP.",
    images: [],
    tips: [
      "Las matrículas italianas llevan franja azul con la UE a la izquierda y otra franja azul a la derecha con las dos letras de la provincia.",
      "Palabras como 'Via', 'Piazza', 'Comune di' y 'Uscita' aparecen constantemente."
    ]
  },
  {
    id: "grecia",
    name: "Grecia",
    region: "Europa",
    domain: ".gr",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y letras en mayúscula",
    language: "Griego",
    summary: "Alfabeto griego en señales y comercios, relieve montañoso o costero mediterráneo y carreteras con curvas.",
    bollards: "Bolardos blancos con franjas negras o reflectantes según el tramo.",
    poles: "Postes de hormigón o madera en zonas rurales y costeras.",
    signs: "Carteles a menudo en alfabeto griego y transliteración latina en vías principales.",
    images: [],
    tips: [
      "Ver letras como Δ, Λ, Π, Σ o Ω en carteles y tiendas te sitúa rápido en Grecia (o Chipre).",
      "El terreno combina costas rocosas, olivares y montañas secas o matorral mediterráneo."
    ]
  },
{
    id: "dinamarca",
    name: "Dinamarca",
    region: "Europa",
    domain: ".dk",
    drive: "Derecha",
    plates: "Blanca con banda azul UE (o amarilla/mixta en vehículos comerciales)",
    language: "Danés",
    summary: "Terreno muy llano, molinos eólicos, casas de ladrillo con tejados inclinados y bolardos amarillos con banda reflectante.",
    bollards: "Bolardos amarillos muy característicos con banda reflectante blanca o roja en la parte superior.",
    poles: "Escasos postes eléctricos aéreos en carreteras; predominan señales metálicas bajas y limpias.",
    signs: "Señales de dirección blancas con texto en rojo o azul y palabras con letras 'æ', 'ø' y 'å' (como 'Vej' o 'Gade').",
    images: [],
    tips: [
      "Los bolardos amarillos son una de las pistas más rápidas para identificar Dinamarca.",
      "El danés comparte las letras 'æ' y 'ø' con el noruego, pero el relieve danés es prácticamente plano."
    ]
  },
  {
    id: "noruega",
    name: "Noruega",
    region: "Europa",
    domain: ".no",
    drive: "Derecha",
    plates: "Blanca con banda azul y bandera noruega (sin estrellas de la UE)",
    language: "Noruego",
    summary: "Fiordos, montañas escarpadas, túneles frecuentes, casas de madera pintadas de rojo, blanco u ocre y líneas discontinuas amarillas en el centro de la calzada.",
    bollards: "Bolardos blancos con reflectante blanco o amarillo en carreteras de montaña y túneles.",
    poles: "Postes de madera en zonas rurales y valles, a menudo con reflectores para la nieve.",
    signs: "Señales de advertencia con fondo amarillo en tramos o señales blancas/azules con tipografía noruega y letras 'æ', 'ø' y 'å'.",
    images: [],
    tips: [
      "Las líneas centrales discontinuas de color amarillo en carreteras de doble sentido son muy típicas de Noruega.",
      "La matrícula lleva bandera noruega en la banda azul en lugar del círculo de estrellas de la Unión Europea."
    ]
  },
  {
    id: "suecia",
    name: "Suecia",
    region: "Europa",
    domain: ".se",
    drive: "Derecha",
    plates: "Blanca con banda azul UE (formato ABC 123)",
    language: "Sueco",
    summary: "Bosques extensos de pinos y abedules, lagos, casas de madera color rojo Falun y líneas discontinuas blancas cortas en el borde de la carretera.",
    bollards: "Bolardos blancos con banda reflectante blanca o naranja/roja en carreteras principales.",
    poles: "Postes de madera en carreteras secundarias y rurales.",
    signs: "Señales de advertencia con fondo amarillo y borde rojo, además de palabras con 'ä', 'ö' y 'å' (como 'Väg' o 'Gata').",
    images: [],
    tips: [
      "Las líneas discontinuas cortas en los bordes laterales de la calzada diferencian muy bien Suecia de Noruega y Finlandia.",
      "Las letras 'ä' y 'ö' junto con 'å' apuntan directamente al sueco."
    ]
  },
  {
    id: "finlandia",
    name: "Finlandia",
    region: "Europa",
    domain: ".fi",
    drive: "Derecha",
    plates: "Blanca con banda azul UE (formato ABC-123 con guion)",
    language: "Finés y sueco",
    summary: "Paisaje llano o suavemente ondulado repleto de bosques de abedules y pinos, lagos y carteles con palabras largas llenas de vocales dobles.",
    bollards: "Bolardos blancos con reflectante negro y blanco/rojo en carreteras principales.",
    poles: "Postes de madera y transformadores característicos en cruces rurales.",
    signs: "Señales de advertencia con fondo amarillo y borde rojo, y topónimos terminados frecuentemente en '-järvi', '-kylä' o '-tie'.",
    images: [],
    tips: [
      "El finés tiene palabras muy reconocibles con vocales dobladas (aa, ee, ii, oo, uu, ää, öö) y terminaciones como 'tie' (carretera) o 'katu' (calle).",
      "En la costa oeste y sur verás carteles bilingües en finés y sueco."
    ]
  },
  {
    id: "estonia",
    name: "Estonia",
    region: "Europa",
    domain: ".ee",
    drive: "Derecha",
    plates: "Blanca con banda azul UE (formato 123 ABC)",
    language: "Estonio",
    summary: "Terreno muy llano con bosques mixtos, arquitectura de madera y soviética combinada, y lengua finougria parecida al finés.",
    bollards: "Bolardos blancos con franja negra inclinada y reflectante blanco o rojo/amarillo.",
    poles: "Postes de madera o de hormigón en caminos rurales y pueblos.",
    signs: "Señales azules y blancas con palabras como 'Tee', 'Tänav' o 'Maantee' y uso frecuente de 'õ', 'ä', 'ö' y 'ü'.",
    images: [],
    tips: [
      "La letra 'õ' (o con virgulilla) es una pista clave del idioma estonio frente al finés.",
      "El formato de matrícula suele ser tres números seguidos de tres letras."
    ]
  },
  {
    id: "letonia",
    name: "Letonia",
    region: "Europa",
    domain: ".lv",
    drive: "Derecha",
    plates: "Blanca con banda azul UE (formato AB-1234 con guion)",
    language: "Letón",
    summary: "Bosques de coníferas y abedules, llanuras, carreteras rectas y carteles con letras con macrón (ā, ē, ī, ū).",
    bollards: "Bolardos blancos con franja negra y reflectante naranja/rojo o blanco.",
    poles: "Postes de hormigón o madera en zonas rurales.",
    signs: "Carteles azules con palabras como 'Iela' (calle) o 'Ceļš' (camino) y consonantes con cedilla (ķ, ļ, ņ, ģ).",
    images: [],
    tips: [
      "Fíjate en las vocales con barra horizontal encima (ā, ē, ī, ū) y en palabras terminadas en '-s' o '-a' típicas del letón.",
      "Las matrículas llevan dos letras, un guion y hasta cuatro cifras."
    ]
  },
  {
    id: "lituania",
    name: "Lituania",
    region: "Europa",
    domain: ".lt",
    drive: "Derecha",
    plates: "Blanca con banda azul UE (formato ABC 123)",
    language: "Lituano",
    summary: "Paisaje llano con campos abiertos, bosques, iglesias y cruces de madera tradicionales, y el país más meridional de los tres bálticos.",
    bollards: "Bolardos blancos con banda negra y reflectante naranja o blanco.",
    poles: "Postes de hormigón o madera con crucetas metálicas en zonas rurales.",
    signs: "Carteles con palabras como 'Gatvė' (calle), 'Kelias' (carretera) y letras especiales como 'ą', 'ę', 'ė', 'į', 'ų', 'ū'.",
    images: [],
    tips: [
      "La letra 'ė' (e con punto encima) es exclusiva del lituano en Europa.",
      "Los nombres de pueblos y ciudades suelen terminar en '-ai', '-is', '-us' o '-ė'."
    ]
  },
  {
    id: "polonia",
    name: "Polonia",
    region: "Europa",
    domain: ".pl",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y código de provincia/distrito",
    language: "Polaco",
    summary: "Postes de hormigón con agujeros cuadrados verticales, abundantes 'Ł' y 'Ż/Ź/Ć/Ń/Ś', y paisajes llanos o boscosos con pueblos alargados.",
    bollards: "Bolardos blancos con banda reflectante roja o blanca (a veces con franja negra o detalles según la vía).",
    poles: "Muy característicos los postes de hormigón con huecos rectangulares en línea vertical y postes de madera/hormigón en zonas rurales.",
    signs: "Autopistas y vías expresas con códigos A y S, y abundancia de 'Ulica' (abreviado 'ul.'), 'Aleja' ('al.') o 'Droga'.",
    images: [],
    tips: [
      "Los postes con agujeros verticales y la letra 'Ł' en carteles o tiendas son dos de las pistas más fiables en Polonia.",
      "El polaco usa muchas consonantes con acento o barra (ą, ć, ę, ł, ń, ó, ś, ź, ż)."
    ]
  },
  {
    id: "republica-checa",
    name: "República Checa",
    region: "Europa",
    domain: ".cz",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y código regional",
    language: "Checo",
    summary: "Carreteras con bolardos en blanco y negro o con reflectantes, arquitectura centroeuropea y palabras con 'ř', 'ě', 'č', 'š' o 'ž'.",
    bollards: "Bolardos blancos con franja negra o reflectantes blancos/rojos en bordes de carretera.",
    poles: "Postes de hormigón o metálicos y líneas eléctricas ordenadas en pueblos y carreteras secundarias.",
    signs: "Autopistas con prefijo 'D' y carreteras de primera clase con 'I' (número romano), además de 'Ulice' ('ul.') o 'Náměstí'.",
    images: [],
    tips: [
      "La letra 'ř' (r con acento circunflejo invertido) es exclusiva del checo.",
      "El formato de las carreteras principales con números romanos (I/...) en señales es muy típico."
    ]
  },
  {
    id: "eslovaquia",
    name: "Eslovaquia",
    region: "Europa",
    domain: ".sk",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y código de distrito",
    language: "Eslovaco",
    summary: "Relieve montañoso o de valles con los Cárpatos y Tatras, carreteras similares a las checas y el acento circunflejo 'ô' o letras como 'ľ', 'ĺ', 'ŕ', 'ä'.",
    bollards: "Bolardos blancos con franja negra o reflectantes según el tramo de carretera.",
    poles: "Postes de hormigón o madera en zonas rurales y de montaña.",
    signs: "Autopistas con 'D' y carreteras rápidas con 'R', con términos como 'Ulica' ('ul.') o 'Námestie'.",
    images: [],
    tips: [
      "A diferencia del checo, el eslovaco no tiene 'ř' pero sí usa 'ô', 'ľ', 'ĺ', 'ŕ' y 'ä'.",
      "El relieve tiende a ser más montañoso y escarpado en el norte y centro."
    ]
  },
  {
    id: "hungria",
    name: "Hungría",
    region: "Europa",
    domain: ".hu",
    drive: "Derecha",
    plates: "Blanca con banda azul UE",
    language: "Húngaro",
    summary: "Gran llanura panónica, postes con agujeros verticales similares a los de Europa central y un idioma no indoeuropeo con dobles acentos (ő, ű).",
    bollards: "Bolardos blancos con franja negra o reflectante rojo/blanco en carreteras principales.",
    poles: "Postes de hormigón con huecos rectangulares en línea y postes de madera o metal en pueblos.",
    signs: "Autopistas con 'M' (como M1, M3, M7) y carreteras principales con números simples o 'út' / 'utca'.",
    images: [],
    tips: [
      "Las vocales 'ő' y 'ű' (con dos rayitas encima) son un sello inconfundible del húngaro.",
      "Las autopistas empiezan por 'M' seguida de un número."
    ]
  },
  {
    id: "rumania",
    name: "Rumanía",
    region: "Europa",
    domain: ".ro",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y código de provincia (judet)",
    language: "Rumano",
    summary: "Paisaje muy variado entre llanuras, colinas y los Cárpatos, arquitectura rural con casas pintadas y postes con agujeros o de hormigón.",
    bollards: "Bolardos blancos con franjas negras o reflectantes en carreteras nacionales y comarcales.",
    poles: "Postes de hormigón con agujeros verticales y postes de madera/hormigón en zonas rurales.",
    signs: "Carreteras nacionales con 'DN' y autopistas con 'A', con palabras como 'Strada' ('Str.') o 'Bulevardul' ('Bd.').",
    images: [],
    tips: [
      "El rumano es una lengua romance con letras especiales 'ă', 'â', 'î', 'ș' y 'ț', por lo que ver 'Str.' o 'Județul' te ubica rápido.",
      "El contraste entre pueblos rurales tradicionales y bloques urbanos es muy marcado."
    ]
  },
  {
    id: "bulgaria",
    name: "Bulgaria",
    region: "Europa",
    domain: ".bg",
    drive: "Derecha",
    plates: "Blanca con banda azul UE",
    language: "Búlgaro",
    summary: "Alfabeto cirílico en carteles y comercios, montañas (Stara Planina, Rila, Pirin), valles y carreteras con numeración en cirílico o transliteración.",
    bollards: "Bolardos blancos con reflectantes en carreteras principales y tramos de montaña.",
    poles: "Postes de hormigón o madera en zonas rurales y pasos de montaña.",
    signs: "Autopistas con 'А' (en cirílico) o 'A' y carreteras de primera clase con números precedidos de 'I-'.",
    images: [],
    tips: [
      "Ver alfabeto cirílico con letras como 'Ъ' (yer grande) usada como vocal es un rasgo típico del búlgaro.",
      "Combina costas del mar Negro, zonas montañosas y llanuras interiores."
    ]
  },
  {
    id: "ucrania",
    name: "Ucrania",
    region: "Europa",
    domain: ".ua",
    drive: "Derecha",
    plates: "Blanca con banda azul y bandera ucraniana a la izquierda",
    language: "Ucraniano",
    summary: "Extensas llanuras agrícolas ('tierra negra'), bosques al norte, alfabeto cirílico con las letras 'і', 'ї', 'є' y 'ґ', y matrículas con bandera azul y amarilla.",
    bollards: "Bolardos blancos con reflectante rojo o blanco/negro según el tipo de vía.",
    poles: "Postes de hormigón o madera en caminos rurales y carreteras secundarias.",
    signs: "Carteles en cirílico con calles denominadas 'вул.' (vul. / vulytsya) y carreteras internacionales/nacionales (M, H, P).",
    images: [],
    tips: [
      "Las letras cirílicas 'і', 'ї' y 'є' distinguen rápidamente al ucraniano del ruso o el búlgaro.",
      "La franja azul y amarilla en el extremo izquierdo de la matrícula es muy clara."
    ]
  },
  {
    id: "croacia",
    name: "Croacia",
    region: "Europa",
    domain: ".hr",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y escudo croata junto al código de ciudad",
    language: "Croata",
    summary: "Costa adriática con islas y piedra caliza, interior de colinas y llanuras, y alfabeto latino con 'č', 'ć', 'đ', 'š' y 'ž'.",
    bollards: "Bolardos blancos con reflectantes según el tramo de carretera y quitamiedos en zonas costeras y de montaña.",
    poles: "Postes de hormigón o madera en zonas rurales y costeras.",
    signs: "Autopistas con prefijo 'A' (como A1) y carreteras estatales con 'D', con palabras como 'Ulica' ('ul.') o 'Cesta'.",
    images: [],
    tips: [
      "El escudo a cuadros rojos y blancos en la matrícula junto a las letras de ciudad (como ZG, ST, RI) es muy característico.",
      "La costa dálmata tiene piedra clara, cipreses y calas rocosas."
    ]
  },
  {
    id: "eslovenia",
    name: "Eslovenia",
    region: "Europa",
    domain: ".si",
    drive: "Derecha",
    plates: "Blanca con banda azul UE y código de región",
    language: "Esloveno",
    summary: "Paisaje muy verde entre los Alpes, colinas y un pequeño tramo de costa adriática, con carreteras limpias y letras 'č', 'š' y 'ž'.",
    bollards: "Bolardos blancos con franja negra o reflectantes en carreteras principales y secundarias.",
    poles: "Postes de hormigón o madera en valles y zonas rurales.",
    signs: "Autopistas con prefijo 'A' y vías rápidas con 'H', con palabras como 'Ulica' ('ul.') o 'Cesta'.",
    images: [],
    tips: [
      "Combina relieve alpino/boscoso centroeuropeo con el mismo sistema de acentos eslavos ('č', 'š', 'ž') que Croacia.",
      "Es un país compacto con señalización muy cuidada."
    ]
  },
  {
    id: "serbia",
    name: "Serbia",
    region: "Europa",
    domain: ".rs",
    drive: "Derecha",
    plates: "Blanca con banda azul, escudo serbio y código de ciudad",
    language: "Serbio",
    summary: "Valles fluviales (Danubio, Sava), colinas y montañas, donde conviven el alfabeto cirílico y el latino en carteles y comercios.",
    bollards: "Bolardos blancos con reflectantes o franjas según el tipo de carretera.",
    poles: "Postes de hormigón o madera en zonas rurales y carreteras comarcales.",
    signs: "Autopistas con prefijo 'A' y carreteras estatales con números o letras, con topónimos en cirílico y/o latín.",
    images: [],
    tips: [
      "Ver el mismo nombre o palabra en cirílico y en alfabeto latino (con 'č', 'ć', 'đ', 'š', 'ž') es muy típico de Serbia.",
      "Las matrículas llevan el escudo serbio antes de las dos letras de ciudad."
    ]
  },
  {
    id: "bosnia-y-herzegovina",
    name: "Bosnia y Herzegovina",
    region: "Europa",
    domain: ".ba",
    drive: "Derecha",
    plates: "Blanca con banda azul (sin escudo nacional) y formato de 3 letras, guion, 1 dígito y 2 letras",
    language: "Bosnio, croata y serbio",
    summary: "Montañas y valles profundos, carreteras sinuosas, arquitectura mixta (otomana, austrohúngara y yugoslava) y doble alfabeto cirílico/latino.",
    bollards: "Bolardos blancos o con reflectantes en tramos de montaña y carreteras principales.",
    poles: "Postes de hormigón y madera frecuentes en valles y pueblos de montaña.",
    signs: "Carteles a menudo con duplicado o alternancia entre alfabeto latino y cirílico en carreteras y localidades.",
    images: [],
    tips: [
      "Las matrículas tienen un formato muy particular sin escudo estatal (por ejemplo ABC-1-DE).",
      "El relieve montañoso con valles estrechos y ríos es muy habitual."
    ]
  },
  {
    id: "montenegro",
    name: "Montenegro",
    region: "Europa",
    domain: ".me",
    drive: "Derecha",
    plates: "Blanca con banda azul y dos letras de municipio seguidas de números",
    language: "Montenegrino",
    summary: "Contraste brusco entre costa adriática escarpada y montañas altas del interior, con carreteras de curvas y uso de cirílico y latín.",
    bollards: "Bolardos blancos con reflectantes o marcas en bordes de carretera en zonas de montaña.",
    poles: "Postes de hormigón y madera en zonas rurales y pasos elevados.",
    signs: "Carreteras principales con numeración 'M-' y topónimos en alfabeto latino o cirílico.",
    images: [],
    tips: [
      "Las matrículas empiezan por dos letras del municipio (como PG, BD, KO, NK) y un código de ciudad pequeño.",
      "Pasar de calas mediterráneas a picos montañosos en pocos kilómetros es muy característico."
    ]
  },
  {
    id: "albania",
    name: "Albania",
    region: "Europa",
    domain: ".al",
    drive: "Derecha",
    plates: "Blanca con banda roja a la izquierda y dos letras de provincia a la derecha",
    language: "Albanés",
    summary: "Montañas, costa adriática/jónica, carreteras con curvas, búnkeres antiguos visibles en algunos paisajes y el idioma albanés con 'ë' y 'ç'.",
    bollards: "Bolardos blancos o marcas viales variables según el tramo de carretera.",
    poles: "Postes de hormigón y madera con cableado a veces visible en zonas rurales y periféricas.",
    signs: "Carreteras con códigos 'SH' (como SH1, SH2, SH8) y palabras como 'Rruga' (calle) o 'Dalje' (salida).",
    images: [],
    tips: [
      "La franja roja a la izquierda de la matrícula (en lugar de azul) es una pista rápida de Albania.",
      "El albanés usa sobre todo 'ë' y 'ç' y palabras como 'Rruga' o 'Qyteti'."
    ]
  },
  {
    id: "macedonia-del-norte",
    name: "Macedonia del Norte",
    region: "Europa",
    domain: ".mk",
    drive: "Derecha",
    plates: "Blanca con banda azul, código de dos letras de ciudad y dos letras + tres dígitos",
    language: "Macedonio (y albanés en zonas occidentales)",
    summary: "Valles rodeados de montañas, lagos como Ohrid o Prespa, alfabeto cirílico con letras propias como 'ѓ', 'ќ', 'ѕ', 'ј', 'љ', 'њ' y 'џ'.",
    bollards: "Bolardos blancos o con reflectantes según el tipo de vía.",
    poles: "Postes de hormigón o madera en zonas rurales y carreteras secundarias.",
    signs: "Autopistas con 'A' y carreteras nacionales con 'R', en cirílico y/o transliteración latina.",
    images: [],
    tips: [
      "Las letras cirílicas 'ѓ' y 'ќ' distinguen rápido al macedonio de otros idiomas cirílicos.",
      "En el oeste y noroeste verás carteles y comercios también en albanés."
    ]
  },
  {
    id: "moldavia",
    name: "Moldavia",
    region: "Europa",
    domain: ".md",
    drive: "Derecha",
    plates: "Blanca con banda azul y bandera moldava a la izquierda",
    language: "Rumano (moldavo)",
    summary: "Colinas suaves, viñedos y campos agrícolas entre los ríos Prut y Dniéster, con idioma rumano en alfabeto latino.",
    bollards: "Bolardos blancos o con reflectantes en carreteras principales.",
    poles: "Postes de hormigón o madera en caminos rurales y pueblos.",
    signs: "Carreteras con códigos como 'M', 'R' o 'G' y palabras en rumano como 'Strada' o 'Sat'.",
    images: [],
    tips: [
      "Combina idioma rumano con paisaje de colinas agrícolas y viñedos sin los grandes picos de los Cárpatos.",
      "La matrícula muestra la bandera moldava en la banda azul izquierda."
    ]
  },
  {
    id: "luxemburgo",
    name: "Luxemburgo",
    region: "Europa",
    domain: ".lu",
    drive: "Derecha",
    plates: "Amarilla delante y detrás (con banda azul UE)",
    language: "Luxemburgués, francés y alemán",
    summary: "País pequeño, muy próspero y arbolado, con matrículas amarillas, carreteras en excelente estado y presencia habitual de francés y alemán.",
    bollards: "Bolardos blancos con banda reflectante roja o blanca.",
    poles: "Postes metálicos y de hormigón limpios y bien mantenidos.",
    signs: "Señalización clara en francés/alemán/luxemburgués y autopistas con prefijo 'A' o 'B'.",
    images: [],
    tips: [
      "Si ves matrículas amarillas como en Países Bajos pero con relieve de colinas/bosques y carteles en francés o alemán, revisa Luxemburgo.",
      "El tráfico y las infraestructuras suelen verse muy cuidadas."
    ]
  },
  {
    id: "islandia",
    name: "Islandia",
    region: "Europa",
    domain: ".is",
    drive: "Derecha",
    plates: "Blanca con banda azul e 'IS' (sin estrellas de la UE)",
    language: "Islandés",
    summary: "Paisaje volcánico, campos de lava cubiertos de musgo, cascadas, glaciares, carreteras largas con pocos árboles y bolardos amarillos.",
    bollards: "Bolardos amarillos muy visibles en carreteras principales (como la Ring Road / Ruta 1).",
    poles: "Postes de madera o metal espaciados en zonas abiertas y costeras.",
    signs: "Carreteras numeradas (la principal es la '1') y palabras en islandés con 'þ', 'ð', 'æ' y 'ö' (como 'Vegur').",
    images: [],
    tips: [
      "El paisaje volcánico/musgoso casi sin árboles junto con bolardos amarillos y letras 'þ' o 'ð' es inconfundible.",
      "La matrícula lleva 'IS' en azul en lugar de las estrellas de la UE."
    ]
  },
  {
    id: "andorra",
    name: "Andorra",
    region: "Europa",
    domain: ".ad",
    drive: "Derecha",
    plates: "Blanca con franja azul o 'AND' a la izquierda y escudo andorrano",
    language: "Catalán",
    summary: "Valle pirenaico de alta montaña entre España y Francia, con carreteras de curvas, estaciones de esquí y abundante comercio e idioma catalán.",
    bollards: "Bolardos y marcas viales variables en carreteras de montaña y accesos.",
    poles: "Postes de madera, hormigón o metal en valles y núcleos urbanos de montaña.",
    signs: "Señales en catalán ('Carrer', 'Av.', 'Sortida') y carreteras numeradas ('CG-1', 'CG-2', etc.).",
    images: [],
    tips: [
      "Combina paisaje pirenaico de alta montaña con idioma catalán y un entorno muy comercial.",
      "Las matrículas llevan el escudo de Andorra y la identificación 'AND'."
    ]
  },
  {
    id: "monaco",
    name: "Mónaco",
    region: "Europa",
    domain: ".mc",
    drive: "Derecha",
    plates: "Blanca con escudo principesco a la izquierda y cuatro caracteres",
    language: "Francés",
    summary: "Enclave urbano costero junto a la Riviera francesa con edificios altos, puertos deportivos, túneles y calles muy densas.",
    bollards: "Predomina la señalización urbana y vial de ciudad compacta frente a bolardos de carretera abierta.",
    poles: "Farolas y postes urbanos en calles muy transitadas y zonas portuarias.",
    signs: "Señalización en francés en un entorno urbano muy compacto y con desniveles pronunciados.",
    images: [],
    tips: [
      "Si ves entorno urbano mediterráneo/francés extremadamente denso en ladera o junto a yates y puertos, revisa Mónaco.",
      "Las matrículas llevan el escudo de Mónaco a la izquierda y un código corto de cuatro caracteres."
    ]
  },
  {
    id: "malta",
    name: "Malta",
    region: "Europa",
    domain: ".mt",
    drive: "Izquierda",
    plates: "Blanca o amarilla con banda azul y 'M' a la izquierda",
    language: "Maltés e inglés",
    summary: "Archipiélago mediterráneo con piedra caliza color miel, muros de piedra seca, conducción por la izquierda y un idioma semítico mezclado con italiano e inglés.",
    bollards: "Señalización vial adaptada a vías insulares y urbanas.",
    poles: "Postes y cableado visibles en calles y carreteras secundarias de las islas.",
    signs: "Carteles en inglés y maltés con palabras como 'Triq' (calle) y letras como 'ġ', 'ħ', 'ż' y 'ċ'.",
    images: [],
    tips: [
      "Conducción por la izquierda en un entorno mediterráneo de piedra clara con palabras en maltés ('Triq') e inglés.",
      "Las letras 'ġ', 'ħ' y 'ż' en carteles o tiendas ayudan a distinguir el maltés."
    ]
  },
  {
    id: "san-marino",
    name: "San Marino",
    region: "Europa",
    domain: ".sm",
    drive: "Derecha",
    plates: "Blanca con escudo de San Marino a la izquierda y código 'RSM'",
    language: "Italiano",
    summary: "Enclave montañoso dentro de Italia coronado por el monte Titano y sus torres, con estética y cartelería muy similares a las italianas.",
    bollards: "Bolardos y marcas viales en carreteras de colina y acceso.",
    poles: "Postes y alumbrado típicos de zonas urbanas y de colina en el norte/centro de Italia.",
    signs: "Cartelería en italiano y carreteras locales en entorno de colina/montaña.",
    images: [],
    tips: [
      "Parece mucho Italia a simple vista, pero fíjate en el escudo de San Marino en matrículas y la cercanía al monte Titano.",
      "Es un territorio pequeño y montañoso rodeado por Emilia-Romaña y Las Marcas."
    ]
  },
  {
    id: "ciudad-del-vaticano",
    name: "Ciudad del Vaticano",
    region: "Europa",
    domain: ".va",
    drive: "Derecha",
    plates: "Blanca con 'SCV' y escudo papal",
    language: "Italiano y latín",
    summary: "Pequeño enclave amurallado dentro de Roma con plazas monumentales, basílica y calles vigiladas en un entorno urbano romano.",
    bollards: "Delimitations y bolardos urbanos propios de accesos peatonales y zonas restringidas.",
    poles: "Alumbrado y mobiliario urbano de entorno romano.",
    signs: "Indicaciones en italiano y latín en un recinto amurallado dentro de Roma.",
    images: [],
    tips: [
      "Solo aparecerá en zonas muy concretas dentro del recinto vaticano en Roma.",
      "Las matrículas oficiales llevan las siglas 'SCV' (Stato della Città del Vaticano)."
    ]
  },
  {
    id: "estados-unidos",
    name: "Estados Unidos",
    region: "América",
    domain: ".us",
    drive: "Derecha",
    plates: "Variada por estado (delantera y trasera o solo trasera según el estado), a menudo con colores o diseños estatales",
    language: "Inglés",
    summary: "Enorme variedad de paisajes —desde desiertos del suroeste y grandes llanuras hasta bosques, costas y ciudades cuadriculadas—, con líneas amarillas centrales y autopistas interestatales.",
    bollards: "Menos estandarizados que en Europa; suelen verse reflectantes o delineadores en curvas, arcenes y obras según el estado.",
    poles: "Postes de madera con transformadores cilíndricos colgados y tendido aéreo muy habitual en calles y carreteras secundarias.",
    signs: "Señales interestatales con escudo rojo y azul ('I-...'), rutas 'US' y rutas estatales, además de semáforos a menudo colgados sobre cables o pórticos.",
    images: [],
    tips: [
      "Las líneas centrales amarillas y las carreteras interestatales/estatales con escudos o números son clave para orientarte.",
      "Fíjate en la arquitectura, vegetación y el formato de las calles en cuadrícula (avenues, streets, boulevards)."
    ]
  },
  {
    id: "canada",
    name: "Canadá",
    region: "América",
    domain: ".ca",
    drive: "Derecha",
    plates: "Variada por provincia o territorio, con el lema o diseño provincial (como 'Je me souviens' en Quebec)",
    language: "Inglés y francés",
    summary: "Bosques boreales, lagos, praderas y montañas en el oeste, con carreteras amplias, líneas amarillas centrales y presencia del francés sobre todo en Quebec y zonas bilingües.",
    bollards: "Delineadores reflectantes o postes guía en arcenes y curvas según la provincia y el clima invernal.",
    poles: "Postes de madera con transformadores y cableado aéreo en zonas urbanas y rurales.",
    signs: "Señales con numeración provincial y rutas como la Trans-Canada ('1'), y carteles en inglés y/o francés (como 'Arrêt' en vez de 'Stop').",
    images: [],
    tips: [
      "Ver francés en señales y comercios —especialmente 'Arrêt' en señales de alto— apunta muy fuerte a Quebec o zonas francófonas.",
      "Los paisajes de pinos/coníferas, lagos y carreteras rectas o de montaña son muy habituales."
    ]
  },
  {
    id: "mexico",
    name: "México",
    region: "América",
    domain: ".mx",
    drive: "Derecha",
    plates: "Variada por estado con diseños y colores propios en las matrículas",
    language: "Español",
    summary: "Relieve montañoso, altiplano, zonas áridas al norte y vegetación tropical al sur, con topes reductores de velocidad, postes de hormigón escalonados y abundante comercio local.",
    bollards: "Bolardos y delineadores viales variables según carreteras federales, estatales o tramos urbanos.",
    poles: "Muy característicos los postes de hormigón escalonados o con agujeros/refuerzos y el cableado aéreo denso en zonas urbanas.",
    signs: "Carreteras federales con escudo y numeración ('MEX ...'), además de topes ('TOPE') y señales de precaución en español.",
    images: [],
    tips: [
      "Los postes de hormigón escalonados, los topes en calles y carreteras y los escudos de carreteras federales ('MEX') son pistas muy útiles.",
      "La vegetación y la arquitectura cambian mucho entre el norte seco, el centro montañoso y el sur tropical."
    ]
  },
  {
    id: "brasil",
    name: "Brasil",
    region: "América",
    domain: ".br",
    drive: "Derecha",
    plates: "Formato Mercosur (blanco con franja superior azul y código alfanumérico) o antiguas grises según el vehículo",
    language: "Portugués",
    summary: "País enorme con selva, cerrado, costas tropicales, colinas y ciudades densas, idioma portugués, reverso de señales a menudo en negro y postes de hormigón escalonados.",
    bollards: "Delineadores reflectantes y marcas viales en carreteras federales ('BR-...') y estatales.",
    poles: "Postes de hormigón escalonados o circulares muy frecuentes en carreteras y pueblos.",
    signs: "Carreteras con códigos 'BR-...' y palabras en portugués como 'Rua', 'Avenida', 'Rodovia' o 'Pare'.",
    images: [],
    tips: [
      "El idioma portugués (con 'ç', 'ã', 'õ' y palabras como 'Rua' o 'Rodovia') te separa rápido del resto de Sudamérica.",
      "El reverso negro en muchas señales y los postes escalonados ayudan mucho cuando no hay texto claro."
    ]
  },
  {
    id: "argentina",
    name: "Argentina",
    region: "América",
    domain: ".ar",
    drive: "Derecha",
    plates: "Formato Mercosur (blanco con franja superior azul) o patente alfanumérica anterior",
    language: "Español",
    summary: "Desde la pampa llana y zonas agrícolas hasta el norte árido/andino y la Patagonia ventosa y fría al sur, con rutas nacionales y provinciales bien señalizadas.",
    bollards: "Delineadores y postes reflectantes en rutas nacionales ('RN ...') y provinciales ('RP ...').",
    poles: "Postes de madera, hormigón o metal según la región y el tipo de vía.",
    signs: "Rutas nacionales con escudo 'RN' y rutas provinciales con 'RP', además de términos locales en español.",
    images: [],
    tips: [
      "Los carteles de rutas con 'RN' (Ruta Nacional) o 'RP' (Ruta Provincial) son una pista directa.",
      "El cambio climático y de paisaje de norte a sur es enorme: calor seco o selva al norte, llanura en el centro y estepa/montaña fría en el sur."
    ]
  },
  {
    id: "chile",
    name: "Chile",
    region: "América",
    domain: ".cl",
    drive: "Derecha",
    plates: "Blanca con franja azul o negra arriba y formato de cuatro letras y dos dígitos (o dos letras y cuatro dígitos en modelos más antiguos)",
    language: "Español",
    summary: "Franja estrecha y alargada entre la cordillera de los Andes y el océano Pacífico, con desierto de Atacama al norte, valle central agrícola y bosques/fiordos al sur.",
    bollards: "Delineadores y barreras en carreteras principales como la Ruta 5 (Panamericana) y caminos de montaña.",
    poles: "Postes de madera o hormigón según zonas urbanas, agrícolas o del sur.",
    signs: "Señales de rutas con escudo azul o numeración como '5' y cartelería en español con vocabulario chileno ('Caletera', 'Pasarela', 'Bajada').",
    images: [],
    tips: [
      "Tener la cordillera de los Andes a un lado y el mar o valle central al otro —junto con palabras como 'Caletera' o 'Pasarela'— ubica muy bien a Chile.",
      "Las matrículas con cuatro letras seguidas de dos números son muy reconocibles."
    ]
  }
];
