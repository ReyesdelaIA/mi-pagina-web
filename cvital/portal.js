/* ==================================================================
   Programa Copilot · CVital · lógica compartida entre el hub, las
   sesiones y la página de resultados
   ------------------------------------------------------------------
   El contenido base de cada concepto vive en /bloques/<id>/meta.json y
   se comparte con otros clientes: NO se edita desde acá. Lo que cambia
   solo para CVital (ejemplos de construcción, ejercicios, capturas sin
   nombres de otros clientes) va en AJUSTES, más abajo.
   ================================================================== */

const TALLERES = [
  {
    n: 1,
    label: "Sesión 1 · Fundamentos",
    title: "Introducción a la IA y buen uso",
    dur: "Online · A tu ritmo · Hands-On",
    resumen: "El piso común antes de entrar a Copilot: por qué esto es serio, cómo se le habla a una IA y qué hay que cuidar.",
    conceptos: ["ia-panorama", "ia-tres-verdades", "prompt-tres-reglas", "ia-mundo-real"],
    desafio: {
      titulo: "Tu primer prompt de verdad",
      intro: "Toma una tarea real de esta semana —un correo difícil a un proveedor, un resumen de avance de obra, una minuta— y vuelve a hacerla con IA aplicando las 3 reglas de oro.",
      pasos: [
        "Escribe primero el prompt corto que habrías escrito antes del taller. Guarda esa respuesta.",
        "Ahora escribe el prompt completo: rol, contexto, tarea y formato.",
        "Compara los dos resultados lado a lado y anota qué cambió.",
        "Itera al menos dos veces sobre el segundo, hasta que quede mejor que lo que hacías a mano.",
        "Verifica todo dato importante que haya aparecido: cifras, nombres, fechas."
      ],
      prompt: "Trabajo en CVital, una empresa constructora en Chile, y mi cargo es [CARGO]. Contexto: [SITUACIÓN COMPLETA, PARA QUIÉN ES Y POR QUÉ]. Tarea: [QUÉ NECESITAS EXACTAMENTE]. Formato: [LARGO, TONO Y ESTRUCTURA]. Si algo no te queda claro, pregúntamelo antes de escribir.",
      cierre: "Si el segundo resultado no le ganó al primero, casi seguro faltó contexto, no herramienta."
    },
    quiz: [
      { q: "Una persona de tu equipo copia y pega lo que le entrega la IA, sin leerlo. ¿Qué verdad del uso responsable se está saltando?", opts: ["Que la IA ahorra tiempo en tareas repetitivas", "Que la IA es un gran complemento y un pésimo reemplazo", "Que cualquiera puede usarla, sin ser programador", "Que conviene pagar siempre la versión premium"], correct: 1, explain: "Quien la ocupa como reemplazo, con lógica de copiar y pegar, no aprende ni evoluciona. La prueba: si no puedes explicar con tus palabras lo que entregaste, la ocupaste como reemplazo." },
      { q: "Escribes «trabajo en CVital, ayúdame a vender más» y la respuesta sale genérica. ¿Qué es lo primero que cambiarías?", opts: ["Pedírselo en inglés, porque responde mejor", "Repetir el mismo prompt hasta que mejore", "Pasarte a otra herramienta de IA", "Agregar contexto: qué proyecto, para quién, contra quién compites y qué has probado"], correct: 3, explain: "Regla 1: el contexto lo es todo. Con el proyecto, el público, un competidor y hasta un link de referencia, la misma pregunta entrega algo que sí puedes usar." },
      { q: "Le pides un informe para el directorio y le pasas solo un Excel, sin más instrucciones. ¿Qué va a pasar con los colores, el logo y el largo?", opts: ["Los va a decidir la herramienta por ti", "Va a ocupar automáticamente los de tu empresa", "Se va a negar hasta que se los indiques", "Va a entregar solo texto plano"], correct: 0, explain: "Todo lo que no defines, lo define ella. Regla 2: dale estructura. Tú mandas en el largo, el tono, el énfasis y el formato." },
      { q: "La primera respuesta que te dio la IA quedó «más o menos». ¿Qué corresponde hacer?", opts: ["Usarla igual: la primera suele ser la mejor", "Borrar el chat y partir de cero", "Seguir la conversación: pedir cambios, contradecir y pedir otra versión", "Terminarla a mano sin decirle nada"], correct: 2, explain: "Regla 3: insistir, iterar, pimponear. Si te quedaste con la primera respuesta, seguramente la estás ocupando mal. Itera dos o tres veces siempre." },
      { q: "Necesitas analizar un contrato con montos y datos de un subcontratista. ¿Cuál es la opción más segura?", opts: ["Una cuenta gratuita, pero borrando el chat al terminar", "La cuenta corporativa de la empresa, y anonimizando lo que no haga falta", "Tu cuenta personal, porque solo tú la ves", "Cualquiera: todas tratan los datos igual"], correct: 1, explain: "Las cuentas corporativas tienen políticas claras de no entrenar sus modelos con tu información; las gratuitas son más variables. Y si un nombre o un monto no aporta al análisis, reemplázalo por un marcador." }
    ]
  },
  {
    n: 2,
    label: "Sesión 2 · Copilot Basic",
    title: "Copilot Basic en tu día a día",
    dur: "Online · A tu ritmo · Hands-On",
    resumen: "Lo que ya tienes incluido con tu correo: activación, tour, razonamientos, Teams, SharePoint, memoria y dictado.",
    conceptos: ["copilot-intro-activacion", "copilot-tour", "razonamientos-copilot", "copilot-teams", "copilot-sharepoint", "memoria-copilot", "copilot-voz"],
    desafio: {
      titulo: "Copilot como tu asistente personal",
      intro: "Deja Copilot configurado a tu medida y úsalo una vez de punta a punta con algo real de tu pega.",
      pasos: [
        "Haz que memorice tu cargo, tu área y el proyecto en que estás. Confirma que aparezca el aviso de memoria guardada.",
        "Abre un chat nuevo y dicta —no escribas— el prompt de abajo, completándolo con tu caso.",
        "Antes de enviarlo, cambia el razonamiento de Automático a profundo.",
        "Pídele al menos dos mejoras sobre la respuesta: más corta, otro enfoque, otro tono.",
        "Cierra pidiéndole un resumen en 50 palabras que puedas mandar por correo."
      ],
      prompt: "Trabajo en CVital, en el rubro de la construcción en Chile, y soy [CARGO]. Quiero que me ayudes a armar un plan para [OBJETIVO] durante 2027. Mira qué están haciendo en Alemania, Australia y Nueva Zelanda, porque son buenos referentes, y considera también los temas medioambientales. Dame tres ideas concretas, con el primer paso de cada una.",
      cierre: "Si dictaste, tu prompt salió bastante más largo que el que habrías escrito. Esa diferencia de contexto es la que se nota en la respuesta."
    },
    quiz: [
      { q: "¿Qué es Copilot, exactamente?", opts: ["Un modelo de lenguaje propio de Microsoft, rival de ChatGPT", "Un buscador de internet con respuestas más largas", "Un entorno de IA que ocupa motores de otros, como GPT, y se conecta con tu mundo Microsoft", "Una versión de ChatGPT que solo funciona en Excel"], correct: 2, explain: "Copilot no es un modelo: usa los motores de GPT y, en premium, también los de Claude. Su gracia es que se mete en tu ecosistema: Teams, Outlook, OneDrive y SharePoint." },
      { q: "Venías conversando de fútbol y ahora vas a pedirle un informe para CVital. ¿Qué haces primero?", opts: ["Apretar Nuevo chat", "Escribir «olvida lo anterior» y seguir", "Eliminar todos los chats antiguos", "Nada: la herramienta se da cuenta sola"], correct: 0, explain: "En tu cabeza cambiaste de tema, pero la herramienta no se enteró y va a tratar de relacionar las dos cosas. Un tema, un chat. Y eliminar los antiguos no tiene mayor utilidad." },
      { q: "Vas a pedirle que revise un contrato con un subcontratista. ¿Qué razonamiento conviene elegir?", opts: ["Automático, porque siempre acierta", "Respuesta rápida, para no perder tiempo", "Da lo mismo: solo cambia el largo de la respuesta", "Razonamiento profundo, elegido a mano"], correct: 3, explain: "Si equivocarse tiene consecuencias, que piense más. El automático decide por ti, y puede irse por la respuesta rápida justo cuando necesitabas lo contrario." },
      { q: "Le dijiste «memoriza lo siguiente» y te contestó «perfecto, lo recordaré». ¿Cómo sabes que de verdad quedó guardado?", opts: ["Porque lo dijo: con eso basta", "Porque aparece el aviso de memoria guardada o actualizada", "Porque el chat queda anclado arriba", "Porque te llega un correo de confirmación"], correct: 1, explain: "A veces dice que sí y no lo guardó. Si no aparece el aviso, no te confíes: insiste. Y para auditar, pregúntale «¿qué sabes de mí?»." },
      { q: "¿Por qué dictar suele dar mejores resultados que escribir?", opts: ["Porque la IA entiende mejor el audio que el texto", "Porque el dictado activa el razonamiento profundo", "Porque en el mismo tiempo entregas mucho más contexto", "Porque así no quedan faltas de ortografía"], correct: 2, explain: "En los 25 segundos que tardas en escribir una línea, dictando entregas un párrafo entero de contexto. Y un buen prompt, por esencia, es largo." }
    ]
  },
  {
    n: 3,
    label: "Sesión 3 · Copilot Premium",
    title: "Copilot Premium dentro de Office",
    dur: "Online · A tu ritmo · Hands-On",
    resumen: "Qué se suma con Premium: elegir modelo, trabajar con Claude y tener a Copilot metido en Word, Excel y PowerPoint.",
    conceptos: ["copilot-premium", "razonamientos-premium", "claude-en-copilot", "copilot-word", "copilot-excel", "copilot-powerpoint"],
    desafio: {
      titulo: "De la planilla a la presentación",
      intro: "Haz el recorrido completo con datos reales de tu área: de un Excel de obra a una presentación lista para mostrar.",
      pasos: [
        "Abre un Excel real —presupuesto, avance, compras— y revisa que esté ordenado: sin celdas combinadas ni encabezados dobles.",
        "Activa Copilot, elige Claude si tienes Premium, y pega el prompt de abajo.",
        "Verifica dos o tres cifras a mano contra la planilla.",
        "Pídele a Copilot en PowerPoint una presentación de 5 láminas con esas conclusiones.",
        "Ajusta al menos dos láminas con instrucciones en lenguaje natural."
      ],
      prompt: "Analiza esta planilla de [OBRA O ÁREA]. Compara lo presupuestado con lo real y dime las 3 desviaciones más relevantes para la gerencia, con su explicación probable. Genera el gráfico que mejor respalde cada una y señala qué datos te faltan para estar seguro.",
      cierre: "¿Tienes Copilot Basic? Haz el mismo ejercicio desde el chat: adjunta el Excel y pide las conclusiones. Pierdes la integración dentro de Office, no el análisis."
    },
    quiz: [
      { q: "¿Qué gana una persona al pasar de Copilot Basic a Premium?", opts: ["Un correo corporativo con más espacio", "Poder conversar en español", "Elegir entre GPT y Claude, y tener Copilot dentro de las aplicaciones de Office", "Que las respuestas ya no haya que verificarlas"], correct: 2, explain: "Premium suma la elección de modelo, la integración en Office y una búsqueda más confiable en tus archivos. Lo que no cambia nunca: los datos importantes se verifican." },
      { q: "Tienes Premium y vas a analizar una planilla de costos de obra. Según lo que vimos, ¿qué modelo conviene?", opts: ["Claude", "GPT", "El automático, sin mirar", "Ninguno: Copilot no lee Excel"], correct: 0, explain: "La recomendación del taller: Claude para planillas y razonamiento general, GPT para presentaciones e imágenes. Es un punto de partida; si dudas, prueba con los dos y compara." },
      { q: "Copilot se enreda con tu Excel de avance de obra. ¿Qué revisas primero?", opts: ["Que el archivo tenga menos de cien filas", "Que los títulos estén en mayúsculas", "Que tu computador tenga suficiente memoria", "Que la planilla esté ordenada: sin celdas combinadas ni encabezados dobles"], correct: 3, explain: "La estructura manda. Una tabla limpia, con un solo encabezado por columna, se entiende a la primera. Antes de culpar al prompt, ordena la planilla." },
      { q: "¿Cuál es la forma más rápida de tener una buena presentación en PowerPoint con Copilot?", opts: ["Pedirle «hazme una presentación bonita»", "Entregarle un documento ya trabajado y pedirle que la arme a partir de ese archivo", "Pedirle las láminas de a una, en chats separados", "Copiar láminas de internet y pedirle que las resuma"], correct: 1, explain: "Con un documento de base, el contenido ya es tuyo y Copilot solo lo transforma. Partiendo de cero, lo rellena con generalidades." },
      { q: "Le pides desde el chat que modifique un Word que está en tu OneDrive. ¿Qué te conviene hacer después?", opts: ["Descargar el resultado, para asegurarte de tener la versión corregida", "Nada: el archivo original siempre queda actualizado", "Eliminar el original de inmediato", "Pedirle que lo modifique una segunda vez"], correct: 0, explain: "Si editas dentro de Word, se guarda ahí mismo. Pero si lo pides desde el chat, no está garantizado que el archivo de OneDrive se sobrescriba. A la segura: descarga." }
    ]
  },
  {
    n: 4,
    label: "Sesión 4 · Agentes",
    title: "Agentes y creación con Copilot",
    dur: "Online · A tu ritmo · Hands-On",
    resumen: "El salto de conversar a delegar: agentes propios, dashboards en HTML, artefactos y cuadernos por proyecto.",
    conceptos: ["agentes-basicos", "intro-agentes-copilot", "html-con-copilot", "artefactos-copilot", "cuadernos-copilot"],
    desafio: {
      titulo: "Tu primer agente para CVital",
      intro: "Piensa en una revisión que haces todas las semanas —contratos de proveedores, estados de pago, planillas de gestión— y construye un agente que la haga contigo.",
      pasos: [
        "Ponle un nombre y un propósito en una sola frase.",
        "Entra a «Nuevo agente» y dicta el prompt de abajo con tu caso.",
        "Cárgale el documento que va a usar siempre como referencia: la política, el contrato tipo o la planilla base.",
        "Pruébalo con un caso real y ajusta las instrucciones según lo que salió mal.",
        "Muéstraselo a alguien del equipo: si le sirve tal cual, quedó bien."
      ],
      prompt: "Quiero un agente que revise contratos de proveedores de CVital. Cada vez que le suba un contrato, tiene que compararlo con nuestras políticas, que están en el documento de referencia. Entrega siempre lo mismo: una tabla con cláusula, qué dice, qué exige nuestra política y nivel de riesgo; después, los tres puntos que hay que negociar. Si algo no aparece en el contrato, dilo en vez de suponerlo. No des por aprobado ningún contrato: esa decisión es de una persona.",
      cierre: "Antes de construirlo, revisa si el Investigador o el Analista ya resuelven tu caso."
    },
    quiz: [
      { q: "¿Cuál es la mejor señal de que una tarea merece un agente y no un chat?", opts: ["Que sea una tarea muy difícil", "Que lleves semanas escribiendo el mismo prompt largo", "Que tenga que ver con números", "Que la vayas a hacer una sola vez"], correct: 1, explain: "Si repites el mismo prompt, eso ya no es una conversación: es un procedimiento. Y los procedimientos se configuran una vez." },
      { q: "Quieres un agente que detecte variaciones en las planillas de gestión de cada mes. ¿Qué le dejas cargado como conocimiento fijo?", opts: ["La planilla de referencia, contra la que va a comparar las nuevas", "Todas las planillas que existan en la empresa", "Nada: se las explicas cada vez", "Un pantallazo del último informe"], correct: 0, explain: "La base queda fija y tú solo subes la planilla nueva. El agente compara y te entrega variaciones, hallazgos y desviaciones, siempre con el mismo formato." },
      { q: "Necesitas juntar todas las veces que un proyecto se atrasó, buscando en correos, reuniones y documentos. ¿Qué agente usas?", opts: ["El Analista, porque hay fechas de por medio", "Uno propio: los de fábrica no leen correos", "El Investigador, porque busca y sintetiza en muchas fuentes a la vez", "Ninguno: eso solo se hace a mano"], correct: 2, explain: "El Investigador recorre tu ecosistema y entrega un informe con citas. El Analista es para cuando ya tienes los archivos con datos y quieres cruzarlos. Ambos vienen con Premium." },
      { q: "Hiciste un dashboard de avance de obra en HTML y quieres mandarlo por correo, sin adjuntos extra. ¿Qué nivel de la escalera necesitas?", opts: ["Nivel 1: HTML con el Excel aparte", "Nivel 5: conectado a datos en vivo", "Ninguno: un HTML no se puede mandar", "Nivel 3: con los datos incrustados en el archivo"], correct: 3, explain: "En el nivel 3 todo viaja en un solo archivo que se abre en cualquier navegador. El 1 obliga a mandar el Excel, y el 5 es innecesario si los datos no cambian solos." },
      { q: "Quieres hacer preguntas sobre las bases, los planos en PDF y las minutas de una sola obra, sin que se mezcle con nada más. ¿Qué ocupas?", opts: ["Un chat largo, adjuntando todo de nuevo cada vez", "Un cuaderno con las fuentes de esa obra", "El modo temporal", "Un artefacto por cada documento"], correct: 1, explain: "Un cuaderno por proyecto: cargas las fuentes una vez y Copilot responde aterrizado en ellas, con citas." }
    ]
  }
];

/* ---------------- Ajustes de CVital sobre los bloques compartidos ----------------
   · Bloque existente: lo que se define acá pisa al original (solo en este portal).
     `imgs` cambia una captura por otra; `extra` agrega pasos al final.
   · `nuevo: true`: el bloque existe solo acá y no se pide a /bloques. */
const IMG = '/cvital/img/';
const AJUSTES = {

  /* ---------- Sesión 1 ---------- */
  "prompt-tres-reglas": {
    extra: [
      { titulo: "Llevado a CVital", texto: "Prompt pobre: «trabajo en CVital, ayúdame a vender más». La herramienta no sabe qué vendes, a quién ni contra quién, así que te va a contestar lo mismo que a cualquier empresa del mundo." },
      { texto: "Prompt que sirve: «trabajo en CVital, constructora en Chile. Queremos mejorar las ventas de [PROYECTO], dirigido a [PÚBLICO]. Nuestro competidor directo es [COMPETIDOR], te dejo su link. Dame tres acciones para el próximo trimestre, en una tabla, con costo estimado y responsable»." },
      { texto: "Y ojo con lo que no dices. Si le pasas un Excel y le pides «un informe para el directorio», los colores, el logo, el largo y el énfasis los va a decidir ella. Lo que no defines tú, lo define la herramienta." }
    ],
    desafio: {
      enunciado: "Haz la prueba del antes y el después. Primero escribe «trabajo en CVital, ayúdame a vender más». Después, en un chat nuevo, pide lo mismo con contexto, un competidor y un formato de salida. Compara las dos respuestas.",
      prompt: "Trabajo en CVital, una empresa constructora en Chile, como [CARGO]. Queremos mejorar [OBJETIVO] en [PROYECTO], que está dirigido a [PÚBLICO]. Nuestro competidor más directo es [COMPETIDOR] y este es su sitio: [LINK]. Dame 3 acciones concretas para los próximos 90 días, en una tabla con acción, costo estimado y responsable. Si te falta información, pregúntame antes de responder."
    }
  },
  "ia-mundo-real": {
    nombre: "Confidencialidad y regulaciones",
    habilidad: "Confidencialidad",
    desafio: {
      enunciado: "Toma un documento real —un contrato, una cotización, un estado de pago— y prepáralo antes de subirlo: reemplaza nombres, RUT y montos que no hagan falta por marcadores como [PROVEEDOR] o [MONTO]. Después pídele el análisis sobre esa versión.",
      prompt: "Te adjunto un documento anonimizado: los datos sensibles están reemplazados por marcadores entre corchetes. Resúmelo en 100 palabras y dime cuáles son los 3 puntos que debería revisar con más cuidado antes de firmarlo."
    }
  },

  /* ---------- Sesión 2 ---------- */
  "copilot-intro-activacion": {
    extra: [
      { titulo: "¿Cuál plan tienes tú?", texto: "Mira abajo a la izquierda: al lado de tu nombre aparece si estás en el plan básico o en Premium. El básico viene incluido con el correo de la empresa. Es más limitado, pero es muchísimo mejor que nada." },
      { texto: "Según tu plan, algunos botones de estas capturas pueden no aparecerte, incluido el selector Work. No es que lo estés haciendo mal: es la licencia. En ese caso, adjunta el documento con el signo más y sigue igual." },
      { texto: "Y un consejo chico que ahorra tiempo: marca la página con la estrella del navegador. Después nadie se acuerda si era copilot.microsoft o microsoft.copilot." }
    ],
    desafio: {
      enunciado: "Entra a copilot.microsoft.com con tu correo de la empresa, revisa abajo a la izquierda qué plan tienes, deja la página en favoritos e instala la app en tu celular con la misma cuenta.",
      prompt: "Preséntate en 3 líneas: qué puedes hacer por mí desde este plan de Copilot, qué cosas no puedes hacer y qué necesitas que te adjunte para trabajar con mis documentos."
    }
  },
  "copilot-tour": {
    imgs: { "01-nuevo-chat.webp": IMG + "nuevo-chat.webp" },
    extra: [
      { titulo: "Lo que preguntaron en el taller", texto: "¿Cuántos archivos aguanta? En el plan básico, tres por vez; en Premium, hasta diez. Si tienes que subir diez liquidaciones o diez informes en Basic, avísale antes: «te voy a subir 10 archivos de a tres; no hagas nada hasta que estén todos»." },
      { texto: "¿Qué formatos? Word, Excel, PowerPoint, PDF, CSV e imágenes. Los pantallazos funcionan muy bien. Lo que no va a leer: archivos muy pesados o muy específicos, como un AutoCAD." },
      { texto: "¿Y si vuelvo a un chat antiguo? Se acuerda de toda la conversación, pero los documentos adjuntos se borran después de un tiempo —cerca de un mes—. Si te dice que no tiene acceso a la planilla, súbela de nuevo." },
      { texto: "¿El chat ya va muy largo y se pone torpe? Después de unas 40 idas y vueltas, pídele: «hazme un resumen denso de este chat, con las decisiones que tomamos, para continuar en otro». Lo copias, abres un chat nuevo y lo pegas. Borrón y cuenta nueva, sin perder nada." }
    ],
    desafio: {
      enunciado: "Abre un chat nuevo, aprieta el signo más y adjunta un documento normal de tu trabajo (evita por ahora la planilla de 10.000 filas). Pídele un resumen con un límite exacto de palabras y léelo contra el original.",
      prompt: "Dame un resumen de este documento en 32 palabras. Después, en una lista aparte, dime las 3 cosas más importantes que quedaron fuera."
    }
  },
  "razonamientos-copilot": {
    nuevo: true, id: "razonamientos-copilot",
    nombre: "Razonamientos en Copilot", habilidad: "Razonamientos", emoji: "⚡",
    descripcion: "Tú decides cuánto quieres que piense antes de contestar. Es un clic, casi nadie lo toca, y cambia la calidad de la respuesta.",
    portada: IMG + "razonamientos.png",
    pasos: [
      { texto: "Al principio, ChatGPT ocupaba el mismo esfuerzo para un problema de física que para una receta de huevos a la copa. Después apareció la opción de elegir: una respuesta rápida, o una más pensada. Hoy casi todas las herramientas funcionan así." },
      { texto: "En Copilot está arriba del chat, donde dice «Automático». Haz clic ahí y te aparecen las tres alternativas." },
      { titulo: "Las tres opciones", texto: "Respuesta rápida: contesta en segundos. Es para lo simple y de volumen: corregir un correo, traducir un párrafo, resumir algo corto." },
      { texto: "Razonamiento profundo: se toma su tiempo y piensa antes de responder. Es para lo que tiene varios pasos o consecuencias: revisar un contrato, comparar ofertas, analizar una desviación de presupuesto." },
      { texto: "Automático: la herramienta decide por ti cuánto pensar según lo que le pediste. Es lo que viene por defecto." },
      { titulo: "Por qué no confiarse del automático", texto: "Cuando los servidores están muy cargados, el automático puede tender a irse por la respuesta rápida. Si justo le pediste algo importante, te perjudica, y no te vas a enterar. Por eso, en lo importante, elige tú." },
      { texto: "La regla para decidir: si se equivoca y no pasa nada, usa el rápido. Si se equivoca y hay consecuencias, usa el profundo." }
    ],
    pro_tip: "Si la respuesta te pareció floja, antes de reescribir el prompt cambia a razonamiento profundo y vuelve a mandar exactamente lo mismo. Muchas veces el problema no era tu pregunta.",
    desafio: {
      enunciado: "Haz la misma pregunta dos veces, en dos chats nuevos: una en respuesta rápida y otra en razonamiento profundo. Compáralas y decide con cuál te habrías quedado.",
      prompt: "Una obra de edificación en Santiago va 3 semanas atrasada por la entrega de un proveedor. Dame las alternativas para recuperar plazo, con el riesgo y el costo relativo de cada una, y recomiéndame una explicando por qué descartas las otras."
    }
  },
  "copilot-teams": {
    portada: IMG + "teams.jpg",
    descripcion: "Que nadie tenga que tomar la minuta: Copilot escucha la reunión, la resume y te deja los compromisos por escrito.",
    pasos: [
      { texto: "Lo primero es activar la transcripción: sin ella, Copilot no tiene de dónde sacar nada. Está en el botón «Más» → Grabar y transcribir. Avísale a la gente antes de partir.", img: "paso1.jpg", angosta: true },
      { texto: "Con la transcripción andando, puedes preguntarle mientras la reunión ocurre. Si llegaste tarde: «¿qué me perdí?»." },
      { titulo: "Después de la reunión", texto: "Pídele el resumen con puntos clave, decisiones y tareas. Va a poner responsable y plazo solo si alguien los dijo en voz alta. Así que dilos: «Entonces, el lunes 4 queda el informe, lo ve Ana»." },
      { texto: "En una reunión de obra, pídele una tabla con compromiso, responsable, fecha y partida afectada. Con eso, la siguiente reunión parte revisando la anterior." },
      { titulo: "En los chats", texto: "También sirve para ponerte al día en una conversación larga: «resume lo que se habló sobre la partida de hormigón y dime qué quedó pendiente»." },
      { texto: "¿No te aparece el botón de Copilot en Teams? Depende de la licencia. Con el plan básico puedes hacer algo muy parecido: descarga la transcripción, adjúntala en el chat y pide la minuta desde ahí." }
    ],
    pro_tip: "Termina cada reunión con un minuto de cierre en voz alta: qué se decidió, quién hace qué y para cuándo. Esa es la parte que Copilot convierte en una minuta perfecta.",
    desafio: {
      enunciado: "En tu próxima reunión de Teams activa la transcripción y pide la minuta al terminar. Si no tienes una pronto, úsalo con la transcripción de una reunión anterior.",
      prompt: "Con la transcripción de esta reunión, hazme la minuta: 1) tres líneas de resumen, 2) decisiones tomadas, 3) una tabla con compromiso, responsable y fecha. Si un compromiso no tiene responsable o fecha, escribe «sin definir» en vez de suponerlo."
    }
  },
  "copilot-sharepoint": {
    portada: IMG + "sharepoint.jpg",
    nombre: "Copilot en SharePoint y OneDrive",
    descripcion: "Deja de buscar carpetas: pregúntale por el documento, pídele que lo resuma y que lo compare con otro.",
    pasos: [
      { texto: "Copilot está conectado con los archivos de la empresa. El ícono aparece junto a cada documento y también abajo a la derecha, como en la imagen." },
      { titulo: "Buscar conversando", texto: "En vez de recorrer carpetas, pregúntale: «busca la última versión del presupuesto de [OBRA]». Te contesta con el enlace para abrirlo." },
      { texto: "Resumir sin abrir: desde el ícono del archivo puedes pedir el resumen de un Word, un Excel, una presentación o un PDF." },
      { texto: "Cruzar documentos: «compara estas dos cotizaciones y dime en qué se diferencian»." },
      { titulo: "Dos cosas que hay que saber", texto: "Copilot ve lo mismo que ves tú. Respeta los permisos de SharePoint: no te va a mostrar una carpeta a la que no tienes acceso." },
      { texto: "En Premium la búsqueda funciona muy bien. En el plan básico a veces dice que no encontró el archivo: insístele, o adjúntalo directamente con el signo más." }
    ],
    pro_tip: "Antes de una reunión importante, pídele: «resume los últimos 3 documentos de [PROYECTO]». Llegas con el contexto fresco en un minuto.",
    desafio: {
      enunciado: "Pídele a Copilot un documento que sepas que existe, sin decirle el nombre exacto. Si no lo encuentra a la primera, dale una pista más: el mes, quién lo hizo o de qué obra es.",
      prompt: "Busca en mis archivos el documento más reciente sobre [OBRA O TEMA]. Dame el enlace, quién lo editó por última vez y un resumen de 5 líneas."
    }
  },
  "memoria-copilot": {
    nombre: "Memoria", habilidad: "Memoria",
    desafio: {
      enunciado: "Abre un chat nuevo y dile a Copilot que memorice quién eres y en qué trabajas. Confirma que aparezca el aviso de memoria guardada. Después, en otro chat, pídele «dime 10 cosas que sabes de mí».",
      prompt: "Memoriza lo siguiente: trabajo en CVital, una empresa constructora en Chile. Soy [CARGO] y estoy a cargo de [RESPONSABILIDADES]. Hoy mi proyecto más importante es [PROYECTO]. Prefiero respuestas cortas, directas y en español de Chile, con tablas cuando compares cosas."
    }
  },
  "copilot-voz": {
    nombre: "Dictado", habilidad: "Dictado",
    imgs: { "01-herramienta-dictado.webp": IMG + "dictado.webp" },
    desafio: {
      enunciado: "Haz la prueba con reloj. Dale 25 segundos a escribir un pedido y 25 segundos a dictarlo. Mira cuánto contexto alcanzaste a dar en cada uno y compara las respuestas. Revisa cómo escribió «CVital» antes de enviar: suele equivocarse.",
      prompt: "Imagina que trabajo en CVital, en el rubro de la construcción en Chile, y quiero que me ayudes a elaborar una estrategia contundente para posicionar la marca durante 2027. Mira tendencias en Alemania, Australia y Nueva Zelanda. Quiero que nos reconozcan por las construcciones más sólidas, considerando también los temas medioambientales que preocupan a las nuevas generaciones."
    }
  },

  /* ---------- Sesión 3 ---------- */
  "copilot-premium": {
    nuevo: true, id: "copilot-premium",
    nombre: "Copilot Premium: qué cambia", habilidad: "Premium", emoji: "💎",
    descripcion: "El mismo Copilot, con más motor: qué se desbloquea, cómo saber si lo tienes y para quién vale la pena.",
    portada: IMG + "premium.png",
    pasos: [
      { texto: "¿Cómo sabes si lo tienes activado? Entra a copilot.microsoft.com con tu correo de la empresa y mira abajo a la izquierda, junto a tu nombre: ahí dice qué plan tienes. Si dice Premium, no hay nada que instalar." },
      { texto: "Si te acaban de asignar la licencia y no ves cambios, cierra sesión y vuelve a entrar. En las aplicaciones de escritorio puede que tengas que actualizar Office para que aparezca el botón de Copilot." },
      { titulo: "Qué se desbloquea", texto: "Elegir el modelo: además de GPT, aparece Claude. Lo vemos en los dos bloques que siguen." },
      { texto: "Copilot dentro de tus herramientas: el botón en Word, Excel, PowerPoint, Outlook y Teams, trabajando sobre el archivo que tienes abierto." },
      { texto: "Una búsqueda más confiable en tus correos y documentos, y más archivos por vez: hasta diez, contra los tres del básico." },
      { texto: "Dos agentes de fábrica, el Investigador y el Analista, que vemos en la sesión 4. Y la conversación por voz también en el computador." },
      { titulo: "¿Para quién vale la pena?", texto: "Cuesta alrededor de 20 lucas al mes por persona. La cuenta es simple: si te ahorra una hora al mes, ya se pagó. Tiene más sentido partir por quienes viven en Excel, Word y reuniones que repartirlo parejo." },
      { texto: "¿Sigues en Basic? Haz esta sesión igual. Casi todos los ejercicios se pueden hacer desde el chat, adjuntando el archivo." }
    ],
    pro_tip: "Antes de pedir la licencia, anota durante una semana las tareas en que Copilot Basic se te quedó corto. Con esa lista, la conversación con tu jefatura dura dos minutos.",
    desafio: {
      enunciado: "Revisa qué plan tienes y arma tu lista: tres tareas de tu semana en que Copilot dentro de Word, Excel o PowerPoint te ahorraría tiempo de verdad.",
      prompt: "Soy [CARGO] en una empresa constructora. Estas son las tareas que más tiempo me toman en la semana: [LISTA]. Dime cuáles puedo acelerar con Copilot dentro de Word, Excel, PowerPoint, Outlook o Teams, cómo, y cuánto tiempo podría ahorrar siendo conservador. Ordénalas de mayor a menor impacto."
    }
  },
  "razonamientos-premium": {
    nuevo: true, id: "razonamientos-premium",
    nombre: "Razonamientos en Copilot Premium", habilidad: "Elegir modelo", emoji: "🎛️",
    descripcion: "En Premium ya no eliges solo cuánto piensa: también eliges quién piensa. Dos decisiones, menos de cinco segundos.",
    portada: IMG + "modelos.png",
    pasos: [
      { texto: "En la sesión 2 vimos la primera decisión: respuesta rápida o razonamiento profundo. En Premium, en ese mismo menú de arriba, se suma la segunda: qué modelo quieres que conteste." },
      { titulo: "Decisión 1: cuánto piensa", texto: "La regla no cambia. Si se equivoca y no pasa nada, rápido. Si hay plata, plazos o firmas de por medio, profundo." },
      { titulo: "Decisión 2: quién piensa", texto: "GPT: la recomendación para presentaciones en PowerPoint y para generar imágenes." },
      { texto: "Claude: la recomendación para planillas de Excel, documentos largos y razonamiento en general." },
      { texto: "Esto cambia mes a mes, porque los modelos se actualizan todo el tiempo. Tómalo como punto de partida y no como ley: si tienes dudas, pregunta lo mismo a los dos." },
      { titulo: "En la práctica", texto: "Corregir un correo a un proveedor: cualquiera, en rápido. Analizar el presupuesto de una obra: Claude, profundo. Armar la presentación para el directorio: GPT. Revisar un contrato: Claude, profundo." }
    ],
    pro_tip: "Para decisiones importantes, usa los dos modelos como si fueran dos asesores: donde coinciden, avanza con más confianza; donde se contradicen, ahí está justo lo que tienes que verificar tú.",
    desafio: {
      enunciado: "Toma una decisión real que tengas pendiente y consúltala con GPT y con Claude, ambos en profundo. Marca dónde se contradicen. ¿Tienes Basic? Compara rápido contra profundo.",
      prompt: "Tengo que decidir entre [OPCIÓN A] y [OPCIÓN B] para [OBRA O PROYECTO]. Mis criterios son costo, plazo y riesgo. Compáralas en una tabla, recomiéndame una y dime qué dato, si cambiara, te haría cambiar de opinión."
    }
  },
  "claude-en-copilot": {
    nuevo: true, id: "claude-en-copilot",
    nombre: "Claude dentro de Copilot", habilidad: "Claude", emoji: "✳️",
    descripcion: "No necesitas otra cuenta: con Premium, Claude ya está adentro de Copilot. Cuándo elegirlo y cómo sacarle provecho.",
    portada: "/bloques/copilot-tour/portada.webp",
    pasos: [
      { texto: "Claude es el modelo de Anthropic. Copilot no es un modelo sino un entorno que arrienda motores, y por eso puede ofrecerte GPT y Claude en el mismo lugar." },
      { titulo: "Cómo elegirlo", texto: "En el menú de arriba del chat, donde dice «Automático», selecciona Claude. Si no aparece, lo más probable es que estés en el plan básico: ahí solo está GPT, que tampoco está nada de mal." },
      { texto: "El sello verde de protección de datos es de Copilot, así que aplica igual cuando eliges Claude: tu información no se usa para entrenar los modelos." },
      { titulo: "Dónde rinde más", texto: "Planillas: explicar qué hace una fórmula, encontrar inconsistencias, comparar presupuesto contra gasto real." },
      { texto: "Documentos largos: bases de licitación, contratos, informes técnicos. Pídele que cite la sección exacta de donde sacó cada cosa, para que puedas ir a comprobarlo." },
      { texto: "Pensar contigo: explícale una decisión y pídele que la critique, no que te encuentre la razón." }
    ],
    pro_tip: "No le pidas «analiza este Excel». Pídele «compara la columna de gasto real contra el presupuesto y dime las tres desviaciones más grandes, con su explicación probable». La especificidad es todo.",
    desafio: {
      enunciado: "Adjunta un documento largo —bases de licitación, un contrato, un informe técnico—, elige Claude y pídele un análisis con citas. Después comprueba dos de esas citas en el original.",
      prompt: "Lee este documento completo. Entrégame una tabla con las obligaciones, los plazos y las multas que aparecen, indicando en qué sección o página está cada una. Al final, dime los 3 puntos más riesgosos para una empresa constructora y qué preguntas harías antes de firmar."
    }
  },
  "copilot-word": {
    portada: "cover_v2.jpg",
    descripcion: "Del documento en blanco al borrador en un minuto. Y del borrador de 20 páginas a la versión que alguien va a leer.",
    pasos: [
      { texto: "Abre Word y haz clic en el ícono de Copilot, arriba a la derecha. Se abre un panel al costado con el que conversas sobre el documento." },
      { titulo: "Partir desde cero", texto: "En un documento vacío, haz clic en este ícono y describe lo que necesitas: tipo de documento, para quién es, largo y tono.", img: "paso2_v2.jpg", angosta: true },
      { titulo: "Trabajar uno que ya existe", texto: "Pídele que lo resuma, que acorte una sección, que cambie el tono o que revise que los montos, las fechas y los nombres coincidan en todo el texto." },
      { texto: "Fíjate en el modo: con «Permitir la edición», Copilot cambia el documento directamente. Con «Solo chat», te propone el texto y tú decides qué copias.", img: "paso1_v2.jpg", angosta: true },
      { texto: "Para un contrato o una carta importante, parte en «Solo chat». Así revisas cada cambio antes de que entre al documento." },
      { titulo: "Dónde se nota en CVital", texto: "Informes de avance, cartas a mandantes y proveedores, procedimientos, actas y adaptar al 2027 un contrato del año pasado." }
    ],
    pro_tip: "Adjunta un documento anterior que haya quedado bueno y dile: «escribe este nuevo informe con la misma estructura y tono». Es más efectivo que describirle tu estilo.",
    desafio: {
      enunciado: "Toma tus notas sueltas de una visita o reunión y conviértelas en un informe en Word.",
      prompt: "Con las notas que te dejo abajo, escribe un informe de avance de obra de una página para la gerencia. Estructura: resumen en 3 líneas, avances de la semana, problemas y su impacto en plazo, próximos pasos con responsable. Tono directo, sin adornos. No inventes cifras: si falta un dato, déjalo marcado como [COMPLETAR]. Notas: [PEGA TUS NOTAS]"
    }
  },
  "copilot-excel": {
    portada: IMG + "excel.jpg",
    descripcion: "Pregúntale a la planilla en español: fórmulas, gráficos, desviaciones y errores, sin acordarte de la sintaxis.",
    pasos: [
      { texto: "Antes de abrir Copilot, ordena la planilla: es la mitad del resultado. Un solo encabezado por columna, sin celdas combinadas, sin imágenes entre medio, y los datos con formato de tabla (Insertar → Tabla)." },
      { texto: "Guarda el archivo en OneDrive, ábrelo desde ahí y haz clic en Copilot, arriba a la derecha." },
      { titulo: "Pregúntale como a un analista", texto: "«¿En qué partidas nos pasamos del presupuesto?», «agrega una columna con el porcentaje de avance», «hazme un gráfico del gasto por mes»." },
      { texto: "Pídele que te explique la fórmula que escribió. Así la puedes revisar, y de pasada aprendes." },
      { titulo: "Pídele que busque errores", texto: "Es de lo que más rinde: «revisa esta planilla y dime qué fórmulas están rotas y qué celdas tienen un número escrito a mano donde debería haber un cálculo»." },
      { texto: "En Premium, para Excel, elige Claude. Y siempre comprueba un par de cifras a mano antes de presentar algo." }
    ],
    pro_tip: "Dile qué decisión vas a tomar con el análisis. «Analiza los costos» te da un resumen; «necesito decidir qué partida renegociar primero» te da una respuesta.",
    desafio: {
      enunciado: "Abre una planilla real de tu trabajo y pídele que la audite antes de que lo haga otra persona. No le pidas que la analice: pídele que le busque los errores.",
      prompt: "Revisa esta planilla y entrégame una tabla con: fórmulas rotas o con error, celdas con un valor escrito a mano donde debería haber un cálculo, inconsistencias entre hojas y supuestos que no están declarados en ninguna parte. Ordena los hallazgos por el riesgo de que pasen inadvertidos."
    }
  },
  "copilot-powerpoint": {
    portada: "cover_v2.jpg",
    descripcion: "De un documento que ya tienes a una presentación que se puede mostrar. Copilot arma; tú decides qué contar.",
    pasos: [
      { texto: "Abre PowerPoint y haz clic en Copilot. También lo encuentras en el ícono que aparece junto a la lámina, como en la imagen." },
      { titulo: "Dos caminos", texto: "Desde cero: «crea una presentación de 8 láminas sobre [TEMA], para [PÚBLICO]». Rápido, pero más genérico." },
      { texto: "Desde un documento: adjunta un Word o un informe y pídele la presentación a partir de ese archivo. Lejos el mejor camino, porque el contenido ya es tuyo." },
      { titulo: "Define tú la forma", texto: "Dile cuántas láminas, cuánto texto por lámina, si quieres gráficos y para quién es. Si no lo dices, lo decide ella." },
      { texto: "¿Quieres el formato de la empresa? Parte desde la plantilla corporativa ya abierta, en vez de una presentación en blanco." },
      { texto: "Después itera lámina por lámina: «esta tiene mucho texto, déjala en tres ideas», «cambia el título por la conclusión»." }
    ],
    pro_tip: "Pídele que el título de cada lámina sea la conclusión y no el tema. «Avance de obra» no dice nada; «Vamos 3 semanas atrasados por hormigón» se entiende sin explicarla.",
    desafio: {
      enunciado: "Convierte un informe real en una presentación de 5 láminas y mejora al menos dos conversando con Copilot.",
      prompt: "Crea una presentación de 5 láminas a partir de este documento, para mostrarla al directorio en 10 minutos. El título de cada lámina debe ser la conclusión, no el tema. Máximo 3 ideas por lámina y al menos un gráfico. La última lámina debe ser la decisión que necesitamos que tomen."
    }
  },

  /* ---------- Sesión 4 ---------- */
  "agentes-basicos": {
    nombre: "Agentes: crea el tuyo", portada: IMG + "agentes.webp",
    imgs: { "07-conocimiento.webp": IMG + "conocimiento.webp" },
    extra: [
      { titulo: "Los dos que vimos en clases", texto: "El revisor de contratos: tiene cargadas las políticas de la empresa. Le subes el contrato de un proveedor y te devuelve siempre la misma tabla: qué dice, qué exige la política y dónde está el riesgo." },
      { texto: "El analista de gestión: tiene fija la planilla de gestión 2026. Cada vez que le subes una nueva, compara y entrega variaciones, hallazgos y desviaciones, con sus gráficos." },
      { texto: "El patrón es el mismo en los dos: algo fijo contra qué comparar, algo nuevo que tú le subes y un formato de salida que nunca cambia. Si tu tarea calza en ese molde, tienes un buen agente." }
    ],
    desafio: {
      enunciado: "Entra a «Nuevo agente» y dicta, en lenguaje natural, un agente que compare planillas de gestión. Cárgale tu planilla base y pruébalo con otra.",
      prompt: "Quiero un agente que analice planillas de gestión de CVital. Tiene como referencia fija la planilla que le voy a cargar. Cada vez que le suba una nueva, debe compararla con la de referencia y entregar siempre lo mismo: 1) resumen en 5 líneas, 2) tabla de variaciones con monto y porcentaje, 3) hallazgos y desviaciones ordenados por importancia, 4) un gráfico. Si las columnas no calzan, que lo avise antes de comparar."
    }
  },
  "intro-agentes-copilot": {
    sello: "Requiere Copilot Premium",
    extra: [
      { texto: "El Investigador se toma varios minutos, porque de verdad está recorriendo fuentes. No te quedes mirando: abre otra pestaña de Copilot y sigue trabajando en otra cosa mientras termina." }
    ],
    desafio: {
      enunciado: "Abre el Investigador y pregúntale por algo de tu propio ecosistema que hoy nadie tenga ordenado. ¿Tienes Basic? Adjunta en el chat los correos o minutas y haz la misma pregunta.",
      prompt: "Busca en mis correos, reuniones y documentos todas las veces que el proyecto [NOMBRE] se atrasó. Entrégame una línea de tiempo con fecha, causa, quién lo informó y cuántos días significó, citando la fuente de cada una. Al final, dime si hay una causa que se repite."
    }
  },
  "html-con-copilot": {
    pro_tip: "Cuando le pidas el dashboard, dile primero qué decisión quieres tomar mirándolo. «Un dashboard de obras» da algo genérico; «un dashboard para decidir qué obra visitar esta semana» te define solo qué gráficos tienen que estar.",
    desafio: {
      enunciado: "Crea tu primer dashboard: adjunta un Excel de obra y pide un HTML de nivel 3, con los datos incrustados. Descárgalo, ábrelo en el navegador y mándaselo a alguien.",
      prompt: "Con esta planilla, crea un dashboard en un solo archivo HTML, con los datos incrustados, que se abra sin internet. Lo voy a usar para decidir en qué obra tengo que intervenir esta semana. Incluye 4 indicadores arriba, avance real contra programado por obra, gasto contra presupuesto y una tabla con filtro por estado. Colores: azul oscuro #233746 y verde agua #35BFAE. Que se vea bien en el celular."
    }
  },
  "artefactos-copilot": {
    imgs: { "04-descargar.webp": IMG + "descargar.webp" },
    extra: [
      { titulo: "Una idea para terreno", texto: "Una lista de chequeo para visitas a obra: abre en el celular, marcas cada punto, escribes observaciones y al final te arma el resumen. Es un artefacto que se pide en un solo prompt." }
    ],
    desafio: {
      enunciado: "Pide un artefacto que tu equipo pueda usar mañana: una lista de chequeo interactiva para visitas a obra. Descárgalo y ábrelo en tu computador.",
      prompt: "Crea una lista de chequeo interactiva para visitas a obra, en un solo archivo HTML que funcione sin conexión y se vea bien en el celular. Secciones: seguridad, orden y limpieza, avance, calidad y pendientes. Cada punto se marca como cumple, no cumple o no aplica, y tiene espacio para una observación. Al final, un botón que arme el resumen de lo que no cumple para copiarlo y mandarlo."
    }
  },
  "cuadernos-copilot": {
    nombre: "Cuadernos: un espacio por proyecto",
    descripcion: "Un lugar por obra o por tema: cargas las fuentes una sola vez y Copilot responde solo con eso, citando de dónde lo sacó.",
    portada: "cover.png",
    pasos: [
      { texto: "¿Te acuerdas de la pregunta del taller, si en Copilot se podían hacer proyectos como en Claude? Esta es la respuesta: se llaman Cuadernos y están también en el plan básico." },
      { titulo: "Cómo crearlo", texto: "Entra a Cuadernos (o Notebooks) desde el menú de Copilot, como en la imagen, y crea uno nuevo. Ponle el nombre de la obra o del tema." },
      { texto: "Agrega las referencias: archivos, notas o carpetas completas de OneDrive. No tienes que volver a adjuntarlas en cada conversación." },
      { titulo: "Cómo usarlo", texto: "Pregúntale: «¿qué dicen las bases sobre las multas por atraso?». Responde basándose en esas fuentes y te indica de dónde salió, para que lo compruebes." },
      { texto: "¿Chat, cuaderno o agente? Chat para algo puntual. Cuaderno para consultar muchas veces los mismos documentos. Agente para repetir siempre el mismo procedimiento." }
    ],
    pro_tip: "Un cuaderno, un tema. Si mezclas tres obras en uno, vuelves al problema del chat desordenado. Mientras más acotadas las fuentes, más precisas las respuestas.",
    desafio: {
      enunciado: "Crea un cuaderno para una obra o proyecto real con al menos 3 documentos y hazle tres preguntas que antes te habrían tomado media hora de lectura.",
      prompt: "Usando solo los documentos de este cuaderno, respóndeme con la cita de dónde sacaste cada cosa: 1) ¿cuáles son los hitos y sus fechas?, 2) ¿qué multas o sanciones se mencionan?, 3) ¿hay contradicciones entre los documentos? Si algo no está, dilo."
    }
  }
};

// Una habilidad por concepto: marcar el check la desbloquea.
// Una rampa por sesión, con al menos tantos colores como conceptos tenga.
const COLORES = {
  "1": ["#233746", "#34505F", "#4F6D7A", "#6F8B96"],
  "2": ["#0A5F57", "#0C7D70", "#1B8F82", "#2AA899", "#35BFAE", "#4FD3C2", "#7FDDD0"],
  "3": ["#1E4E79", "#2563A6", "#3B7FC4", "#5B9BD5", "#7FB3E0", "#A5CBEB"],
  "4": ["#B45309", "#D97706", "#F59E0B", "#FBBF24", "#FCD34D"]
};
const SKILLS = TALLERES.flatMap(t =>
  t.conceptos.map((id, i) => ({ id, taller: t.n, color: COLORES[t.n][i] }))
);

const SUPABASE_URL = 'https://adtyiqpcddxjnxfxrkod.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFkdHlpcXBjZGR4am54Znhya29kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI5ODM2NjQsImV4cCI6MjA4ODU1OTY2NH0.hTKgoum0LEmrFPj7LE7VbHTMNUocxovJqmkfOsTNubA';
const STARS_KEY = 'cvital_v1';
const USER_KEY  = 'cvital_user_v1';
const EMPRESA      = 'CVital';
const EMPRESA_SLUG = 'cvital';

/* Cómo se guarda el avance en la base, que es compartida con otros portales:
   · La base acepta talleres del 0 al 3 → la sesión n se guarda como n-1.
   · El avance se identifica por persona+taller+tipo+concepto. Todos los
     conceptos van con el prefijo «cvital/» y las preguntas parten en 100, para
     que alguien que ya usó otro portal con el mismo correo no mezcle avances.
   resultados.html lee con estas mismas constantes. */
const PREF = 'cvital/';
const PREG_BASE = 100;
const aBase   = n => n - 1;
const deBase  = t => t + 1;

let st = {};
let user = null;
const BLOQUES = {};

const T = n => TALLERES.find(t => t.n === n);

const BASE    = '/cvital';
const VERSION = 'Diciembre 26';

// En Vercel las rutas son /cvital y /cvital/taller-1.
// Abriendo los archivos directo (revisión local) no existen esos rewrites,
// así que caemos al .html.
const RUTA_PLANA = location.pathname.endsWith('.html');
const urlTaller  = n => RUTA_PLANA ? `${BASE}/taller.html?n=${n}` : `${BASE}/taller-${n}`;
const urlHub     = ()  => RUTA_PLANA ? `${BASE}/index.html` : BASE;
// conceptos + ejercicios + quiz + desafío
const totalPasos = () => TALLERES.reduce((a, t) => a + t.conceptos.length + ejerciciosDe(t.n).length + 2, 0);

/* ---------------- Utilidades ---------------- */

function esc(s){
  return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function uuid(){
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = crypto.getRandomValues(new Uint8Array(1))[0] % 16;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

/* ---------------- Progreso local ---------------- */

function loadStars(){ try { st = JSON.parse(localStorage.getItem(STARS_KEY)) || {}; } catch { st = {}; } }
function saveStars(){ localStorage.setItem(STARS_KEY, JSON.stringify(st)); }

const conceptosOk = n => T(n).conceptos.filter(id => st[`c-${id}`]).length;
const isComplete  = n => !!(st[`${n}-quiz`] && st[`${n}-des`]
  && conceptosOk(n) === T(n).conceptos.length
  && ejerciciosOk(n) === ejerciciosDe(n).length);
const countStars  = () => TALLERES.filter(t => isComplete(t.n)).length;
const skillsOk    = () => SKILLS.filter(s => st[`c-${s.id}`]).length;

function pasosHechos(){
  let p = 0;
  TALLERES.forEach(t => {
    if (st[`${t.n}-quiz`]) p++;
    if (st[`${t.n}-des`])  p++;
    p += conceptosOk(t.n) + ejerciciosOk(t.n);
  });
  return p;
}
const avancePct = () => Math.round((pasosHechos() / totalPasos()) * 100);

/* ---------------- Identidad ---------------- */

function loadUser(){
  try { user = JSON.parse(localStorage.getItem(USER_KEY)); } catch { user = null; }
  if (user && (!user.id || !user.nombre || !user.empresa_slug)) user = null;
}

const iniciales = nombre =>
  nombre.trim().split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase() || '?';

/* ---------------- Sync a Supabase (best-effort, nunca bloquea) ---------------- */

// La anon key no puede leer ni escribir las tablas directamente: solo
// ejecutar estas dos funciones. Así los emails nunca quedan expuestos
// a cualquiera que abra el código del portal.
function rpc(fn, args, conRespuesta){
  const headers = {
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json'
  };
  // Las escrituras no devuelven nada; la recuperación sí necesita el cuerpo.
  if (!conRespuesta) headers['Prefer'] = 'return=minimal';
  return fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST', headers, body: JSON.stringify(args)
  });
}

async function syncUser(){
  if (!user) return;
  try {
    await rpc('claude_registrar_participante', {
      p_id: user.id, p_nombre: user.nombre, p_email: user.email,
      p_empresa: user.empresa, p_empresa_slug: user.empresa_slug, p_cargo: user.cargo || null
    });
  } catch (e) { /* sin red: el progreso local sigue funcionando */ }
}

// Detalle del quiz: qué alternativa marcó en cada pregunta. Es lo que después
// permite ver en qué se equivoca más la gente de una empresa.
async function syncRespuesta(taller, pregunta, elegida, correcta){
  if (!user) return;
  try {
    await rpc('claude_registrar_respuesta', {
      p_participante_id: user.id, p_empresa_slug: user.empresa_slug,
      p_taller: aBase(taller), p_pregunta: PREG_BASE + pregunta,
      p_elegida: elegida, p_correcta: correcta
    });
  } catch (e) { /* idem: nunca bloquea el quiz */ }
}

async function syncProgreso(taller, tipo, concepto, score, total){
  if (!user) return;
  try {
    await rpc('claude_registrar_progreso', {
      p_participante_id: user.id, p_empresa_slug: user.empresa_slug,
      p_taller: aBase(taller), p_tipo: tipo, p_concepto: PREF + (concepto || ''),
      p_quiz_score: (score === undefined ? null : score),
      p_quiz_total: (total === undefined ? null : total)
    });
  } catch (e) { /* idem */ }
}

// Reenvía todo lo que está completo localmente. Cubre el caso de que una
// escritura haya fallado (sin red, pestaña cerrada a medias) y evita que
// el panel muestre menos avance del que la persona realmente hizo.
async function resyncAll(){
  if (!user) return;
  for (const t of TALLERES){
    if (st[`${t.n}-quiz`]) await syncProgreso(t.n, 'quiz', '', st[`${t.n}-quizScore`], st[`${t.n}-quizTotal`]);
    if (st[`${t.n}-des`])  await syncProgreso(t.n, 'desafio', '');
    for (const id of t.conceptos) if (st[`c-${id}`]) await syncProgreso(t.n, 'concepto', id);
    for (const e of ejerciciosDe(t.n)) if (st[`e-${e.id}`]) await syncProgreso(t.n, 'ejercicio', e.id);
  }
}

/* ---------------- Contenido desde /bloques ---------------- */

// Aplica sobre el bloque compartido lo que cambia solo para CVital
function ajustar(b, aj){
  if (!aj) return b;
  const { imgs, extra, ...directo } = aj;
  const out = Object.assign({}, b, directo);
  if (imgs) out.pasos = out.pasos.map(p => (p && p.img && imgs[p.img]) ? Object.assign({}, p, { img: imgs[p.img] }) : p);
  if (extra) out.pasos = out.pasos.concat(extra);
  return out;
}

// Una imagen con ruta absoluta es propia del portal; si no, es del bloque
const rutaImg = (id, f) => f.startsWith('/') ? f : `/bloques/${id}/${f}`;

async function cargarBloques(ids){
  const lista = [...new Set(ids || TALLERES.flatMap(t => t.conceptos))];
  await Promise.all(lista.map(async id => {
    const aj = AJUSTES[id];
    if (aj && aj.nuevo) { BLOQUES[id] = aj; return; }
    try {
      // no-cache revalida contra el servidor: al editar un bloque, el cambio
      // se ve de inmediato en vez de quedar servido desde la caché del navegador.
      const r = await fetch(`/bloques/${id}/meta.json`, { cache: 'no-cache' });
      if (r.ok) BLOQUES[id] = ajustar(await r.json(), aj);
    } catch (e) { /* la pantalla muestra un aviso en vez de romperse */ }
  }));
}

// Ejercicios hands-on del taller: salen del campo `desafio` de cada bloque,
// así el mismo ejercicio sirve para armar sesiones de cualquier cliente.
function ejerciciosDe(n){
  return T(n).conceptos
    .filter(id => BLOQUES[id] && BLOQUES[id].desafio)
    .map(id => {
      const d = BLOQUES[id].desafio;
      const obj = (typeof d === 'string') ? { enunciado: d } : d;
      return Object.assign({ id: id, bloque: BLOQUES[id] }, obj);
    });
}

const ejerciciosOk = n => ejerciciosDe(n).filter(e => st[`e-${e.id}`]).length;

// Primera imagen del bloque, si la tiene. Los bloques nuevos aún no traen.
function imagenDe(id){
  const b = BLOQUES[id];
  if (!b || !b.assets || !b.assets.length) return null;
  return `/bloques/${id}/${b.assets[0]}`;
}

/* ---------------- Shell compartido (gate, toast, habilidades) ---------------- */

function injectShell(){
  const div = document.createElement('div');
  div.innerHTML = `
  <div class="toast" id="toast"></div>

  <div class="sk-overlay" id="sk-overlay">
    <div class="sk-sheet">
      <button class="sk-close" id="sk-close">✕</button>
      <div class="sk-header">
        <div class="sk-eyebrow">Centro de habilidades</div>
        <div class="sk-score">
          <div class="sk-ring" id="sk-ring">
            <svg viewBox="0 0 120 120">
              <circle class="sk-ring-bg" cx="60" cy="60" r="52"></circle>
              <circle class="sk-ring-fg" id="sk-ring-fg" cx="60" cy="60" r="52"></circle>
            </svg>
            <div class="sk-ring-n"><b id="sk-n">0</b><i id="sk-tot">/0</i></div>
          </div>
          <div class="sk-score-t">
            <div class="sk-title" id="sk-title">Vas comenzando</div>
            <div class="sk-sub" id="sk-sub"></div>
            <div class="sk-rangos" id="sk-rangos"></div>
          </div>
        </div>
      </div>
      <div class="sk-body" id="sk-body"></div>
    </div>
  </div>

  <div class="gate" id="gate">
    <div class="gate-box">
      <div class="gate-ico">👋</div>
      <div class="gate-title">Antes de partir, cuéntanos quién eres</div>
      <div class="gate-sub">Así guardamos tu avance y tu empresa puede ver cómo va el equipo. No hay contraseña ni registro: son 10 segundos.</div>
      <div class="gate-field"><label for="g-nombre">Nombre y apellido</label><input type="text" id="g-nombre" autocomplete="name" placeholder="Ej: Ana Pérez" /></div>
      <div class="gate-field"><label for="g-email">Email corporativo</label><input type="email" id="g-email" autocomplete="email" placeholder="ana.perez@cvital.cl" /></div>
      <div class="gate-field"><label for="g-empresa">Empresa</label><input type="text" id="g-empresa" autocomplete="organization" value="${EMPRESA}" /></div>
      <div class="gate-field"><label for="g-cargo">Cargo</label><input type="text" id="g-cargo" autocomplete="organization-title" placeholder="Ej: Administrador de obra" /></div>
      <div class="gate-err" id="gate-err"></div>
      <button class="gate-btn" id="gate-ok">Entrar al portal →</button>
      <button class="gate-cancel" id="gate-cancel">Cancelar</button>
      <div class="gate-note">Usamos estos datos solo para reportar el avance del programa a tu empresa. No enviamos publicidad ni compartimos tu correo con terceros.</div>
    </div>
  </div>`;
  document.body.appendChild(div);

  document.getElementById('gate-ok').onclick = submitGate;
  document.getElementById('gate-cancel').onclick = closeGate;
  document.getElementById('sk-close').onclick = () => closeSkills();
  document.getElementById('sk-overlay').onclick = e => closeSkills(e);
  document.getElementById('gate').addEventListener('keydown', e => { if (e.key === 'Enter') submitGate(); });
}

function toast(msg){
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ---------------- Gate ---------------- */

function openGate(edit){
  if (edit && user){
    document.getElementById('g-nombre').value  = user.nombre;
    document.getElementById('g-email').value   = user.email;
    document.getElementById('g-empresa').value = user.empresa;
    document.getElementById('g-cargo').value   = user.cargo || '';
  }
  document.getElementById('gate-cancel').classList.toggle('show', !!user);
  document.getElementById('gate-err').classList.remove('show');
  document.getElementById('gate').classList.add('open');
  setTimeout(() => document.getElementById('g-nombre').focus(), 150);
}

function closeGate(){
  if (!user) return;
  document.getElementById('gate').classList.remove('open');
}

function gateError(msg, id){
  const el = document.getElementById('gate-err');
  el.textContent = msg;
  el.classList.add('show');
  ['g-nombre','g-email','g-empresa','g-cargo'].forEach(i => document.getElementById(i).classList.remove('err'));
  if (id) document.getElementById(id).classList.add('err');
}

function submitGate(){
  const nombre  = document.getElementById('g-nombre').value.trim();
  const email   = document.getElementById('g-email').value.trim().toLowerCase();
  const empresa = document.getElementById('g-empresa').value.trim();
  const cargo   = document.getElementById('g-cargo').value.trim();

  if (nombre.length < 3)  return gateError('Escribe tu nombre y apellido.', 'g-nombre');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return gateError('Revisa tu email, algo no cuadra.', 'g-email');
  if (empresa.length < 2) return gateError('Falta el nombre de tu empresa.', 'g-empresa');
  if (cargo.length < 2)   return gateError('Falta tu cargo.', 'g-cargo');

  document.getElementById('gate-err').classList.remove('show');
  user = { id: (user && user.id) || uuid(), nombre, email, empresa, cargo, empresa_slug: EMPRESA_SLUG };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  document.getElementById('gate').classList.remove('open');
  if (typeof onIdentidad === 'function') onIdentidad();
  // Primero recuperamos lo que ya hizo (puede venir de otro dispositivo) y
  // recién ahí registramos y reenviamos, para no partir de cero.
  recuperarProgreso().then(recuperado => {
    if (recuperado && typeof onProgresoRecuperado === 'function') onProgresoRecuperado();
    else if (typeof onIdentidad === 'function') onIdentidad();
    return syncUser().then(resyncAll);
  });
}

// Trae el avance guardado en el servidor a partir del correo y lo mezcla con
// lo que haya en este navegador. Nunca borra progreso local: solo suma.
async function recuperarProgreso(){
  if (!user || !user.email) return false;
  let data;
  try {
    const r = await rpc('claude_recuperar', { p_email: user.email }, true);
    if (!r.ok) return false;
    data = await r.json();
  } catch (e) { return false; }
  if (!data || !data.id) return false;

  // Adoptamos el id con el que ya estaba registrado: así el panel no lo
  // cuenta dos veces por haber entrado desde el computador y el celular.
  if (user.id !== data.id){
    user.id = data.id;
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  let nuevo = 0;
  (data.progreso || []).filter(p => String(p.concepto || '').startsWith(PREF)).forEach(g => {
    const p = Object.assign({}, g, { taller: deBase(g.taller), concepto: g.concepto.slice(PREF.length) });
    const k = p.tipo === 'concepto' ? `c-${p.concepto}`
            : p.tipo === 'ejercicio' ? `e-${p.concepto}`
            : p.tipo === 'quiz'     ? `${p.taller}-quiz`
            : p.tipo === 'desafio'  ? `${p.taller}-des` : null;
    if (!k) return;
    if (!st[k]) { st[k] = true; nuevo++; }
    if (p.tipo === 'quiz'){
      if (p.quiz_score != null) st[`${p.taller}-quizScore`] = p.quiz_score;
      if (p.quiz_total != null) st[`${p.taller}-quizTotal`] = p.quiz_total;
    }
  });
  if (nuevo) saveStars();
  return nuevo > 0;
}

/* ---------------- Centro de habilidades ---------------- */

// Los rangos le dan una meta intermedia a la colección: sin esto, ir de 4 a 13
// es una cuesta larga sin nada que celebrar en el medio.
const RANGOS = [
  { min: 0,    nombre: 'Explorador',  icono: '🌱' },
  { min: 0.25, nombre: 'Practicante', icono: '⚡' },
  { min: 0.5,  nombre: 'Operador',    icono: '🔧' },
  { min: 0.75, nombre: 'Estratega',   icono: '🎯' },
  { min: 1,    nombre: 'Maestro',     icono: '👑' }
];
const rangoDe = pct => RANGOS.filter(r => pct >= r.min).pop();

function renderSkills(animar){
  const body = document.getElementById('sk-body');
  if (!body) return;

  const total = SKILLS.length, hechas = skillsOk();
  const pct = total ? hechas / total : 0;

  // Aro de progreso
  const fg = document.getElementById('sk-ring-fg');
  if (fg){
    const largo = 2 * Math.PI * 52;
    fg.style.strokeDasharray = largo;
    fg.style.strokeDashoffset = largo * (1 - pct);
  }
  document.getElementById('sk-n').textContent   = hechas;
  document.getElementById('sk-tot').textContent = `/${total}`;
  document.getElementById('sk-ring').classList.toggle('full', hechas === total && total > 0);

  const rango = rangoDe(pct);
  document.getElementById('sk-title').textContent = `${rango.icono} ${rango.nombre}`;
  const faltan = total - hechas;
  document.getElementById('sk-sub').textContent = hechas === 0
    ? `Desbloquea tu primera habilidad para empezar la colección.`
    : faltan === 0
      ? `Colección completa: dominaste las ${total} habilidades.`
      : `Llevas ${hechas} de ${total}. Te faltan ${faltan} para completar la colección.`;

  document.getElementById('sk-rangos').innerHTML = RANGOS.map(r =>
    `<span class="sk-rango ${pct >= r.min ? 'on' : ''}" title="${esc(r.nombre)}">${r.icono}</span>`
  ).join('');

  // Las habilidades van agrupadas por sesión: se ve de dónde sale cada una
  body.innerHTML = TALLERES.map(t => {
    const dela = SKILLS.filter(s => s.taller === t.n);
    const ok = dela.filter(s => st[`c-${s.id}`]).length;
    return `
    <section class="sk-grupo">
      <div class="sk-gtop">
        <span class="sk-glabel">${esc(t.label)}</span>
        <span class="sk-gcount ${ok === dela.length ? 'full' : ''}">${ok}/${dela.length}</span>
      </div>
      <div class="sk-grid">
        ${dela.map(sk => {
          const b = BLOQUES[sk.id];
          const on = !!st[`c-${sk.id}`];
          const pop = (animar === sk.id && on) ? ' pop' : '';
          // La medalla lleva el nombre corto; el largo queda en el tooltip
          const nombre = b ? (b.habilidad || b.nombre) : sk.id;
          return `<div class="sk ${on ? 'on' : 'off'}${pop}" style="${on ? `--sk-c:${sk.color};` : ''}" title="${esc(b ? b.nombre : sk.id)}">
            <span class="sk-medalla">
              <span class="sk-icon">${on ? (b ? b.emoji : '★') : '🔒'}</span>
            </span>
            <span class="sk-name">${esc(nombre)}</span>
          </div>`;
        }).join('')}
      </div>
    </section>`;
  }).join('');
}

function openSkills(){ renderSkills(); document.getElementById('sk-overlay').classList.add('open'); }
function closeSkills(e){
  if (e && e.target !== document.getElementById('sk-overlay')) return;
  document.getElementById('sk-overlay').classList.remove('open');
}

/* ---------------- Arranque compartido ---------------- */

async function bootPortal(ids){
  injectShell();
  loadStars();
  loadUser();
  if (!user) openGate(false);
  else {
    // Esperamos la recuperación (con tope de 3s) para que la primera pantalla
    // ya se dibuje con el avance real, venga del navegador o del servidor.
    await Promise.race([recuperarProgreso(), new Promise(r => setTimeout(r, 3000))]);
    syncUser().then(resyncAll);
  }
  await cargarBloques(ids);
}
