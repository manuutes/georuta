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
      }
    ],
    tips: [
      "En el norte (Galicia, Asturias, Cantabria, País Vasco) el paisaje es muy verde, húmedo y con tejados de teja oscura o pizarra.",
      "En el centro y sur predominan campos de olivos, tierra ocre y pueblos encalados en blanco (Andalucía, Extremadura, Castilla-La Mancha).",
      "Si ves rótulos bilingües con 'Carrer' o 'Avinguda', estás en Cataluña, Comunidad Valenciana o Baleares."
    ]
  },
  {
    id: "francia",
    name: "Francia",
    region: "Europa",
    domain: ".fr",
    drive: "Derecha",
    plate: "Blanca con dos bandas azules (izquierda y derecha)",
    language: "Francés",
    summary: "Bolardos blancos con cuello rojo o gris, placas azules en las esquinas de las calles y carreteras departamentales con prefijo D.",
    bollards: "Cilíndricos blancos con franja roja alrededor de la parte superior (o gris en carreteras secundarias).",
    poles: "Postes de hormigón con peldaños metálicos laterales o postes metálicos galvanizados.",
    signs: "Carteles de dirección rectangulares blancos o verdes con flecha integrada y códigos D (Departamental) o N (Nacional).",
    images: [],
    tips: [
      "Las matrículas francesas tienen franja azul tanto a la izquierda como a la derecha (único país grande de la UE así junto a Italia).",
      "Los nombres de las calles suelen ir en placas azules con borde blanco atornilladas directamente a las paredes.",
      "El norte es llano y verde con ladrillo rojo; el sur (Provenza) tiene piedra clara y cipreses."
    ]
  },
  {
    id: "brasil",
    name: "Brasil",
    region: "América",
    domain: ".br",
    drive: "Derecha",
    plate: "Blanca con banda superior azul (Mercosur)",
    language: "Portugués",
    summary: "Tierra rojiza intensa, parte trasera de las señales pintada de negro y postes de hormigón rectangulares con escalones.",
    bollards: "Poco frecuentes en carreteras rurales; cuando aparecen suelen ser pequeños hitos blancos con reflectante.",
    poles: "Postes de hormigón rectangulares con huecos tipo escalera (muy característicos de Brasil).",
    signs: "El reverso de todas las señales de tráfico está pintado de color negro mate. Líneas amarillas en el centro de la calzada.",
    images: [],
    tips: [
      "El color rojo intenso de la tierra en arcenes y caminos rurales es una de las pistas más rápidas.",
      "Fíjate en los prefijos telefónicos de dos dígitos entre paréntesis en carteles comerciales, como (11) São Paulo o (21) Río.",
      "La vegetación tropical húmeda en el norte contrasta con las zonas más secas del interior (Cerrado y Caatinga)."
    ]
  },
  {
    id: "japon",
    name: "Japón",
    region: "Asia",
    domain: ".jp",
    drive: "Izquierda",
    plate: "Blanca o amarilla (kei cars)",
    language: "Japonés (Kanji, Hiragana, Katakana)",
    summary: "Cámara situada más baja de lo habitual, reflectores circulares naranjas, escritura japonesa y bandas negras y amarillas en postes.",
    bollards: "Delgados y blancos con reflectores redondos naranjas o blancos en la parte superior.",
    poles: "Postes de hormigón cilíndricos con placas verticales de dirección y franjas diagonales negras y amarillas en la base.",
    signs: "Señales de 'Pare' triangulares invertidas rojas con texto en japonés ('止まれ') y flechas azules indicando el borde de la vía en zonas nevadas.",
    images: [],
    tips: [
      "La 'low cam' (cámara baja de Google) hace que los coches y bordillos se vean desde una perspectiva más cercana al suelo.",
      "Los coches pequeños (kei cars) llevan matrícula amarilla con letras negras.",
      "En Hokkaido (norte) verás flechas rojas y blancas apuntando hacia abajo sobre la carretera para marcar el borde cuando nieva."
    ]
  },
  {
    id: "australia",
    name: "Australia",
    region: "Oceanía",
    domain: ".au",
    drive: "Izquierda",
    plate: "Blanca (varía según el estado)",
    language: "Inglés",
    summary: "Bolardos blancos finos con reflectante rojo a la izquierda y blanco a la derecha, eucaliptos y señales de velocidad negras sobre blanco.",
    bollards: "Láminas blancas flexibles con un rectángulo rojo en el lado izquierdo de la carretera y blanco en el derecho.",
    poles: "Postes de madera o metálicos 'Stobie' (dos vigas de acero con hormigón en medio, típicos de Australia Meridional).",
    signs: "Límites de velocidad en números negros dentro de un círculo rojo sobre fondo rectangular blanco.",
    images: [],
    tips: [
      "Los postes 'Stobie' (acero + hormigón) son exclusivos de South Australia (Adelaida y alrededores).",
      "Si el suelo es muy rojo y árido con matorral bajo, estás en el Outback interior.",
      "En Tasmania el paisaje es mucho más verde, montañoso y templado que en el continente."
    ]
  },
  {
    id: "sudafrica",
    name: "Sudáfrica",
    region: "África",
    domain: ".za",
    drive: "Izquierda",
    plate: "Blanca (varía por provincia)",
    language: "Inglés, Afrikáans, Zulú, Xhosa",
    summary: "Conducción por la izquierda, líneas exteriores amarillas continuas en los bordes y carreteras nacionales con prefijo N.",
    bollards: "Postes blancos bajos con reflectante rojo o amarillo en los bordes de la vía.",
    poles: "Postes de madera con crucetas simples en zonas rurales.",
    signs: "Carreteras nacionales marcadas con una 'N' dentro de un pentágono verde/amarillo y señales de advertencia triangulares con fondo blanco.",
    images: [],
    tips: [
      "La combinación de conducir por la izquierda + líneas exteriores amarillas continuas apunta casi siempre al sur de África.",
      "Busca palabras en afrikáans como 'Straat', 'Pad', 'Laan' o 'Rivier' en carteles urbanos.",
      "Alrededor de Ciudad del Cabo verás montañas planas y vegetación tipo fynbos."
    ]
  },
  {
    id: "polonia",
    name: "Polonia",
    region: "Europa",
    domain: ".pl",
    drive: "Derecha",
    plate: "Blanca con banda azul UE (código PL)",
    language: "Polaco (letras Ł, Ż, Ź, Ś, Ć, Ń, Ą, Ę)",
    summary: "Postes de hormigón con huecos largos verticales, letras como Ł y bolardos blancos con franja roja inclinada.",
    bollards: "Blancos con una franja roja inclinada y a menudo el número de carretera y kilómetro impresos.",
    poles: "Postes de hormigón con una serie de agujeros rectangulares largos de arriba abajo.",
    signs: "Señales de paso de peatones con fondo rojo alrededor del triángulo azul o señales amarillas de advertencia con borde rojo.",
    images: [],
    tips: [
      "La letra 'Ł' (una L cruzada por una barra diagonal) es una de las pistas más seguras de Polonia.",
      "Los pueblos suelen tener casas cuadradas de dos plantas con tejados planos o ligeramente inclinados.",
      "Es un país mayoritariamente llano, salvo en el extremo sur (montes Tatra cerca de Eslovaquia)."
    ]
  },
  {
    id: "mexico",
    name: "México",
    region: "América",
    domain: ".mx",
    drive: "Derecha",
    plate: "Blanca con diseños variados por estado",
    language: "Español",
    summary: "Postes octogonales de hormigón, señal de ALTO roja octogonal y muros pintados con publicidad o propaganda política.",
    bollards: "Hitos blancos bajos con reflectante blanco o amarillo en autopistas de cuota.",
    poles: "Postes de hormigón de sección octogonal con crucetas metálicas o de hormigón.",
    signs: "Señal octogonal roja con la palabra 'ALTO' (en Sudamérica suele poner 'PARE').",
    images: [],
    tips: [
      "La diferencia entre 'ALTO' (México y Centroamérica) y 'PARE' (Sudamérica) descarta medio continente en un segundo.",
      "Los topes (badenes) y las bardas pintadas a mano anunciando negocios o partidos políticos son omnipresentes.",
      "La península de Yucatán es completamente plana y con selva baja; el centro es montañoso y más seco."
    ]
  },
  {
    id: "finlandia",
    name: "Finlandia",
    region: "Europa",
    domain: ".fi",
    drive: "Derecha",
    plate: "Blanca con banda azul UE (código FIN)",
    language: "Finés y Sueco (vocales dobles aa, ee, ii, ä, ö)",
    summary: "Palabras largas llenas de vocales dobles, bosques interminables de abedules y pinos, y señales de peatones con borde amarillo.",
    bollards: "Blancos con una franja negra inclinada y un rectángulo amarillo reflectante.",
    poles: "Postes de madera sencillos junto a carreteras muy rectas rodeadas de bosque.",
    signs: "Señales de advertencia triangulares con fondo amarillo y borde rojo, y pasos de peatones con contorno amarillo.",
    images: [],
    tips: [
      "El idioma finés no se parece al sueco ni al noruego: busca palabras con 'ä', 'ö' y terminaciones como '-tie' (calle) o '-katu'.",
      "En zonas bilingües de la costa oeste verás los carteles escritos primero en finés y debajo en sueco.",
      "Carreteras muy rectas con abedules de tronco blanco a ambos lados son el paisaje estándar."
    ]
  },
  {
    id: "portugal",
    name: "Portugal",
    region: "Europa",
    domain: ".pt",
    drive: "Derecha",
    plate: "Blanca con banda azul UE y franja amarilla a la derecha",
    language: "Portugués",
    summary: "Muy parecido a España en el paisaje, pero se distingue rápido por la franja amarilla derecha en las matrículas y los bolardos blancos con franja roja.",
    bollards: "Bolardos blancos con franja reflectante roja en la parte superior.",
    poles: "Postes de madera o de hormigón; abundante cableado en zonas urbanas y aldeas.",
    signs: "Carteles de dirección azules y blancos; en carreteras secundarias aparecen códigos N (Nacional) o EN.",
    images: [],
    tips: [
      "La franja amarilla en el extremo derecho de la matrícula delata a Portugal al instante frente a España.",
      "Busca terminaciones como '-ão', '-ões' o '-inho' en carteles y nombres de calle.",
      "El norte (Oporto, Braga) es más verde y húmedo; el Alentejo y el sur son más llanos, cálidos y con alcornoques."
    ]
  },
  {
    id: "reino-unido",
    name: "Reino Unido",
    region: "Europa",
    domain: ".uk",
    drive: "Izquierda",
    plate: "Blanca delante y amarilla detrás",
    language: "Inglés (y galés, gaélico escocés)",
    summary: "Conducción por la izquierda, matrículas traseras amarillas, señales de velocidad en millas por hora (mph) y arquitectura de ladrillo o piedra muy característica.",
    bollards: "Bolardos blancos o grises con reflectantes rojos y blancos; en muchas zonas urbanas son negros y blancos.",
    poles: "Postes de madera o metálicos en calles y carreteras rurales.",
    signs: "Señales de advertencia triangulares con borde rojo y fondo blanco; límites en 'mph' en vez de 'km/h'.",
    images: [],
    tips: [
      "Las matrículas traseras amarillas en coches y furgonetas son una pista casi infalible.",
      "Si ves carteles bilingües con doble 'dd', 'll' o 'w' (como 'Araf' o 'Gorsaf'), estás en Gales.",
      "Las tierras altas de Escocia tienen colinas abiertas, brezo y pocos árboles altos."
    ]
  },
  {
    id: "irlanda",
    name: "Irlanda",
    region: "Europa",
    domain: ".ie",
    drive: "Izquierda",
    plate: "Blanca con banda azul UE (código IRL)",
    language: "Inglés e Irlandés (Gaélico)",
    summary: "Conducción por la izquierda con matrículas blancas delante y detrás, distancias en kilómetros y carteles en irlandés e inglés.",
    bollards: "Bolardos blancos o grises con reflectante rojo a la izquierda y blanco a la derecha.",
    poles: "Postes de madera con crucetas de madera en zonas rurales.",
    signs: "Nombres de lugares en cursiva irlandesa arriba y en redonda inglesa abajo; carreteras con prefijo N o R.",
    images: [],
    tips: [
      "A diferencia de Reino Unido, en Irlanda la matrícula trasera es blanca (no amarilla) y las señales de velocidad van en km/h.",
      "Los muros de piedra seca y los prados verdes con setos son muy habituales en el oeste y el interior.",
      "Palabras como 'Baile' (pueblo) o 'Bóthar' (camino) aparecen en carteles locales."
    ]
  },
  {
    id: "paises-bajos",
    name: "Países Bajos",
    region: "Europa",
    domain: ".nl",
    drive: "Derecha",
    plate: "Amarilla completa (con banda azul UE a la izquierda)",
    language: "Neerlandés",
    summary: "Matrículas amarillas en la mayoría de coches, carriles bici rojos separados por bordillos o líneas, canales y terreno totalmente llano.",
    bollards: "Bolardos blancos con franja negra inclinada y reflectante rojo o blanco según el lado.",
    poles: "Farolas y postes metálicos limpios; cableado eléctrico casi siempre soterrado.",
    signs: "Carriles bici asfaltados en rojo o rojo ladrillo y señales azules características de rutas ciclistas y autopistas.",
    images: [],
    tips: [
      "La combinación de matrículas amarillas + carriles bici rojos + terreno plano es súper reconocible.",
      "Los nombres de calles suelen terminar en '-straat', '-weg' o '-laan' y hay canales o diques en muchas zonas.",
      "Si ves carteles bilingües con 'strjitte' o 'wei', fíjate en la provincia de Frisia (norte)."
    ]
  },
  {
    id: "belgica",
    name: "Bélgica",
    region: "Europa",
    domain: ".be",
    drive: "Derecha",
    plate: "Blanca con letras y números en rojo",
    language: "Neerlandés (flamenco), Francés y Alemán",
    summary: "Matrículas con caracteres rojos, alumbrado público muy abundante incluso en carreteras secundarias y asfalto a veces irregular.",
    bollards: "Bolardos blancos con franja negra o reflectantes blancos/rojos.",
    poles: "Abundantes farolas y postes de hormigón/metal a lo largo de carreteras y calles.",
    signs: "Carteles con flecha direccional en el extremo y nombres de localidades que cambian de idioma según la región.",
    images: [],
    tips: [
      "Las matrículas belgas suelen llevar caracteres en rojo sobre fondo blanco (fácil de distinguir de otros países de la UE).",
      "El norte (Flandes) es más llano y habla neerlandés; el sur (Valonia) tiene más colinas y bosques y habla francés.",
      "Es habitual ver muchas farolas encendidas o alineadas a lo largo de tramos largos."
    ]
  },
  {
    id: "suiza",
    name: "Suiza",
    region: "Europa",
    domain: ".ch",
    drive: "Derecha",
    plate: "Blanca con escudo del cantón y bandera suiza",
    language: "Alemán, Francés, Italiano y Romanche",
    summary: "Matrículas cortas con el escudo del cantón a la derecha, calles muy limpias y cuidadas, y relieves alpinos o prealpinos.",
    bollards: "Bolardos blancos con banda reflectante roja o negra.",
    poles: "Postes limpios y señalización muy ordenada; abundante infraestructura ferroviaria y de montaña.",
    signs: "Nombres de calles en placas azules o blancas con tipografía muy clara y códigos de cantón en matrículas (ZH, BE, GE, TI...).",
    images: [],
    tips: [
      "Mirar el escudo del cantón a la derecha de la matrícula (por ejemplo ZH para Zúrich, BE para Berna, VD para Vaud) afina muchísimo la zona.",
      "El idioma del cartel te separa rápido entre zona germanófona, francófona o italófona (Tesino).",
      "Las casas de madera tipo chalet y los prados alpinos son muy típicos de zonas de montaña."
    ]
  }
];
