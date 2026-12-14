const PAISES_DATA = [
  {
    id: "espana",
    name: "España",
    region: "Europa",
    domain: ".es",
    drive: "Derecha",
    plate: "Blanca con banda azul UE",
    language: "Español (y cooficiales: catalán, gallego, euskera)",
    summary: "Pasos de peatones con 8 franjas blancas, bolardos blancos con franja amarilla o naranja y arquitectura mediterránea o atlántica muy reconocible.",
    bollards: "Bolardos blancos rectangulares o cilíndricos con banda reflectante amarilla/naranja en la parte superior.",
    poles: "Postes de madera o de hormigón rectangular con agujeros; cables eléctricos cruzando fachadas en pueblos.",
    signs: "Señal de paso de peatones con 8 rayas (en casi toda Europa son 5). Carteles de autovía azules (A-) y nacionales rojas (N-).",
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
    tips: [
      "El idioma finés no se parece al sueco ni al noruego: busca palabras con 'ä', 'ö' y terminaciones como '-tie' (calle) o '-katu'.",
      "En zonas bilingües de la costa oeste verás los carteles escritos primero en finés y debajo en sueco.",
      "Carreteras muy rectas con abedules de tronco blanco a ambos lados son el paisaje estándar."
    ]
  }
];
