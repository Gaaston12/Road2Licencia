/* Vista Práctico: testigos del tablero, controles antes de manejar, maniobras y examen práctico.
   Los testigos se suman a window.SIGNS (cat "Testigo") para poder usarlos en las preguntas. */
(function () {
  const C = { rojo: "#e53935", ambar: "#ffb300", verde: "#43a047", azul: "#1e88e5" };
  const box = (inner) => `<rect x="4" y="4" width="92" height="92" rx="18" fill="#16181d"/>${inner}`;
  const t = (txt, y, size, fill) => `<text x="50" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="800" fill="${fill}" text-anchor="middle">${txt}</text>`;

  const TESTIGOS = {
    tFreno: { color: "rojo", name: "Freno de mano o falla de frenos",
      desc: "Rojo. Si está puesto el freno de mano, bajalo. Si sigue encendido andando, puede faltar líquido de frenos: detenete y no sigas.",
      icon: (c) => `<circle cx="50" cy="50" r="20" fill="none" stroke="${c}" stroke-width="6"/>${t("!", 61, 30, c)}<path d="M22 32 a28 28 0 0 0 0 36 M78 32 a28 28 0 0 1 0 36" fill="none" stroke="${c}" stroke-width="5"/>` },
    tAceite: { color: "rojo", name: "Presión de aceite",
      desc: "Rojo. Falta presión de aceite en el motor. Detenete en un lugar seguro y apagá el motor: seguir puede fundirlo.",
      icon: (c) => `<path d="M20 58 h40 l16 -12 l6 4 l-14 16 h-48 z" fill="${c}"/><path d="M28 58 v-10 h18 v10" fill="none" stroke="${c}" stroke-width="5"/><path d="M82 60 q-3 6 0 10 q3 -4 0 -10" fill="${c}"/>` },
    tBateria: { color: "rojo", name: "Carga de batería",
      desc: "Rojo. El alternador no está cargando la batería. Si se enciende andando, el auto puede quedarse sin electricidad: revisalo cuanto antes.",
      icon: (c) => `<rect x="20" y="34" width="60" height="38" rx="4" fill="none" stroke="${c}" stroke-width="6"/><rect x="28" y="26" width="10" height="8" fill="${c}"/><rect x="62" y="26" width="10" height="8" fill="${c}"/><path d="M28 54 h12 M61 54 h12 M67 48 v12" stroke="${c}" stroke-width="5"/>` },
    tTemp: { color: "rojo", name: "Temperatura del motor",
      desc: "Rojo. El motor está recalentado. Detenete y dejalo enfriar; nunca abras el radiador en caliente.",
      icon: (c) => `<rect x="44" y="18" width="12" height="40" rx="6" fill="none" stroke="${c}" stroke-width="5"/><circle cx="50" cy="64" r="10" fill="${c}"/><path d="M56 30 h10 M56 40 h10" stroke="${c}" stroke-width="4"/><path d="M20 82 q7 -6 15 0 q7 6 15 0 q7 -6 15 0 q7 6 15 0" fill="none" stroke="${c}" stroke-width="4"/>` },
    tCinturon: { color: "rojo", name: "Cinturón sin abrochar",
      desc: "Rojo. Algún ocupante no tiene el cinturón puesto. Es obligatorio para todos.",
      icon: (c) => `<circle cx="50" cy="24" r="9" fill="${c}"/><path d="M34 84 V50 q0 -12 16 -12 q16 0 16 12 V84" fill="${c}"/><path d="M36 42 L64 76" stroke="#16181d" stroke-width="6"/><path d="M36 42 L64 76" stroke="${c}" stroke-width="2"/>` },
    tAirbag: { color: "rojo", name: "Falla del airbag",
      desc: "Rojo. El sistema de airbag tiene una falla y puede no funcionar en un choque. Llevalo al taller.",
      icon: (c) => `<circle cx="38" cy="26" r="8" fill="${c}"/><path d="M28 84 V52 q0 -12 12 -14 L50 58 H62" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/><circle cx="70" cy="40" r="14" fill="${c}"/>` },
    tMotor: { color: "ambar", name: "Falla de motor (check engine)",
      desc: "Ámbar. El sistema detectó una falla en el motor o en las emisiones. Se puede seguir con cuidado, pero hay que revisarlo pronto.",
      icon: (c) => `<path d="M22 44 h8 v-8 h16 v-6 h14 v6 h8 l8 8 h6 v20 h-6 l-8 8 h-38 v-8 h-8 z" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>` },
    tAbs: { color: "ambar", name: "Falla del ABS",
      desc: "Ámbar. El sistema antibloqueo no funciona. Los frenos andan, pero las ruedas pueden bloquearse en una frenada fuerte.",
      icon: (c) => `<circle cx="50" cy="50" r="22" fill="none" stroke="${c}" stroke-width="5"/>${t("ABS", 57, 17, c)}<path d="M20 32 a32 32 0 0 0 0 36 M80 32 a32 32 0 0 1 0 36" fill="none" stroke="${c}" stroke-width="5"/>` },
    tCombustible: { color: "ambar", name: "Reserva de combustible",
      desc: "Ámbar. Queda poco combustible. Cargá en la próxima estación de servicio.",
      icon: (c) => `<rect x="28" y="24" width="30" height="56" rx="3" fill="none" stroke="${c}" stroke-width="5"/><rect x="33" y="30" width="20" height="14" fill="${c}"/><path d="M58 40 h8 l6 8 v22 q0 6 -5 6 q-5 0 -5 -6 v-14 h-4" fill="none" stroke="${c}" stroke-width="4"/>` },
    tNeumatico: { color: "ambar", name: "Presión de neumáticos",
      desc: "Ámbar. Algún neumático tiene la presión baja. Revisalo y calibralo en frío.",
      icon: (c) => `<path d="M26 30 q-8 20 2 42 h44 q10 -22 2 -42" fill="none" stroke="${c}" stroke-width="6"/><path d="M24 80 h52" stroke="${c}" stroke-width="5" stroke-dasharray="6 4"/>${t("!", 64, 30, c)}` },
    tBajas: { color: "verde", name: "Luces bajas encendidas",
      desc: "Verde. Las luces bajas están prendidas. En ruta son obligatorias de día y de noche.",
      icon: (c) => `<path d="M58 28 q22 0 22 22 q0 22 -22 22 z" fill="${c}"/><path d="M48 34 L22 42 M48 46 L22 54 M48 58 L22 66" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` },
    tAltas: { color: "azul", name: "Luces altas encendidas",
      desc: "Azul. Las luces altas están prendidas. Cambiá a bajas al cruzarte con otro vehículo o al acercarte por detrás.",
      icon: (c) => `<path d="M58 28 q22 0 22 22 q0 22 -22 22 z" fill="${c}"/><path d="M48 32 H22 M48 44 H22 M48 56 H22 M48 68 H22" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` },
    tGiro: { color: "verde", name: "Luz de giro o balizas",
      desc: "Verde e intermitente. Indica la luz de giro; si titilan las dos flechas, están puestas las balizas. Si titila más rápido, hay una lámpara quemada.",
      icon: (c) => `<polygon points="10,50 32,30 32,42 44,42 44,58 32,58 32,70" fill="${c}"/><polygon points="90,50 68,30 68,42 56,42 56,58 68,58 68,70" fill="${c}"/>` },
    tAntiniebla: { color: "ambar", name: "Antiniebla trasera",
      desc: "Ámbar. La luz antiniebla trasera está encendida. Usala solo con niebla densa: con buena visibilidad encandila al de atrás.",
      icon: (c) => `<path d="M42 28 q-22 0 -22 22 q0 22 22 22 z" fill="${c}"/><path d="M52 34 H78 M52 46 H78 M52 58 H78 M52 70 H78" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M64 26 v52" stroke="${c}" stroke-width="3"/>` },
  };

  Object.entries(TESTIGOS).forEach(([k, v]) => {
    window.SIGNS[k] = { cat: "Testigo", name: v.name, desc: v.desc, color: v.color, svg: box(v.icon(C[v.color])) };
  });

  const CHECK = [
    ["Alrededor del auto", ["Neumáticos inflados y sin cortes ni bultos", "Nada debajo ni detrás del auto (chicos, mascotas, objetos)", "Luces y patentes limpias y visibles"]],
    ["Bajo el capó (con el motor frío)", ["Nivel de aceite entre las marcas de la varilla", "Líquido refrigerante y líquido de frenos en nivel", "Agua del lavaparabrisas"]],
    ["Al subir", ["Ajustar asiento: piernas algo flexionadas al pisar el embrague a fondo", "Apoyacabezas a la altura de los ojos o de la parte alta de la cabeza", "Espejos: interior para ver toda la luneta, laterales viendo apenas el costado del auto", "Cinturón de todos los ocupantes; chicos atrás con su sistema de retención", "Puertas cerradas y celular guardado"]],
    ["Al poner en marcha", ["Freno de mano puesto y caja en punto muerto", "Con el contacto, todos los testigos se encienden y se apagan al arrancar", "Luces bajas encendidas (obligatorias en ruta)", "Mirar espejos y punto ciego antes de salir, con la luz de giro"]],
  ];

  const MANIOBRAS = [
    ["Estacionar en paralelo (en batería no)", ["Ponete a la par del auto de adelante, a unos 50 cm, con la luz de giro.", "Marcha atrás despacio hasta que tu asiento quede a la altura de su paragolpes trasero.", "Girá todo el volante hacia el cordón hasta ver en el espejo interior el auto de atrás entero (unos 45°).", "Enderezá las ruedas y retrocedé hasta que tu paragolpes delantero pase el trasero del otro.", "Girá todo hacia el lado contrario para entrar. Quedá a no más de 20 cm del cordón y a 50 cm de los otros autos."]],
    ["Arranque en pendiente", ["Con el freno de mano puesto, poné primera.", "Acelerá un poco y soltá el embrague hasta el punto de contacto (el auto tira y el motor baja de vueltas).", "Bajá el freno de mano mientras seguís acelerando y soltando el embrague.", "Si se te apaga: freno de pie, freno de mano, punto muerto y empezá de nuevo. Nunca dejes que el auto vaya hacia atrás."]],
    ["Giro en tres maniobras (vuelta en una calle angosta)", ["Solo donde esté permitido y con buena visibilidad.", "Acercate a la derecha, señalizá a la izquierda y avanzá girando todo hasta casi tocar el cordón de enfrente.", "Marcha atrás girando todo a la derecha hasta quedar en diagonal.", "Primera, girá a la izquierda y salí por tu carril. Mirá en cada cambio de sentido."]],
    ["Rotonda", ["Bajá la velocidad al acercarte y cedé el paso a los que ya circulan dentro.", "Circulá por la derecha del anillo, en sentido antihorario.", "Señalizá a la derecha antes de tu salida y salí con precaución.", "Prioridad: el que sale, después el que circula y por último el que ingresa (material de Conducción Consciente)."]],
    ["Doblar en una esquina", ["Señalizá unos 30 m antes y ubicate en el carril del lado al que vas a doblar.", "Bajá la velocidad (en bocacalles, máximo 30 km/h en la ciudad).", "Cedé el paso a los peatones que cruzan la calle a la que entrás.", "No adelantes ni cambies de carril en la esquina."]],
  ];

  const EXAMEN = [
    "Antes de arrancar, hacé el control completo: asiento, espejos, cinturón, freno de mano y punto muerto. El examinador lo mira.",
    "Señalizá todo: salir del estacionamiento, cada giro y cada cambio de carril, aunque no venga nadie.",
    "Mirá los espejos y girá la cabeza para el punto ciego antes de cada maniobra, que se note.",
    "Respetá las velocidades y detenete por completo en el PARE: frenar a medias es una falta.",
    "Mantené las dos manos en el volante (a las 9 y 15) y no lo cruces al girar.",
    "Estacionando: no subas el cordón, no toques los conos y quedá derecho.",
    "Si te equivocás, seguí con calma: un error chico no siempre desaprueba, apurarte para corregirlo sí puede.",
    "Las faltas eliminatorias típicas son pasar un semáforo en rojo o un PARE, no ceder el paso a un peatón, subir a la vereda y chocar un cono o un auto.",
  ];

  const FALLAS = [
    ["Neumáticos", "Profundidad mínima del dibujo de 1,6 mm; presión según el fabricante, medida en frío; también el auxilio."],
    ["Frenos", "El pedal no debe quedar esponjoso ni llegar al piso; líquido de frenos entre MIN y MAX."],
    ["Luces", "Bajas, altas, posición, giro, balizas, freno, marcha atrás y patente. Que funcionen todas."],
    ["Dirección", "Sin juego excesivo en el volante y sin ruidos al girar."],
    ["Limpiaparabrisas y bocina", "Escobillas que limpien bien y bocina que funcione."],
    ["Elementos obligatorios", "Matafuego cargado y sujeto, dos balizas triangulares, y botiquín si se pide."],
  ];

  window.PRACTICO = { TESTIGOS, CHECK, MANIOBRAS, EXAMEN, FALLAS };
})();
