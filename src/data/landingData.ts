export interface SearchDemoSample {
  id: string;
  queryLabel: string;
  type: 'Tema' | 'Pasaje puntual' | 'Palabra original' | 'Pregunta de vida';
  passageRef: string;
  summary: string;
  keyInsight: string;
  citations: string[];
}

export const SEARCH_DEMO_SAMPLES: SearchDemoSample[] = [
  {
    id: 'pasaje-puntual',
    queryLabel: 'Salmos 23:1-3',
    type: 'Pasaje puntual',
    passageRef: 'Salmos 23:1-3 (RVR1960 · Filtro de rango 1-3)',
    summary:
      '«Jehová es mi pastor; nada me faltará. En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará. Confortará mi alma; me guiará por sendas de justicia por amor de su nombre.»',
    keyInsight:
      'El verbo hebreo «roí» (רֹעִי) expresa cuidado continuo, provisión diaria y dirección personal en tiempo presente, no una idea abstracta.',
    citations: ['Salmos 23:1-3', 'Juan 10:11', 'Ezequiel 34:15'],
  },
  {
    id: 'palabra-original',
    queryLabel: 'Gracia (Charis) en Griego',
    type: 'Palabra original',
    passageRef: 'Efesios 2:8-9 · Estudio léxico Koiné',
    summary:
      'En el Nuevo Testamento, «cháris» (χάρις) describe el favor inmerecido de Dios que no solo perdona al creyente, sino que lo capacita interiormente para vivir en obediencia.',
    keyInsight:
      'Pablo contrasta «cháris» con «érgon» (obras humanas) para dejar claro que la salvación descansa enteramente en el carácter fiel de Dios.',
    citations: ['Efesios 2:8-9', 'Tito 2:11-12', '2 Corintios 12:9'],
  },
  {
    id: 'pregunta-vida',
    queryLabel: '¿Cómo vencer la ansiedad al servir?',
    type: 'Pregunta de vida',
    passageRef: 'Filipenses 4:6-7 · Respuesta pastoral',
    summary:
      'La Escritura no niega las cargas del ministerio ni de la vida diaria, pero invita a reemplazar la preocupación paralizante («merimnáō», mente dividida) por oración específica acompañada de acción de gracias.',
    keyInsight:
      'La paz de Dios actúa como «phrouréō»: un término militar que significa montar guardia alrededor del corazón y los pensamientos.',
    citations: ['Filipenses 4:6-7', '1 Pedro 5:7', 'Isaías 26:3'],
  },
  {
    id: 'versiculos-sueltos',
    queryLabel: 'Romanos 8:1, 28, 38-39',
    type: 'Pasaje puntual',
    passageRef: 'Romanos 8 (Selección 1, 28, 38-39)',
    summary:
      'Vista enfocada en cuatro versículos clave de seguridad doctrinal: sin condenación en Cristo (v. 1), propósito soberano en toda circunstancia (v. 28) y amor inseparable de Dios (vv. 38-39).',
    keyInsight:
      'El filtro puntual carga únicamente los versículos solicitados, evitando recorrer todo el capítulo cuando se prepara un bosquejo o consejería breve.',
    citations: ['Romanos 8:1', 'Romanos 8:28', 'Romanos 8:38-39'],
  },
];

export interface DiscoverTool {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const DISCOVER_TOOLS: DiscoverTool[] = [
  {
    number: '01',
    title: 'Capas y Preguntas (5 Modos Visuales)',
    summary: 'Del texto bíblico a la enseñanza práctica en cinco formatos listos para usar.',
    detail:
      'Incluye 7 Capas de Sabiduría, Preguntas Clave y Difíciles, Mapa Visual del Libro, Guía para Célula / Grupo Pequeño y Guion Creativo o Folleto. Todo exportable para copiar, imprimir o guardar en el cuaderno.',
  },
  {
    number: '02',
    title: 'Diccionario Bíblico Claro y Glosario',
    summary: 'Definiciones precisas con guía de pronunciación y contexto bíblico.',
    detail:
      'Aclara términos teológicos, medidas antiguas, oficios y expresiones difíciles sin lenguaje técnico innecesario.',
  },
  {
    number: '03',
    title: 'Enciclopedia Bíblica Integrada',
    summary: 'Artículos ordenados sobre libros, doctrinas, fiestas y acontecimientos.',
    detail:
      'Consulta directa dentro de la misma pantalla de estudio, 100% alineada a las Escrituras canónicas y fuentes clásicas.',
  },
  {
    number: '04',
    title: 'Quién es Quién en la Biblia',
    summary: 'Perfiles biográficos, genealogía y rol histórico de cada personaje.',
    detail:
      'Conoce su época, llamado, decisiones clave, lecciones espirituales y citas exactas donde aparece.',
  },
  {
    number: '05',
    title: 'Costumbres Hebreas y Cultura',
    summary: 'El trasfondo cotidiano que ilumina parábolas, pactos y profecías.',
    detail:
      'Hospitalidad, bodas judías, agricultura, sinagogas y oficios del primer siglo explicados con claridad.',
  },
  {
    number: '06',
    title: 'Entorno Bíblico en Láminas',
    summary: 'Galería de ilustraciones y láminas históricas ampliables.',
    detail:
      'Visualiza el tabernáculo, el templo de Jerusalén, las vestiduras sacerdotales y objetos de la época para enseñar en EBD o proyecciones.',
  },
  {
    number: '07',
    title: '¿Qué dice la Biblia sobre...?',
    summary: 'Respuestas prácticas para temas cotidianos y preguntas de vida.',
    detail:
      'Guía pastoral sobre matrimonio, finanzas, perdón, duelo, vocación y vida cristiana con fundamento escritural.',
  },
  {
    number: '08',
    title: 'Manuscritos y Códices Antiguos',
    summary: 'Rollos del Mar Muerto (Qumrán), Códice Sinaítico, Vaticano y Septuaginta.',
    detail:
      'Comprende cómo se preservó fielmente el texto bíblico a lo largo de los siglos con rigor histórico.',
  },
  {
    number: '09',
    title: 'Atlas Bíblico Interactivo',
    summary: 'Geografía bíblica conectada con rutas, regiones y acontecimientos.',
    detail:
      'Explora los viajes misioneros de Pablo, el éxodo y la tierra de Israel con distancias y contexto regional.',
  },
];

export interface FiveVisualMode {
  id: string;
  label: string;
  subtitle: string;
  items: string[];
}

export const FIVE_VISUAL_MODES: FiveVisualMode[] = [
  {
    id: 'capas',
    label: '7 Capas de Sabiduría',
    subtitle: 'Análisis progresivo de un versículo o tema en siete dimensiones ordenadas',
    items: [
      '1. Panorama y Propósito del texto',
      '2. Contexto Histórico y Arqueología',
      '3. Raíces Hebreas / Griegas y Recursos Literarios',
      '4. Trasfondo del Pensamiento Hebreo',
      '5. Conexiones Bíblicas y Línea Profética',
      '6. Explicación Amena con metáfora cotidiana',
      '7. Aplicación Práctica Diaria para el creyente',
    ],
  },
  {
    id: 'preguntas',
    label: 'Preguntas Clave y Difíciles',
    subtitle: 'Método inductivo y respuesta pastoral frente a pasajes complejos',
    items: [
      'Las 5 preguntas inductivas esenciales para observar, interpretar y aplicar cualquier texto',
      'Aclaración bíblica de aparentes contradicciones o dudas frecuentes de la fe',
      'Respuestas claras y respetuosas preparadas para responder en clase o consejería',
    ],
  },
  {
    id: 'mapa',
    label: 'Mapa Visual del Libro',
    subtitle: 'Panorama completo aplicable a cualquiera de los 66 libros canónicos',
    items: [
      'Autor, época de redacción, público original y género literario',
      'Versículo llave y dónde se revela la persona y obra de Cristo',
      'Bloques estructurales, personajes principales y símbolos recurrentes',
    ],
  },
  {
    id: 'celula',
    label: 'Guía para Célula / Grupo',
    subtitle: 'Encuentro participativo listo para dirigir una reunión en hogar',
    items: [
      'Rompehielos inicial y lectura bíblica guiada',
      'Enseñanza central clara y amena',
      'Preguntas en ronda con pistas de apoyo para el líder, dinámica y oración de cierre',
    ],
  },
  {
    id: 'guion',
    label: 'Guion Creativo y Folleto',
    subtitle: 'Recursos listos para compartir la Palabra en formato digital o impreso',
    items: [
      'Guion estructurado para video breve con gancho inicial fiel al mensaje',
      'Esquema limpio para charla devocional o folleto evangelístico',
      'Acciones directas: copiar texto, imprimir o guardar en el Cuaderno Personal',
    ],
  },
];

export interface WisdomLayerSample {
  layerNumber: string;
  title: string;
  content: string;
}

export const WISDOM_LAYERS_DEMO: WisdomLayerSample[] = [
  {
    layerNumber: 'Capa 01',
    title: 'Panorama y Propósito',
    content:
      'En Filipenses 4:6-7, el apóstol Pablo escribe desde una prisión romana a una iglesia generosa que enfrenta tensiones internas y persecución externa. El propósito no es ofrecer un consejo psicológico superficial, sino enseñar cómo el señorío de Cristo gobierna la mente ansiosa.',
  },
  {
    layerNumber: 'Capa 02',
    title: 'Contexto Histórico y Arqueología',
    content:
      'Filipos era una colonia romana orgullosa de su estatus militar; sus calles estaban custodiadas por guarniciones imperiales. Cuando Pablo menciona que la paz de Dios «guardará» los corazones, los creyentes filipenses imaginaban inmediatamente a un centinela romano vigilando la puerta de la ciudad.',
  },
  {
    layerNumber: 'Capa 03',
    title: 'Raíces Griegas y Recursos Literarios',
    content:
      '«Por nada estéis afanosos» usa el verbo «merimnáō» (μεριμνάω), que proviene de dividir o desgarrar la mente en direcciones opuestas. Como contraparte, «guardará» traduce «phrouréō» (φρουρέω): proteger bajo custodia militar permanente.',
  },
  {
    layerNumber: 'Capa 04',
    title: 'Trasfondo del Pensamiento Hebreo',
    content:
      'Detrás de «paz» está la herencia del «shalom» (שָׁלוֹם): no es mera ausencia de conflicto, sino plenitud, descanso y orden interior bajo la cobertura del pacto de Dios, tal como promete Isaías 26:3 al que persevera en confiar.',
  },
  {
    layerNumber: 'Capa 05',
    title: 'Conexiones Bíblicas y Línea Profética',
    content:
      'Este pasaje retoma la enseñanza de Jesús en el Sermón del Monte («No os afanéis por vuestra vida», Mateo 6:25-34) y anticipa el llamado apostólico de 1 Pedro 5:7: echar toda ansiedad sobre Aquel que tiene cuidado de nosotros.',
  },
  {
    layerNumber: 'Capa 06',
    title: 'Explicación Amena con Metáfora Cotidiana',
    content:
      'La preocupación es como dejar diez ventanas del pensamiento abiertas consumiendo energía sin resolver el problema. La oración con gratitud entrega cada carga al Padre, y la paz de Dios cierra la puerta como un guardián fiel en la entrada del hogar.',
  },
  {
    layerNumber: 'Capa 07',
    title: 'Aplicación Práctica Diaria',
    content:
      'Antes de iniciar la jornada o enfrentar una conversación difícil, nombre específicamente aquello que inquieta su corazón, preséntelo en oración concreta y agradezca tres evidencias pasadas de la fidelidad de Dios.',
  },
];

export interface ComparatorVersion {
  code: string;
  name: string;
  text: string;
  emphasisNote: string;
}

export const COMPARATOR_VERSIONS_DEMO: ComparatorVersion[] = [
  {
    code: 'RVR1960',
    name: 'Reina-Valera 1960',
    text: 'No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios, agradable y perfecta.',
    emphasisNote: 'Conserva «siglo» (aión) y la cadencia clásica memorizada en la predicación hispana.',
  },
  {
    code: 'NTV',
    name: 'Nueva Traducción Viviente / Diario Vivir',
    text: 'No imiten las conductas ni las costumbres de este mundo, más bien dejen que Dios los transforme en personas nuevas al cambiarles la manera de pensar. Entonces aprenderán a conocer la voluntad de Dios para ustedes, la cual es buena, agradable y perfecta.',
    emphasisNote: 'Aclara que la transformación proviene de la obra activa de Dios («dejen que Dios los transforme»).',
  },
  {
    code: 'LBLA',
    name: 'La Biblia de las Américas',
    text: 'Y no os adaptéis a este mundo, sino transformaos mediante la renovación de vuestra mente, para que verifiquéis cuál es la voluntad de Dios: lo que es bueno, aceptable y perfecto.',
    emphasisNote: 'Precisión literal de «sysjematízō» («no os adaptéis» a un molde externo) y «dokimázō» («verifiquéis»).',
  },
  {
    code: 'TLA',
    name: 'Traducción en Lenguaje Actual',
    text: 'No vivan ya según los criterios del tiempo presente; al contrario, cambien su manera de pensar para que así cambie su manera de vivir y lleguen a conocer la voluntad de Dios, es decir, lo que es bueno, lo que le es grato, lo que es perfecto.',
    emphasisNote: 'Vocabulario directo ideal para nuevos creyentes, jóvenes y clases de Escuela Bíblica.',
  },
];

export const KIT_MINISTERIAL_ITEMS = [
  {
    index: '01',
    title: 'Ofrenda (52 Domingos)',
    desc: 'Reflexiones breves y versículos preparados para el momento de la ofrenda durante todo el año.',
  },
  {
    index: '02',
    title: 'Versículos por Situación',
    desc: 'Guía rápida para consejería, consuelo en el duelo, crisis familiar, gratitud y decisiones clave.',
  },
  {
    index: '03',
    title: 'Encuentros de Jóvenes',
    desc: 'Temas actuales abordados desde la sana doctrina junto con dinámicas juveniles participativas.',
  },
  {
    index: '04',
    title: 'Plan Anual (52 Domingos)',
    desc: 'Calendario anual de predicación estructurado para dar alimento balanceado a toda la congregación.',
  },
  {
    index: '05',
    title: 'Checklist de Púlpito Interactivo',
    desc: 'Revisión espiritual, bíblica y técnica imprimible con indicador de porcentaje de avance antes de ministrar.',
  },
  {
    index: '06',
    title: 'Materiales Visuales',
    desc: 'Esquemas bíblicos claros y resúmenes gráficos listos para proyectar o compartir con la iglesia.',
  },
  {
    index: '07',
    title: 'Guía de Estructura de Sermones',
    desc: 'Principios prácticos para construir introducciones, proposiciones, transiciones y llamados claros.',
  },
  {
    index: '08',
    title: 'Guía «Ministrar con Autoridad»',
    desc: 'Consejos pastorales de carácter, oración, humildad y manejo del tiempo al exponer la Palabra.',
  },
];

export interface TestimonialItem {
  name: string;
  role: string;
  organization: string;
  profileLabel: string;
  before: string;
  outcome: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    name: 'Pastor Rubén Mendoza',
    role: 'Pastor titular',
    organization: 'Iglesia Bíblica Gracia y Verdad',
    profileLabel: 'Ministerio pastoral',
    before:
      'Antes dedicaba casi diez horas semanales saltando entre concordancias, diccionarios físicos y archivos dispersos para preparar el sermón dominical.',
    outcome:
      'Con Ayudante del Predicador comparo cuatro traducciones, reviso el trasfondo hebreo o griego y paso directo a la Hoja de Púlpito en menos de la mitad del tiempo, con total fidelidad al texto.',
  },
  {
    name: 'Prof. Elena Morales',
    role: 'Maestra y coordinadora de EBD',
    organization: 'Congregación Monte Sión',
    profileLabel: 'Escuela Bíblica Dominical',
    before:
      'Adaptar un mismo pasaje para jóvenes, adultos y nuevos creyentes requería reescribir material desde cero cada sábado por la noche.',
    outcome:
      'Las 7 Capas de Sabiduría y el módulo de Maestro de Escuela Bíblica me permiten preparar clases ordenadas por edades, con láminas del entorno bíblico y preguntas listas para dialogar.',
  },
  {
    name: 'Marcos Villalobos',
    role: 'Líder de jóvenes y células',
    organization: 'Red Juvenil Camino Vivo',
    profileLabel: 'Células y ministerio juvenil',
    before:
      'A menudo los jóvenes hacían preguntas difíciles sobre cultura bíblica o pasajes complejos y me costaba explicarlos sin perder el hilo de la reunión.',
    outcome:
      'La Guía para Célula con rompehielos, pistas para el líder y el apartado de Preguntas Clave y Difíciles transformó nuestras reuniones semanales en espacios participativos y centrados en la Biblia.',
  },
  {
    name: 'Sofía Herrera',
    role: 'Estudiante bíblica y discipuladora',
    organization: 'Grupo de Estudio Beréa',
    profileLabel: 'Creyente autodidacta',
    before:
      'Al leer por mi cuenta me detenía en palabras antiguas o costumbres judías que no comprendía, y mis anotaciones terminaban perdidas en cuadernos sueltos.',
    outcome:
      'Ahora filtro exactamente los versículos que estoy meditando, leo la explicación en lenguaje claro, escucho el matiz del texto original y guardo cada promesa ordenada en mi Cuaderno Personal.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    question: '¿Qué base doctrinal y qué traducciones utiliza la aplicación?',
    answer:
      'Todo el contenido se apoya exclusivamente en las Escrituras canónicas —RVR1960, NVI, NTV, LBLA, TLA y los textos originales Hebreo Masorético y Griego Koiné— junto con Biblias de estudio clásicas reconocidas como Diario Vivir, Scofield, Amplificada y Ryrie. No incorpora sesgos ni fuentes ajenas a la sana doctrina.',
  },
  {
    question: '¿Puedo estudiar versículos puntuales sin cargar capítulos completos?',
    answer:
      'Sí. Tanto en el buscador rápido como en el módulo Pasajes y en el Comparador puede indicar un versículo puntual (por ejemplo «16»), un rango («1-6») o versículos específicos («1,3,5»). Toda la lectura, el análisis léxico y la explicación se enfocan estrictamente en ese tramo, con un clic para volver al capítulo completo cuando lo desee.',
  },
  {
    question: '¿Cómo solicito ingreso a la aplicación?',
    answer:
      'Ayudante del Predicador funciona por autorización previa para cuidar el entorno de estudio y mantener su Cuaderno Personal seguro. Solo debe completar el formulario «Solicitar acceso autorizado» con su correo de Google y, una vez habilitado, podrá ingresar directamente desde cualquier dispositivo.',
  },
  {
    question: '¿Funciona en celular, tablet y computadora? ¿Puedo imprimir mis sermones?',
    answer:
      'Sí, el diseño es totalmente adaptable a computadora de escritorio, tablet en el atril y teléfono móvil. Además cuenta con Modo Claro en celeste pastel y Modo Lectura Nocturna en marrón cálido para cuidar la vista, y ofrece impresión profesional multipágina tanto para las 7 Capas de Sabiduría como para la Hoja de Púlpito, el Checklist Ministerial y el Cuaderno Personal.',
  },
  {
    question: '¿Puedo agregar versiones bíblicas adicionales o guardar mis propias notas?',
    answer:
      'En el módulo Pasajes dispone de un gestor para incorporar versiones y Biblias de estudio adicionales (como LBLA, BTX 3ª Ed., RV2004, Scofield, Ryrie Ampliada y Amplificada). Además, puede guardar notas personales categorizadas (Exégesis, Promesa, Historia, Aplicación u Homilética) dentro de su Cuaderno Personal privado.',
  },
  {
    question: '¿Tiene costo de suscripción obligatorio?',
    answer:
      'No tiene cuotas mensuales ni abonos recurrentes. Por lanzamiento especial, obtiene Sin Límite de tiempo, un solo pago, acceso por siempre a todos los módulos del programa por $20.000 pesos argentinos, respaldado por nuestra Garantía de 7 días: si siente que no es para usted, le devolvemos el 100% de su dinero sin preguntas ni complicaciones. Además, quienes deseen apoyar voluntariamente el crecimiento del proyecto cuentan con la opción fraterna «Invitá un cafecito» dentro de la aplicación.',
  },
];
