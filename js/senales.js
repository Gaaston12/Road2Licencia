/* Biblioteca de señales dibujadas en SVG (viewBox 0 0 100 100).
   Son representaciones simplificadas para estudiar la forma, el color y el significado. */
(function () {
  const ring = (inner) => `<circle cx="50" cy="50" r="46" fill="#fff" stroke="#c62828" stroke-width="9"/>${inner}`;
  const bar = `<line x1="20" y1="20" x2="80" y2="80" stroke="#c62828" stroke-width="9" stroke-linecap="round"/>`;
  const rombo = (inner, fill = "#f9c80e") => `<rect x="17" y="17" width="66" height="66" rx="6" transform="rotate(45 50 50)" fill="${fill}" stroke="#111" stroke-width="3"/>${inner}`;
  const tri = (inner) => `<polygon points="50,6 96,88 4,88" fill="#fff" stroke="#c62828" stroke-width="8" stroke-linejoin="round"/>${inner}`;
  const blue = (inner, fill = "#1554a5") => `<rect x="6" y="6" width="88" height="88" rx="8" fill="${fill}" stroke="#fff" stroke-width="3"/>${inner}`;
  const car = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="0" y="6" width="22" height="9" rx="3" fill="${c}"/><rect x="4" y="0" width="13" height="8" rx="3" fill="${c}"/><circle cx="5" cy="16" r="3" fill="${c}"/><circle cx="17" cy="16" r="3" fill="${c}"/></g>`;
  const T = (txt, y, size, fill = "#111", weight = 800) => `<text x="50" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="middle">${txt}</text>`;

  const S = {
    pare: { cat: "Reglamentaria", name: "PARE", desc: "Detención total obligatoria. Se pierde la prioridad de paso.",
      svg: `<polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="#c62828" stroke="#fff" stroke-width="4"/>${T("PARE", 61, 27, "#fff")}` },
    ceda: { cat: "Reglamentaria", name: "Ceda el paso", desc: "Triángulo invertido: hay que ceder el paso a los vehículos de la vía transversal.",
      svg: `<polygon points="4,10 96,10 50,94" fill="#fff" stroke="#c62828" stroke-width="9" stroke-linejoin="round"/>${T("CEDA EL", 34, 11)}${T("PASO", 47, 11)}` },
    velmax: { cat: "Reglamentaria", name: "Velocidad máxima", desc: "No se puede superar la velocidad indicada (en km/h).",
      svg: ring(T("60", 64, 38)) },
    velmin: { cat: "Reglamentaria", name: "Velocidad mínima", desc: "No se puede circular por debajo de la velocidad indicada.",
      svg: ring(T("30", 58, 34) + `<line x1="28" y1="68" x2="72" y2="68" stroke="#111" stroke-width="5"/>${T("MIN", 82, 12)}`) },
    noadelantar: { cat: "Reglamentaria", name: "Prohibido adelantar", desc: "Prohibido sobrepasar a otro vehículo.",
      svg: ring(car(22, 40, "#c62828") + car(54, 40, "#111")) },
    noestacionar: { cat: "Reglamentaria", name: "Prohibido estacionar", desc: "No se puede estacionar (sí detenerse brevemente para ascenso o descenso).",
      svg: ring(T("E", 66, 46) + bar) },
    nogiroU: { cat: "Reglamentaria", name: "Prohibido girar en U", desc: "Prohibido dar la vuelta en U.",
      svg: ring(`<path d="M62 74 V42 a12 12 0 0 0 -24 0 V60" fill="none" stroke="#111" stroke-width="7"/><polygon points="28,58 48,58 38,74" fill="#111"/>` + bar) },
    nogiroizq: { cat: "Reglamentaria", name: "Prohibido girar a la izquierda", desc: "No se puede doblar a la izquierda.",
      svg: ring(`<path d="M60 76 V48 H38" fill="none" stroke="#111" stroke-width="7"/><polygon points="40,36 40,60 24,48" fill="#111"/>` + bar) },
    contramano: { cat: "Reglamentaria", name: "Contramano", desc: "Prohibido circular en ese sentido.",
      svg: ring(`<line x1="50" y1="78" x2="50" y2="34" stroke="#111" stroke-width="8"/><polygon points="36,38 64,38 50,20" fill="#111"/>` + bar) },
    noautos: { cat: "Reglamentaria", name: "Prohibido circular automóviles", desc: "Prohibida la circulación de automóviles por esa vía.",
      svg: ring(`<g transform="translate(24 30) scale(2.3)">${car(0, 0, "#111")}</g>` + bar) },
    nocamiones: { cat: "Reglamentaria", name: "Prohibido circular camiones", desc: "Prohibida la circulación de camiones.",
      svg: ring(`<rect x="22" y="38" width="36" height="22" fill="#111"/><rect x="58" y="44" width="16" height="16" fill="#111"/><circle cx="32" cy="64" r="5" fill="#111"/><circle cx="66" cy="64" r="5" fill="#111"/>` + bar) },
    nobocina: { cat: "Reglamentaria", name: "Prohibido usar bocina", desc: "No se puede tocar bocina en esa zona.",
      svg: ring(`<polygon points="24,44 38,44 62,28 62,72 38,56 24,56" fill="#111"/>` + bar) },
    curva: { cat: "Preventiva", name: "Curva peligrosa", desc: "Advierte una curva adelante: reducir la velocidad antes de entrar.",
      svg: rombo(`<path d="M42 72 V54 q0 -12 12 -16 l4 -2" fill="none" stroke="#111" stroke-width="7"/><polygon points="54,26 68,34 54,44" fill="#111"/>`) },
    peatones: { cat: "Preventiva", name: "Cruce de peatones", desc: "Zona de cruce peatonal adelante: extremar la precaución.",
      svg: rombo(`<circle cx="50" cy="30" r="6" fill="#111"/><path d="M50 37 L46 56 L38 72 M46 56 L56 72 M48 42 L38 52 M50 42 L62 50" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/>`) },
    escuela: { cat: "Preventiva", name: "Zona escolar", desc: "Proximidad de escuela: velocidad precautoria y atención a niños.",
      svg: rombo(`<circle cx="40" cy="34" r="5" fill="#111"/><circle cx="60" cy="38" r="4" fill="#111"/><path d="M40 40 v18 l-6 12 M40 58 l6 12 M60 43 v14 l-5 10 M60 57 l5 10 M40 46 h20" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>`) },
    resbaladiza: { cat: "Preventiva", name: "Calzada resbaladiza", desc: "Peligro de derrape: bajar la velocidad y evitar frenadas bruscas.",
      svg: rombo(`<g transform="translate(36 30) scale(1.3)">${car(0, 0, "#111")}</g><path d="M34 66 q4 -6 8 0 t8 0 M52 72 q4 -6 8 0 t8 0" stroke="#111" stroke-width="3" fill="none"/>`) },
    semaforoAdelante: { cat: "Preventiva", name: "Semáforo adelante", desc: "Advierte la proximidad de un semáforo.",
      svg: rombo(`<rect x="41" y="24" width="18" height="52" rx="5" fill="#111"/><circle cx="50" cy="33" r="5" fill="#e53935"/><circle cx="50" cy="50" r="5" fill="#fbc02d"/><circle cx="50" cy="67" r="5" fill="#43a047"/>`) },
    cruce: { cat: "Preventiva", name: "Cruce de caminos", desc: "Intersección adelante: atención a la prioridad.",
      svg: rombo(`<path d="M50 24 V76 M24 50 H76" stroke="#111" stroke-width="9"/>`) },
    pasoNivel: { cat: "Preventiva", name: "Paso a nivel sin barrera", desc: "Cruce ferroviario adelante: detenerse, mirar y escuchar.",
      svg: rombo(`<rect x="28" y="44" width="44" height="14" fill="#111"/><rect x="34" y="36" width="20" height="10" fill="#111"/><circle cx="36" cy="62" r="4" fill="#111"/><circle cx="64" cy="62" r="4" fill="#111"/>`) },
    peligro: { cat: "Preventiva (peligro)", name: "Peligro", desc: "Triangular blanca de borde rojo: advierte un peligro de mayor riesgo.",
      svg: tri(`<rect x="45" y="34" width="10" height="30" rx="3" fill="#111"/><circle cx="50" cy="75" r="5.5" fill="#111"/>`) },
    sanAndres: { cat: "Preventiva (peligro)", name: "Cruz de San Andrés", desc: "Indica el lugar exacto del cruce ferroviario.",
      svg: `<g transform="rotate(45 50 50)"><rect x="42" y="2" width="16" height="96" fill="#fff" stroke="#c62828" stroke-width="4"/></g><g transform="rotate(-45 50 50)"><rect x="42" y="2" width="16" height="96" fill="#fff" stroke="#c62828" stroke-width="4"/></g>` },
    sanitario: { cat: "Informativa", name: "Puesto sanitario", desc: "Servicio de atención médica / primeros auxilios.",
      svg: blue(`<rect x="24" y="24" width="52" height="52" fill="#fff"/><path d="M50 32 V68 M32 50 H68" stroke="#c62828" stroke-width="11"/>`) },
    estacionamiento: { cat: "Informativa", name: "Estacionamiento permitido", desc: "Lugar habilitado para estacionar.",
      svg: blue(T("E", 70, 58, "#fff")) },
    autopista: { cat: "Informativa", name: "Comienzo de autopista", desc: "Desde aquí rigen las normas de autopista.",
      svg: blue(`<path d="M30 80 L44 26 M70 80 L56 26" stroke="#fff" stroke-width="6"/><path d="M50 30 V40 M50 50 V60 M50 70 V80" stroke="#fff" stroke-width="4"/><rect x="24" y="42" width="52" height="7" fill="#fff"/>`, "#1b7f3b") },
    servicio: { cat: "Informativa", name: "Estación de servicio", desc: "Combustible adelante.",
      svg: blue(`<rect x="30" y="24" width="28" height="52" rx="3" fill="#fff"/><rect x="35" y="30" width="18" height="14" fill="#1554a5"/><path d="M58 40 h8 v26 a4 4 0 0 0 8 0 V44" stroke="#fff" stroke-width="5" fill="none"/>`) },
    obras: { cat: "Transitoria", name: "Hombres trabajando / obras", desc: "Transitorias: fondo naranja. Advierten obras o desvíos temporales.",
      svg: rombo(T("OBRAS", 56, 15), "#f57c00") },
    principiante: { cat: "Distintivo", name: "PRINCIPIANTE", desc: "Letrero verde con letras blancas para licencias de menores principiantes (parabrisas y luneta).",
      svg: `<rect x="2" y="30" width="96" height="40" rx="5" fill="#1b7f3b"/>${T("PRINCIPIANTE", 55, 12.5, "#fff")}` },
    aprendiz: { cat: "Distintivo", name: "Aprendiz", desc: "Letra A blanca sobre fondo azul: vehículo con aprendiz al volante y tutor.",
      svg: blue(T("A", 72, 64, "#fff")) },
  };

  window.SIGNS = S;
  window.signSVG = function (id, title) {
    const s = S[id];
    if (!s) return "";
    return `<svg viewBox="0 0 100 100" role="img" aria-label="${title || s.name}">${s.svg}</svg>`;
  };
})();
