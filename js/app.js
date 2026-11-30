(function () {
  "use strict";

  // ───────── utilidades ─────────
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("r2l:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("r2l:" + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
  };
  const Q = window.PREGUNTAS;
  const TOPICS = window.TOPICS;

  // ───────── tema claro / oscuro ─────────
  const savedTheme = store.get("theme", null);
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $("#themeBtn").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("theme", next);
  });

  // ───────── navegación ─────────
  const views = ["inicio", "temario", "senales", "simulador", "tarjetas", "fuentes"];
  const menuBtn = $("#menuBtn"), nav = $("#mainnav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });

  function route() {
    const hash = location.hash.replace("#", "") || "inicio";
    const [view, sub] = hash.split("/");
    const v = views.includes(view) ? view : "inicio";
    views.forEach((id) => { $("#view-" + id).hidden = id !== v; });
    $$(".mainnav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === v));
    nav.classList.remove("open");
    if (v === "inicio") renderStats();
    if (v === "temario" && sub) {
      const el = document.getElementById("cap-" + sub);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 30);
    } else {
      window.scrollTo(0, 0);
    }
    if (v === "tarjetas") fcRender();
    if (v === "simulador" && !sim) {
      $("#simResult").hidden = true; $("#simRun").hidden = true; $("#simSetup").hidden = false;
      renderLevels();
    }
  }
  window.addEventListener("hashchange", route);

  // ───────── estadísticas de inicio ─────────
  function renderStats() {
    const hist = store.get("history", []);
    const known = store.get("known", []);
    const best = store.get("best", {});
    const lvlNames = { 1: "Básico", 2: "Intermedio", 3: "Avanzado", 4: "Conductor" };
    const bestTxt = Object.keys(best).length
      ? Object.keys(best).sort().map((k) => `${lvlNames[k]}: ${best[k]}%`).join(" · ")
      : "Todavía no hiciste simulacros";
    $("#statsPanel").innerHTML = `
      <h3>Tu progreso</h3>
      <div class="stats-row">
        <div class="stat"><b>${hist.length}</b><span>simulacros hechos</span></div>
        <div class="stat"><b>${known.length} / ${Q.length}</b><span>tarjetas que ya sabés</span></div>
        <div class="stat"><b>${Q.length}</b><span>preguntas en el banco</span></div>
      </div>
      <p class="muted" style="margin-top:10px">Mejores notas: ${bestTxt}</p>`;
  }

  // ───────── temario ─────────
  function renderTemario() {
    const T = window.TEMARIO;
    $("#toc").innerHTML = `<div class="toc-title">Temas</div>` +
      T.map((c, i) => `<a href="#temario/${c.id}" data-cap="${c.id}">${c.icon} ${i + 1}. ${esc(c.title)}</a>`).join("");
    $("#temarioContent").innerHTML = `
      <h1 style="margin-top:0">Temario</h1>
      <p class="lead">Leé cada tema y al final repasá el recuadro <em>Para recordar</em>. Los números resaltados <span class="key">así</span> son los que más se preguntan.</p>` +
      T.map((c, i) => `
      <section class="chapter" id="cap-${c.id}">
        <h2>${c.icon} ${i + 1}. ${esc(c.title)}</h2>
        <p class="src">Fuente: ${esc(c.src)} · <a href="#fuentes">ver fuentes</a></p>
        ${c.html}
        <p style="margin-top:14px"><a class="btn small" href="#tarjetas" data-topic="${c.id}">Repasar este tema con tarjetas →</a></p>
      </section>`).join("");

    // spy de scroll
    const links = $$("#toc a");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = e.target.id.replace("cap-", "");
          links.forEach((a) => a.classList.toggle("active", a.dataset.cap === id));
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".chapter").forEach((s) => obs.observe(s));

    $("#temarioContent").addEventListener("click", (e) => {
      const a = e.target.closest("a[data-topic]");
      if (!a) return;
      const map = { "senales-teoria": "senales" };
      const t = map[a.dataset.topic] || a.dataset.topic;
      $("#fcTopic").value = TOPICS[t] ? t : "all";
      fcBuild();
    });
  }

  // ───────── señales ─────────
  function renderSenales() {
    const S = window.SIGNS;
    const groups = [
      ["Reglamentarias", "Redondas, blancas con borde rojo (excepto PARE y CEDA EL PASO). Prohíben, restringen u obligan: no cumplirlas es una falta.", (s) => s.cat === "Reglamentaria"],
      ["Preventivas", "Rombos amarillos. Advierten la proximidad y la naturaleza de un peligro. Las triangulares blancas con borde rojo indican un peligro mayor.", (s) => s.cat.startsWith("Preventiva")],
      ["Informativas", "Cuadradas o rectangulares, azules o verdes. Informan destinos, distancias y servicios.", (s) => s.cat === "Informativa"],
      ["Transitorias y distintivos", "Las transitorias tienen fondo naranja (obras, desvíos), y se suman conos, vallas, cintas, balizas y banderilleros. Abajo, los carteles de principiante y aprendiz.", (s) => s.cat === "Transitoria" || s.cat === "Distintivo"],
    ];
    let html = groups.map(([title, desc, f]) => `
      <div class="sign-group">
        <h2>${title}</h2>
        <p class="muted">${desc}</p>
        <div class="sign-grid">
          ${Object.keys(S).filter((k) => f(S[k])).map((k) => `<div class="sign">${window.signSVG(k)}<b>${esc(S[k].name)}</b><span>${esc(S[k].desc)}</span></div>`).join("")}
        </div>
      </div>`).join("");

    html += `
      <div class="sign-group">
        <h2>Semáforos</h2>
        <div class="lights">
          <div class="light"><i style="background:#43a047"></i><div><b>Verde</b><br><span class="muted">Avanzar o doblar, salvo a la izquierda en doble mano sin luz de giro. Ceder a los peatones al girar.</span></div></div>
          <div class="light"><i style="background:#fbc02d"></i><div><b>Amarillo</b><br><span class="muted">Detenerse si se estima que no se alcanza a cruzar.</span></div></div>
          <div class="light"><i style="background:#e53935"></i><div><b>Rojo</b><br><span class="muted">Detenerse antes de la línea de PARE o de la senda peatonal.</span></div></div>
          <div class="light"><i style="background:repeating-conic-gradient(#e53935 0 25%, #5a1010 0 50%)"></i><div><b>Rojo intermitente</b><br><span class="muted">Equivale a PARE: detenerse y seguir cuando no haya riesgo.</span></div></div>
          <div class="light"><i style="background:repeating-conic-gradient(#fbc02d 0 25%, #5a4a10 0 50%)"></i><div><b>Amarillo intermitente</b><br><span class="muted">Precaución máxima. No da ni quita prioridad.</span></div></div>
        </div>
      </div>
      <div class="sign-group">
        <h2>Demarcación horizontal</h2>
        <div class="table-wrap"><table>
          <tr><th>Marca</th><th>Significado</th></tr>
          <tr><td>Línea continua</td><td>No se cruza: prohibido cambiar de carril o adelantar.</td></tr>
          <tr><td>Doble línea continua</td><td>Separa sentidos de circulación; en curvas y pendientes, prohibido adelantar.</td></tr>
          <tr><td>Línea discontinua</td><td>Se puede cambiar de carril o adelantar con precaución.</td></tr>
          <tr><td>Línea de detención</td><td>Detenerse antes de ella (PARE, semáforo).</td></tr>
          <tr><td>Senda peatonal (cebra)</td><td>Prioridad del peatón. No detenerse sobre ella.</td></tr>
          <tr><td>Triángulo pintado</td><td>Ceda el paso.</td></tr>
          <tr><td>Flechas</td><td>Sentido obligatorio del carril (por ejemplo, solo giro a la derecha).</td></tr>
          <tr><td>Colores</td><td>Blanco, amarillo y rojo. No se debe circular sobre las marcas.</td></tr>
        </table></div>
      </div>
      <div class="callout"><b>Jerarquía</b><p>Agente de tránsito y transitorias → semáforos → señales verticales → demarcación horizontal.</p></div>`;
    $("#senalesContent").innerHTML = html;
  }

  // ───────── fuentes ─────────
  function renderFuentes() {
    const F = window.FUENTES.slice().sort((a, b) => a.year - b.year);
    const titles = Object.fromEntries(window.TEMARIO.map((c) => [c.id, c.title]));
    const groups = [
      ["all", "Todas", () => true],
      ["normas", "Leyes y decretos", (f) => /Ley|Decreto/.test(f.kind)],
      ["oficial", "Manuales y guías oficiales", (f) => /Manual|Guía|Nota oficial|Página oficial/.test(f.kind)],
      ["estudio", "Material de estudio", (f) => /Material|Sitio/.test(f.kind)],
    ];
    const statusTxt = { vigente: "Vigente", parcial: "Partes desactualizadas", referencia: "Referencia" };
    const statusCls = { vigente: "good", parcial: "warn", referencia: "" };
    let current = "all";
    function draw() {
      const f = groups.find((g) => g[0] === current)[2];
      const list = F.filter(f);
      $("#srcFilters").innerHTML = groups.map(([id, name, fn]) => `<button class="chip ${id === current ? "active" : ""}" data-g="${id}">${name} (${F.filter(fn).length})</button>`).join("");
      $("#srcSummary").textContent = `${list.length} fuentes · ${list.filter((x) => x.status === "vigente").length} vigentes`;
      $("#srcTimeline").innerHTML = list.map((x) => `
        <li class="tl-item ${x.status}">
          <div class="tl-year">${x.year}</div>
          <article class="src-card">
            <div class="tags"><span class="tag">${esc(x.kind)}</span><span class="tag">${esc(x.scope)}</span><span class="tag ${statusCls[x.status]}">${statusTxt[x.status]}</span></div>
            <h3>${esc(x.title)}</h3>
            <p class="issuer">${esc(x.issuer)}</p>
            <p>${esc(x.summary)}</p>
            <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            ${x.note ? `<div class="src-note">⚠️ ${esc(x.note)}</div>` : ""}
            <div class="src-foot">
              <div class="src-used">${x.used.length ? "Se usa en: " + x.used.map((u) => `<a href="#temario/${u}">${esc(titles[u] || u)}</a>`).join("") : "Índice de los materiales de estudio"}</div>
              ${x.url ? `<a class="btn small" href="${x.url}" target="_blank" rel="noopener">Abrir original ↗</a>` : `<span class="muted" style="font-size:.85rem">Citada en el manual</span>`}
            </div>
          </article>
        </li>`).join("");
    }
    $("#srcFilters").addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (b) { current = b.dataset.g; draw(); } });
    draw();
  }

  // ───────── simulador ─────────
  const LEVELS = [
    { id: 1, name: "Básico", n: 10, pass: 70, mix: { 1: 1 }, desc: "Señales principales, semáforos, prioridades simples, cinturón, casco y documentación." },
    { id: 2, name: "Intermedio", n: 20, pass: 75, mix: { 1: 0.3, 2: 0.7 }, desc: "Velocidades urbanas, estacionamiento, adelantamiento, rotondas, luces y demarcación." },
    { id: 3, name: "Avanzado", n: 25, pass: 80, mix: { 2: 0.3, 3: 0.7 }, desc: "Rutas y autopistas, tiempos de reacción, alcoholemia, seguridad activa y pasiva, clases de licencia." },
    { id: 4, name: "Conductor", n: 30, pass: 90, mix: { 3: 0.3, 4: 0.7 }, desc: "El examen más exigente: todas las clases de licencia, renovaciones, cifras del manual y casos de la ciudad." },
  ];
  let sim = null, timerId = null;

  function renderLevels() {
    const best = store.get("best", {});
    $("#levelCards").innerHTML = LEVELS.map((l) => {
      const pool = Q.filter((q) => l.mix[q.level]).length;
      return `
      <button class="level-card" data-level="${l.id}">
        <span class="lvl-num">Nivel ${l.id}</span>
        <h3>${l.name}</h3>
        <p>${l.desc}</p>
        <div class="meta"><span class="tag">${l.n} preguntas</span><span class="tag good">Aprobás con ${l.pass}%</span><span class="tag warn">${l.n} min con temporizador</span></div>
        <div class="best">${best[l.id] != null ? "Tu mejor nota: <b>" + best[l.id] + "%</b>" : "Sin intentos todavía"} · ${pool} preguntas posibles</div>
      </button>`;
    }).join("");
  }
  $("#levelCards").addEventListener("click", (e) => {
    const b = e.target.closest("[data-level]");
    if (b) startSim(LEVELS.find((l) => l.id === +b.dataset.level));
  });
  $("#timerToggle").checked = store.get("timer", false);
  const timerInfo = () => { $("#timerInfo").textContent = $("#timerToggle").checked ? "1 minuto por pregunta. Al llegar a cero se corrige automáticamente." : "Sin límite de tiempo."; };
  timerInfo();
  $("#timerToggle").addEventListener("change", () => { store.set("timer", $("#timerToggle").checked); timerInfo(); });

  function pickQuestions(level) {
    const chosen = [];
    const used = new Set();
    const lvls = Object.keys(level.mix).map(Number).sort((a, b) => b - a);
    lvls.forEach((lv, idx) => {
      const want = idx === lvls.length - 1 ? level.n - chosen.length : Math.round(level.n * level.mix[lv]);
      shuffle(Q.filter((q) => q.level === lv && !used.has(q.id))).slice(0, want).forEach((q) => { chosen.push(q); used.add(q.id); });
    });
    // completar si faltaran
    if (chosen.length < level.n) {
      shuffle(Q.filter((q) => !used.has(q.id) && Math.abs(q.level - level.id) <= 1)).slice(0, level.n - chosen.length).forEach((q) => chosen.push(q));
    }
    return shuffle(chosen);
  }

  function prepare(q) {
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, order, picked: null };
  }

  function startSim(level, customQs) {
    const qs = (customQs || pickQuestions(level)).map(prepare);
    sim = { level, qs, i: 0, start: Date.now(), timed: $("#timerToggle").checked, remaining: qs.length * 60, custom: !!customQs };
    $("#simSetup").hidden = true; $("#simResult").hidden = true; $("#simRun").hidden = false;
    $("#simLevelTag").textContent = customQs ? "Repaso de errores" : `Nivel ${level.id} · ${level.name}`;
    clearInterval(timerId);
    $("#simTimer").hidden = !sim.timed;
    if (sim.timed) { tick(); timerId = setInterval(tick, 1000); }
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function tick() {
    const m = Math.floor(sim.remaining / 60), s = sim.remaining % 60;
    const el = $("#simTimer");
    el.textContent = `⏱ ${m}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("low", sim.remaining <= 60);
    if (sim.remaining <= 0) { clearInterval(timerId); finishSim(true); return; }
    sim.remaining--;
  }

  function renderQuestion() {
    const q = sim.qs[sim.i];
    const L = "ABCD";
    $("#simCounter").textContent = `Pregunta ${sim.i + 1} de ${sim.qs.length}`;
    $("#simProgress").style.width = `${(sim.qs.filter((x) => x.picked !== null).length / sim.qs.length) * 100}%`;
    $("#questionCard").innerHTML = `
      <div class="q-topic">${esc(TOPICS[q.topic] || q.topic)}</div>
      <h2>${esc(q.q)}</h2>
      ${q.sign ? `<div class="q-sign">${window.signSVG(q.sign, "Señal de la pregunta")}</div>` : ""}
      <div class="opts">
        ${q.order.map((oi, k) => `<button class="opt ${q.picked === oi ? "selected" : ""}" data-oi="${oi}"><span class="letter">${L[k]}</span><span>${esc(q.options[oi])}</span></button>`).join("")}
      </div>`;
    $("#prevQ").disabled = sim.i === 0;
    $("#nextQ").textContent = sim.i === sim.qs.length - 1 ? "Revisar" : "Siguiente →";
    $("#qDots").innerHTML = sim.qs.map((x, k) => `<button class="dot ${x.picked !== null ? "answered" : ""} ${k === sim.i ? "current" : ""}" data-k="${k}" aria-label="Ir a la pregunta ${k + 1}">${k + 1}</button>`).join("");
  }
  $("#questionCard").addEventListener("click", (e) => {
    const b = e.target.closest(".opt");
    if (!b) return;
    sim.qs[sim.i].picked = +b.dataset.oi;
    renderQuestion();
    if (sim.i < sim.qs.length - 1) setTimeout(() => { sim.i++; renderQuestion(); }, 260);
  });
  $("#prevQ").addEventListener("click", () => { if (sim.i > 0) { sim.i--; renderQuestion(); } });
  $("#nextQ").addEventListener("click", () => {
    if (sim.i < sim.qs.length - 1) { sim.i++; renderQuestion(); }
    else { const first = sim.qs.findIndex((x) => x.picked === null); if (first >= 0) { sim.i = first; renderQuestion(); } }
  });
  $("#qDots").addEventListener("click", (e) => { const d = e.target.closest(".dot"); if (d) { sim.i = +d.dataset.k; renderQuestion(); } });
  $("#finishBtn").addEventListener("click", () => {
    const blank = sim.qs.filter((x) => x.picked === null).length;
    if (blank && !confirmInline(blank)) return;
    finishSim(false);
  });
  // confirmación sin diálogos del navegador
  function confirmInline(blank) {
    const btn = $("#finishBtn");
    if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = "Terminar y corregir"; return true; }
    btn.dataset.armed = "1";
    btn.textContent = `Te faltan ${blank} sin responder (cuentan como mal). Tocá de nuevo para corregir`;
    setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = "Terminar y corregir"; } }, 5000);
    return false;
  }
  $("#simQuit").addEventListener("click", () => {
    clearInterval(timerId);
    sim = null;
    $("#simRun").hidden = true; $("#simSetup").hidden = false;
    renderLevels();
  });

  function finishSim(timeout) {
    clearInterval(timerId);
    const qs = sim.qs;
    const ok = qs.filter((q) => q.picked === q.answer);
    const wrong = qs.filter((q) => q.picked !== q.answer);
    const pct = Math.round((ok.length / qs.length) * 100);
    const lvl = sim.level;
    const pass = pct >= lvl.pass;
    const mins = Math.round((Date.now() - sim.start) / 60000);

    if (!sim.custom) {
      const hist = store.get("history", []);
      hist.push({ level: lvl.id, pct, date: new Date().toISOString() });
      store.set("history", hist.slice(-100));
      const best = store.get("best", {});
      if (best[lvl.id] == null || pct > best[lvl.id]) best[lvl.id] = pct;
      store.set("best", best);
    }
    // errores frecuentes para tarjetas
    const missed = new Set(store.get("missed", []));
    wrong.forEach((q) => missed.add(q.id));
    ok.forEach((q) => missed.delete(q.id));
    store.set("missed", [...missed]);

    // desglose por tema
    const byTopic = {};
    qs.forEach((q) => { const t = byTopic[q.topic] || (byTopic[q.topic] = { ok: 0, n: 0 }); t.n++; if (q.picked === q.answer) t.ok++; });
    const topicRows = Object.entries(byTopic).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, v]) => `
      <div class="row"><span>${esc(TOPICS[t] || t)}</span><div class="bar"><i style="width:${(v.ok / v.n) * 100}%"></i></div><span class="muted">${v.ok}/${v.n}</span></div>`).join("");

    const item = (q, n, isOk) => `
      <details class="${isOk ? "ok" : ""}">
        <summary><span>${n}. ${esc(q.q)}</span></summary>
        <div class="rv-body">
          ${q.sign ? `<div class="q-sign">${window.signSVG(q.sign)}</div>` : ""}
          ${isOk ? "" : `<div class="rv-ans yours">✗ Tu respuesta: ${q.picked === null ? "<em>sin responder</em>" : esc(q.options[q.picked])}</div>`}
          <div class="rv-ans correct">✓ Respuesta correcta: <b>${esc(q.options[q.answer])}</b></div>
          <div class="rv-why"><b>Por qué:</b> ${esc(q.why)}</div>
          <div class="rv-src">Fuente: ${esc(q.source)} · Tema: ${esc(TOPICS[q.topic] || q.topic)}</div>
        </div>
      </details>`;

    $("#simResult").innerHTML = `
      <div class="result-hero ${pass ? "pass" : "fail"}">
        <div class="score">${pct}%</div>
        <h2>${pass ? "¡Aprobado! 🎉" : "Todavía no. ¡Seguí practicando!"}</h2>
        <p>${ok.length} correctas de ${qs.length} · necesitabas ${lvl.pass}% · ${sim.custom ? "repaso de errores" : "nivel " + lvl.name}${timeout ? " · se terminó el tiempo" : ""} · ${mins} min</p>
        <div class="result-actions">
          ${wrong.length ? `<button class="btn primary" id="retryWrong">Practicar mis ${wrong.length} errores</button>` : ""}
          <button class="btn" id="retrySame">Otro intento en este nivel</button>
          <button class="btn ghost" id="backLevels">Elegir otro nivel</button>
        </div>
      </div>
      <div class="panel topic-break"><h3>Cómo te fue por tema</h3>${topicRows}</div>
      <div class="review">
        ${wrong.length ? `<h2>Respuestas incorrectas (${wrong.length})</h2><p class="muted">Tocá cada pregunta para ver la respuesta correcta y por qué.</p>${wrong.map((q, k) => item(q, k + 1, false)).join("")}` : `<div class="panel"><b>¡Sin errores!</b> Respondiste todo bien.</div>`}
        ${ok.length ? `<h2>Respuestas correctas (${ok.length})</h2>${ok.map((q, k) => item(q, k + 1, true)).join("")}` : ""}
      </div>`;
    $("#simRun").hidden = true; $("#simResult").hidden = false;
    const retryWrong = $("#retryWrong");
    if (retryWrong) retryWrong.addEventListener("click", () => startSim({ ...lvl, name: "Repaso", n: wrong.length }, wrong.map((q) => Q.find((x) => x.id === q.id))));
    $("#retrySame").addEventListener("click", () => startSim(LEVELS.find((l) => l.id === lvl.id) || lvl));
    $("#backLevels").addEventListener("click", () => { $("#simResult").hidden = true; $("#simSetup").hidden = false; renderLevels(); });
    window.scrollTo(0, 0);
    sim = null;
  }

  // ───────── tarjetas ─────────
  let fc = { list: [], i: 0 };
  const fcTopic = $("#fcTopic"), fcMode = $("#fcMode"), card = $("#flashcard");
  fcTopic.innerHTML = `<option value="all">Todos los temas</option><option value="missed">Mis errores del simulador</option>` +
    Object.entries(TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");

  function fcBuild() {
    const known = new Set(store.get("known", []));
    const missed = new Set(store.get("missed", []));
    let list = Q;
    if (fcTopic.value === "missed") list = list.filter((q) => missed.has(q.id));
    else if (fcTopic.value !== "all") list = list.filter((q) => q.topic === fcTopic.value);
    if (fcMode.value === "pending") list = list.filter((q) => !known.has(q.id));
    fc = { list: list.slice().sort((a, b) => a.level - b.level || a.id - b.id), i: 0 };
    fcRender();
  }
  function fcRender() {
    const known = new Set(store.get("known", []));
    const wasFlipped = card.classList.contains("flipped");
    card.classList.remove("flipped");
    const total = fc.list.length;
    if (!total) {
      $("#fcFront").innerHTML = fcTopic.value === "missed" ? "No tenés errores guardados. Hacé un simulacro primero." : "¡No quedan tarjetas pendientes en este tema! 🎉";
      $("#fcBack").textContent = ""; $("#fcExtra").textContent = ""; $("#fcFrontTopic").textContent = ""; $("#fcBackTopic").textContent = "";
      $("#fcCount").textContent = "0 / 0";
    } else {
      const q = fc.list[fc.i];
      const t = TOPICS[q.topic] || q.topic;
      $("#fcFrontTopic").textContent = `${t} · nivel ${q.level}${known.has(q.id) ? " · ✓ la sabés" : ""}`;
      $("#fcBackTopic").textContent = t;
      // esperar a que gire antes de cambiar el reverso
      setTimeout(() => {
        $("#fcBack").textContent = q.options[q.answer];
        $("#fcExtra").textContent = q.why;
      }, wasFlipped ? 320 : 0);
      $("#fcFront").innerHTML = (q.sign ? window.signSVG(q.sign) : "") + esc(q.q);
      $("#fcCount").textContent = `${fc.i + 1} / ${total}`;
    }
    $("#fcProgress").textContent = `Ya sabés ${known.size} de ${Q.length} tarjetas.`;
  }
  const flip = () => card.classList.toggle("flipped");
  const move = (d) => { if (!fc.list.length) return; fc.i = (fc.i + d + fc.list.length) % fc.list.length; fcRender(); };
  card.addEventListener("click", flip);
  $("#fcPrev").addEventListener("click", () => move(-1));
  $("#fcNext").addEventListener("click", () => move(1));
  $("#fcShuffle").addEventListener("click", () => { fc.list = shuffle(fc.list); fc.i = 0; fcRender(); });
  fcTopic.addEventListener("change", fcBuild);
  fcMode.addEventListener("change", fcBuild);
  function mark(knownFlag) {
    if (!fc.list.length) return;
    const q = fc.list[fc.i];
    const known = new Set(store.get("known", []));
    knownFlag ? known.add(q.id) : known.delete(q.id);
    store.set("known", [...known]);
    if (knownFlag && fcMode.value === "pending") {
      fc.list.splice(fc.i, 1);
      if (fc.i >= fc.list.length) fc.i = 0;
      fcRender();
    } else move(1);
  }
  $("#fcKnow").addEventListener("click", () => mark(true));
  $("#fcDunno").addEventListener("click", () => mark(false));
  $("#fcReset").addEventListener("click", () => {
    const b = $("#fcReset");
    if (!b.dataset.armed) { b.dataset.armed = "1"; b.textContent = "¿Seguro? Tocá otra vez"; setTimeout(() => { delete b.dataset.armed; b.textContent = "Reiniciar progreso"; }, 4000); return; }
    delete b.dataset.armed; b.textContent = "Reiniciar progreso";
    store.set("known", []); fcBuild();
  });
  document.addEventListener("keydown", (e) => {
    if ($("#view-tarjetas").hidden || /SELECT|INPUT/.test(document.activeElement.tagName)) return;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
    else if (e.key === "ArrowRight") move(1);
    else if (e.key === "ArrowLeft") move(-1);
  });

  // ───────── inicio ─────────
  renderTemario();
  renderSenales();
  renderFuentes();
  renderLevels();
  fcBuild();
  route();
})();
