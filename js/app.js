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
  const views = ["inicio", "temario", "edecom", "senales", "practico", "simulador", "tarjetas", "fuentes"];
  const menuBtn = $("#menuBtn"), nav = $("#mainnav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });

  function route() {
    let hash = location.hash.replace("#", "") || "inicio";
    if (hash.startsWith("importar=")) { pendingImport(hash.slice(9)); hash = "inicio"; history.replaceState(null, "", "#inicio"); }
    const [view, sub, part] = hash.split("/");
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
    if (v !== "edecom" || sub !== "examen") placeSim(false);
    if (v === "simulador" && sim && sim.level.ed) {   // hay un examen de Edecom abierto: sigue en su pestaña
      $("#simRun").hidden = true; $("#simResult").hidden = true; $("#simSetup").hidden = false;
      renderLevels();
    }
    if (v === "simulador" && sim && !sim.level.ed) { $("#simSetup").hidden = true; $("#simResult").hidden = true; $("#simRun").hidden = false; }
    if (v === "edecom") { window.scrollTo({ top: 0, behavior: "instant" }); renderEdecom(sub, part); }
    if (v === "tarjetas") fcRender();
    if (v === "simulador" && !sim) {
      $("#simResult").hidden = true; $("#simRun").hidden = true; $("#simSetup").hidden = false;
      renderLevels();
    }
  }
  window.addEventListener("hashchange", route);

  // ───────── estadísticas por pregunta (repaso inteligente) ─────────
  // qstats: { id: [aciertos, intentos, última vez (ms)] }
  function recordAnswer(id, ok) {
    const st = store.get("qstats", {});
    const r = st[id] || [0, 0, 0];
    st[id] = [r[0] + (ok ? 1 : 0), r[1] + 1, Date.now()];
    store.set("qstats", st);
  }
  function weightOf(q, st) {
    const r = st[q.id];
    if (!r || !r[1]) return 1.5;               // nunca vista: un poco más de chance
    const err = 1 - r[0] / r[1];
    return 0.6 + 4 * err;                       // las falladas pesan hasta 4,6 veces más
  }
  function weightedPick(list, n, smart) {
    if (!smart) return shuffle(list).slice(0, n);
    const st = store.get("qstats", {});
    return list.map((q) => ({ q, k: Math.pow(Math.random(), 1 / weightOf(q, st)) }))
      .sort((a, b) => b.k - a.k).slice(0, n).map((x) => x.q);
  }
  function weakList() {
    const st = store.get("qstats", {});
    const missed = new Set(store.get("missed", []));
    return Q.filter((q) => (st[q.id] && st[q.id][0] < st[q.id][1]) || missed.has(q.id))
      .map((q) => { const r = st[q.id] || [0, 1]; return { q, e: 1 - r[0] / r[1], n: r[1] }; })
      .sort((a, b) => b.e - a.e || b.n - a.n).map((x) => x.q);
  }

  // ───────── estadísticas de inicio ─────────
  function evolutionChart(hist) {
    const pts = hist.slice(-20);
    if (pts.length < 2) return `<p class="muted">Cuando hagas 2 simulacros o más, acá vas a ver cómo evolucionan tus notas.</p>`;
    const W = Math.max(300, Math.min(900, ($("#statsPanel").clientWidth || 640) - 40)), H = 200, L = 38, R = 12, T = 14, B = 26;
    const x = (i) => L + (i * (W - L - R)) / (pts.length - 1);
    const y = (v) => T + ((100 - v) * (H - T - B)) / 100;
    const lv = { 1: "Básico", 2: "Intermedio", 3: "Avanzado", 4: "Conductor" };
    const grid = [0, 50, 100].map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="ch-grid"/><text x="${L - 6}" y="${y(v) + 4}" class="ch-axis" text-anchor="end">${v}%</text>`).join("");
    const pass = `<line x1="${L}" x2="${W - R}" y1="${y(90)}" y2="${y(90)}" class="ch-pass"/><text x="${L + 6}" y="${y(90) - 5}" class="ch-axis">aprobar: 90%</text>`;
    const line = `<polyline class="ch-line" points="${pts.map((p, i) => `${x(i)},${y(p.pct)}`).join(" ")}"/>`;
    const dots = pts.map((p, i) => {
      const d = new Date(p.date);
      const tip = `${lv[p.level]}: ${p.pct}% · ${d.toLocaleDateString("es-AR", { day: "numeric", month: "short" })}`;
      return `<g class="ch-pt"><circle cx="${x(i)}" cy="${y(p.pct)}" r="14" class="ch-hit"><title>${tip}</title></circle><circle cx="${x(i)}" cy="${y(p.pct)}" r="4.5" class="ch-dot"/></g>`;
    }).join("");
    const first = new Date(pts[0].date).toLocaleDateString("es-AR", { day: "numeric", month: "short" });
    const last = new Date(pts[pts.length - 1].date).toLocaleDateString("es-AR", { day: "numeric", month: "short" });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Notas de los últimos ${pts.length} simulacros">${grid}${pass}${line}${dots}
      <text x="${L}" y="${H - 6}" class="ch-axis">${first}</text><text x="${W - R}" y="${H - 6}" class="ch-axis" text-anchor="end">${last}</text></svg>
      <p class="muted small-note">Últimos ${pts.length} simulacros (sin contar los de práctica). La línea punteada es el 90% que conviene superar. Tocá un punto para ver el detalle.</p>`;
  }
  function renderStats() {
    const hist = store.get("history", []);
    const known = store.get("known", []);
    const best = store.get("best", {});
    const st = store.get("qstats", {});
    const lvlNames = { 1: "Básico", 2: "Intermedio", 3: "Avanzado", 4: "Conductor" };
    const bestTxt = Object.keys(best).length
      ? Object.keys(best).sort().map((k) => `${lvlNames[k]}: ${best[k]}%`).join(" · ")
      : "Todavía no hiciste simulacros";
    const seen = Q.filter((q) => st[q.id] && st[q.id][1]);
    const byTopic = {};
    seen.forEach((q) => { const t = byTopic[q.topic] || (byTopic[q.topic] = { ok: 0, n: 0 }); t.ok += st[q.id][0]; t.n += st[q.id][1]; });
    const topicRows = Object.entries(byTopic).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, v]) => {
      const pct = Math.round((v.ok / v.n) * 100);
      return `<div class="row"><span>${esc(TOPICS[t] || t)}</span><div class="bar"><i style="width:${pct}%"></i></div><span class="muted">${pct}%</span></div>`;
    }).join("");
    const weak = weakList().length;
    $("#statsPanel").innerHTML = `
      <h3>Tu progreso</h3>
      <div class="stats-row">
        <div class="stat"><b>${hist.length}</b><span>simulacros hechos</span></div>
        <div class="stat"><b>${seen.length} / ${Q.length}</b><span>preguntas que ya viste</span></div>
        <div class="stat"><b>${known.length}</b><span>tarjetas que ya sabés</span></div>
      </div>
      <p class="muted" style="margin-top:10px">Mejores notas: ${bestTxt}</p>
      <h4 class="sub-h">Evolución</h4>
      ${evolutionChart(hist)}
      ${topicRows ? `<h4 class="sub-h">Aciertos por tema</h4><div class="topic-break">${topicRows}</div>` : ""}
      ${weak ? `<p style="margin-top:12px"><a class="btn small primary" href="#tarjetas" id="goWeak">Repasar las ${weak} que más me cuestan →</a></p>` : ""}`;
    const gw = $("#goWeak");
    if (gw) gw.addEventListener("click", () => { $("#fcTopic").value = "smart"; fcBuild(); });
    renderSync();
  }

  // ───────── pasar el progreso a otro dispositivo ─────────
  const SYNC_KEYS = { h: "history", b: "best", k: "known", m: "missed", s: "qstats", e: "edhist", r: "edread" };
  const b64u = {
    enc(bytes) { let bin = ""; bytes.forEach((b) => { bin += String.fromCharCode(b); }); return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); },
    dec(str) { str = str.replace(/-/g, "+").replace(/_/g, "/"); while (str.length % 4) str += "="; const bin = atob(str); return Uint8Array.from(bin, (c) => c.charCodeAt(0)); },
  };
  async function streamBytes(bytes, Stream, mode) {
    const out = new Blob([bytes]).stream().pipeThrough(new Stream(mode));
    return new Uint8Array(await new Response(out).arrayBuffer());
  }
  async function exportCode() {
    const data = { v: 1 };
    Object.entries(SYNC_KEYS).forEach(([short, key]) => { data[short] = store.get(key, key === "best" || key === "qstats" ? {} : []); });
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    if (window.CompressionStream) {
      try { return "z" + b64u.enc(await streamBytes(bytes, CompressionStream, "deflate-raw")); } catch (e) { /* sin compresión */ }
    }
    return "j" + b64u.enc(bytes);
  }
  async function parseCode(code) {
    code = decodeURIComponent(code.trim().replace(/^.*#importar=/, ""));
    let bytes = b64u.dec(code.slice(1));
    if (code[0] === "z") bytes = await streamBytes(bytes, DecompressionStream, "deflate-raw");
    else if (code[0] !== "j") throw new Error("formato");
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (data.v !== 1) throw new Error("versión");
    return data;
  }
  function mergeProgress(d) {
    const hist = store.get("history", []);
    const dates = new Set(hist.map((x) => x.date));
    (d.h || []).forEach((x) => { if (!dates.has(x.date)) hist.push(x); });
    hist.sort((a, b) => a.date.localeCompare(b.date));
    store.set("history", hist.slice(-100));
    const ed = store.get("edhist", []), edDates = new Set(ed.map((x) => x.date));
    store.set("edhist", ed.concat((d.e || []).filter((x) => !edDates.has(x.date))).sort((a, b) => a.date.localeCompare(b.date)).slice(-100));
    store.set("edread", [...new Set(store.get("edread", []).concat(d.r || []))]);
    const best = store.get("best", {});
    Object.entries(d.b || {}).forEach(([k, v]) => { if (best[k] == null || v > best[k]) best[k] = v; });
    store.set("best", best);
    store.set("known", [...new Set(store.get("known", []).concat(d.k || []))]);
    store.set("missed", [...new Set(store.get("missed", []).concat(d.m || []))]);
    const st = store.get("qstats", {});
    Object.entries(d.s || {}).forEach(([id, r]) => {
      const a = st[id];
      // se queda con el registro que tenga más intentos (unir dos veces no duplica)
      if (!a || r[1] > a[1] || (r[1] === a[1] && r[2] > a[2])) st[id] = r;
    });
    store.set("qstats", st);
  }
  function renderSync(msg) {
    const el = $("#syncPanel");
    if (!el) return;
    el.innerHTML = `
      <h3>Pasar tu progreso a otro dispositivo</h3>
      <p class="muted">Tu progreso se guarda en este navegador. Para seguir en el celu (o en la compu), copiá el enlace y abrilo en el otro dispositivo. Se une con lo que ya tengas allá, no se pisa.</p>
      <div class="sync-actions">
        <button class="btn small primary" id="syncLink">Copiar enlace</button>
        <button class="btn small" id="syncCode">Copiar código</button>
      </div>
      <details class="sync-import"><summary>Tengo un código de otro dispositivo</summary>
        <textarea id="syncInput" rows="3" placeholder="Pegá acá el código o el enlace"></textarea>
        <button class="btn small" id="syncDo">Unir con este dispositivo</button>
      </details>
      <p class="sync-msg" id="syncMsg">${msg || ""}</p>`;
    const say = (t) => { $("#syncMsg").textContent = t; };
    async function copy(text, ok) {
      try { await navigator.clipboard.writeText(text); say(ok); }
      catch (e) { $("#syncInput").value = text; el.querySelector("details").open = true; say("No se pudo copiar solo: seleccioná el texto del recuadro y copialo."); }
    }
    $("#syncLink").addEventListener("click", async () => copy(location.origin + location.pathname + "#importar=" + (await exportCode()), "Enlace copiado. Mandátelo (por WhatsApp o mail) y abrilo en el otro dispositivo."));
    $("#syncCode").addEventListener("click", async () => copy(await exportCode(), "Código copiado. Pegalo en el otro dispositivo, en «Tengo un código»."));
    $("#syncDo").addEventListener("click", async () => {
      try { mergeProgress(await parseCode($("#syncInput").value)); renderStats(); renderSync("✓ Listo, se unió el progreso."); }
      catch (e) { say("Ese código no es válido. Copialo completo y probá de nuevo."); }
    });
  }
  async function pendingImport(code) {
    let d;
    try { d = await parseCode(code); } catch (e) { renderSync("El enlace de progreso no es válido o está incompleto."); return; }
    const el = $("#importBanner");
    el.hidden = false;
    el.innerHTML = `<h3>Progreso de otro dispositivo</h3>
      <p>Trae ${(d.h || []).length + (d.e || []).length} simulacros, ${(d.k || []).length} tarjetas sabidas y ${Object.keys(d.s || {}).length} preguntas respondidas. Se va a unir con lo que tengas en este dispositivo.</p>
      <div class="sync-actions"><button class="btn small primary" id="impYes">Unir</button><button class="btn small ghost" id="impNo">Cancelar</button></div>`;
    $("#impYes").addEventListener("click", () => { mergeProgress(d); el.hidden = true; renderStats(); renderLevels(); fcBuild(); renderSync("✓ Listo, se unió el progreso."); });
    $("#impNo").addEventListener("click", () => { el.hidden = true; });
    window.scrollTo(0, 0);
  }

  // ───────── temario ─────────
  function renderTemario() {
    const T = window.TEMARIO;
    $("#toc").innerHTML = `<div class="toc-title">Temas</div>` +
      T.map((c, i) => `<a href="#temario/${c.id}" data-cap="${c.id}">${c.icon} ${i + 1}. ${esc(c.title)}</a>`).join("");
    $("#temarioContent").innerHTML = `
      <h1 style="margin-top:0">Temario</h1>
      <p class="lead">Leé cada tema y al final repasá el recuadro <em>Para recordar</em>. Los números resaltados <span class="key">así</span> son los que más se preguntan.</p>
      <div class="t-search">
        <input type="search" id="tSearch" placeholder="Buscar en el temario: rotonda, alcohol, 1,6 mm…" aria-label="Buscar en el temario" autocomplete="off">
        <div id="tResults" class="t-results" hidden></div>
      </div>` +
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

    // buscador (sin importar tildes ni mayúsculas)
    const norm = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const titleOf = Object.fromEntries(T.map((c, i) => [c.id, `${c.icon} ${i + 1}. ${c.title}`]));
    const index = $$(".chapter").flatMap((sec) => $$("p:not(.src), li, td, h3, h4", sec)
      .filter((el) => !el.querySelector("li, p"))
      .map((el) => { const txt = el.textContent.replace(/\s+/g, " ").trim(); return { el, cap: sec.id.replace("cap-", ""), txt, n: norm(txt) }; }));
    const input = $("#tSearch"), box = $("#tResults");
    let hits = [];
    function search() {
      const q = norm(input.value.trim());
      if (q.length < 2) { box.hidden = true; return; }
      const words = q.split(/\s+/);
      hits = index.filter((x) => words.every((w) => x.n.includes(w))).slice(0, 40);
      box.hidden = false;
      if (!hits.length) { box.innerHTML = `<p class="muted">No encontré «${esc(input.value)}». Probá con otra palabra.</p>`; return; }
      box.innerHTML = `<p class="muted">${hits.length === 40 ? "Más de 40" : hits.length} resultado${hits.length === 1 ? "" : "s"}</p>` + hits.map((h, i) => {
        const pos = h.n.indexOf(words[0]);
        const a = Math.max(0, pos - 50), b = Math.min(h.txt.length, pos + words[0].length + 70);
        const src = h.txt.slice(a, b), ns = norm(src);
        const k = ns.indexOf(words[0]);
        const snip = k >= 0 ? esc(src.slice(0, k)) + "<mark>" + esc(src.slice(k, k + words[0].length)) + "</mark>" + esc(src.slice(k + words[0].length)) : esc(src);
        return `<button class="t-hit" data-i="${i}"><span class="t-cap">${esc(titleOf[h.cap])}</span><span>${a > 0 ? "…" : ""}${snip}${b < h.txt.length ? "…" : ""}</span></button>`;
      }).join("");
    }
    let tmr;
    input.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(search, 150); });
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".t-hit");
      if (!b) return;
      const el = hits[+b.dataset.i].el;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    });

    $("#temarioContent").addEventListener("click", (e) => {
      const a = e.target.closest("a[data-topic]");
      if (!a) return;
      const map = { "senales-teoria": "senales" };
      const t = map[a.dataset.topic] || a.dataset.topic;
      $("#fcTopic").value = TOPICS[t] ? t : "all";
      fcBuild();
    });
  }

  // ───────── teóricos de Edecom ─────────
  // Vista de lectura: #edecom (índice), #edecom/<apunte>, #edecom/<apunte>/<sección>
  let edOpen = null;
  const EQ = window.PREGUNTAS_EDECOM;
  function renderEdecom(id, part) {
    const D = window.EDECOM;
    const read = new Set(store.get("edread", []));
    const i = D.findIndex((d) => d.id === id);
    const label = (d) => `Tema ${d.num}${d.extra ? " · complementario" : ""}`;
    $("#edToc").innerHTML = `<div class="toc-title">Teóricos de Edecom</div>
      <a href="#edecom" class="${i < 0 && id !== "examen" ? "active" : ""}">Índice</a>
      <a href="#edecom/examen" class="${id === "examen" ? "active" : ""}">📝 Simular la rendida</a>` +
      D.map((d) => `<a href="#edecom/${d.id}" class="${d.id === id ? "active" : ""}${d.extra ? " ed-extra" : ""}">${read.has(d.id) ? "✓ " : ""}${d.num}. ${esc(d.title)}</a>`).join("");
    const act = $("#edToc .active");
    if (act && $("#edToc").scrollWidth > $("#edToc").clientWidth) $("#edToc").scrollLeft = act.offsetLeft - 40;
    if (id === "examen") { edOpen = null; renderEdExam(); return; }
    if (i < 0) {
      edOpen = null;
      const last = D.find((d) => d.id === store.get("edlast", null));
      $("#edContent").innerHTML = `
        <h1 style="margin-top:0">Teóricos de Edecom</h1>
        <p class="lead">El material del curso virtual que da <strong>Edecom (Río Cuarto)</strong> para rendir el teórico, con el texto completo de los 11 apuntes. Son ${D.reduce((a, d) => a + d.mins, 0)} minutos de lectura. El examen se aprueba con <span class="key">90%</span>.</p>
        ${last && !read.has(last.id) ? `<p><a class="btn primary" href="#edecom/${last.id}">Seguir con: ${esc(last.title)} →</a></p>` : ""}
        <a class="panel ed-cta" href="#edecom/examen"><span><b>📝 Simular la rendida</b><span class="muted">${EQ.length} preguntas sacadas de estos apuntes. Se aprueba con 90%, como en Edecom.</span></span><span aria-hidden="true">→</span></a>
        <p class="muted">Leíste ${D.filter((d) => read.has(d.id)).length} de ${D.length} apuntes.</p>
        <div class="progress"><div class="progress-bar" style="width:${(D.filter((d) => read.has(d.id)).length / D.length) * 100}%"></div></div>
        <div class="ed-index">${D.map((d) => `
          <a class="home-card ed-card${d.extra ? " ed-extra" : ""}" href="#edecom/${d.id}">
            <span class="ed-num">${label(d)}</span>
            <h3>${esc(d.title)}</h3>
            <p>${d.mins} min de lectura${read.has(d.id) ? ' · <span class="tag good">✓ Leído</span>' : ""}</p>
          </a>`).join("")}</div>
        <div class="callout warn"><b>Ojo: diferencias con el resto de la página</b>
          <ul>
            <li><strong>Alcohol:</strong> <a href="#edecom/factor-humano">Factor humano</a> cita los límites de la ordenanza de Río Cuarto (0,5 autos · 0,2 motos · 0,0 transporte). El resto de la página dice alcohol cero, que es lo que rige en las rutas de Córdoba. Preguntá en Edecom cuál toman.</li>
            <li><strong>Distancia de seguridad:</strong> Edecom la llama regla de los 3 segundos; el temario, de los 2 segundos.</li>
            <li><strong>Velocidad cerca de escuelas:</strong> Edecom dice 30 km/h; la Ley 24.449, 20 km/h en horario de clases.</li>
            <li><strong>Casco:</strong> Edecom dice que reduce 50% la posibilidad de muerte; el manual, que evita lesiones en el 80% de los accidentes.</li>
          </ul>
          <p>Si rendís en Río Cuarto, estudiá lo que dice Edecom.</p></div>
        <p class="muted small-note">El texto es el original de Edecom. Lo único agregado son los recuadros «Nota de Road2Licencia».</p>`;
      return;
    }
    const d = D[i], prev = D[i - 1], next = D[i + 1];
    store.set("edlast", d.id);
    if (edOpen !== d.id) {
      edOpen = d.id;
      $("#edContent").innerHTML = `
        <section class="chapter ed-doc">
          <p class="ed-num">${label(d)}</p>
          <h1>${esc(d.title)}</h1>
          <p class="src">Edecom, Municipalidad de Río Cuarto · ${d.mins} min de lectura</p>
          <div class="ed-tools"><span class="muted">Tamaño de letra</span>
            <button class="btn small" data-fs="-1" aria-label="Achicar la letra">A−</button>
            <button class="btn small" data-fs="1" aria-label="Agrandar la letra">A+</button></div>
          ${d.toc.length > 1 ? `<details class="ed-secs"><summary>En este apunte (${d.toc.length} secciones)</summary><ol>${d.toc.map((t, k) => `<li><a href="#edecom/${d.id}/${k + 1}">${esc(t.replace(/^\d+\.\s+/, ""))}</a></li>`).join("")}</ol></details>` : ""}
          <div class="ed-body">${d.html}</div>
          <div class="ed-done"><button class="btn" id="edRead"></button> <button class="btn" data-edsim="${d.id}">Practicar con preguntas de este apunte</button></div>
        </section>
        <div class="ed-nav">
          ${prev ? `<a class="btn" href="#edecom/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
          ${next ? `<a class="btn primary" href="#edecom/${next.id}">${esc(next.title)} →</a>` : `<a class="btn primary" href="#edecom/examen">Simular la rendida →</a>`}
        </div>`;
      edFont(0);
      edReadBtn(d.id);
    }
    const el = part && document.getElementById(`ed-${d.id}-${part}`);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "instant" }), 30);
  }
  // ───────── simulación de la rendida (usa el mismo motor que el simulador general) ─────────
  let edResult = false;   // el resultado que está en pantalla es de Edecom
  const ED_EXAMS = {
    completo: { name: "Simulacro completo", desc: "30 preguntas de todos los temas, en la proporción de los apuntes.", mix: { "primera-licencia": 1, licencia: 3, juridicas: 2, triangulo: 2, "factor-humano": 3, detencion: 1, "factor-vehiculo": 4, mecanica: 2, "via-ambiente": 4, horizontales: 3, normas: 5 } },
    corto: { name: "Simulacro corto", desc: "10 preguntas mezcladas, para repasar en pocos minutos.", n: 10 },
  };
  // mueve la pantalla de preguntas y la de resultados entre las dos pestañas
  function placeSim(inEdecom) {
    const host = (inEdecom && $("#edSimHost")) || $("#view-simulador");
    if ($("#simRun").parentNode !== host) host.append($("#simRun"), $("#simResult"));
  }
  function edLevel(key) {
    const doc = window.EDECOM.find((d) => d.id === key), ex = ED_EXAMS[key];
    const smart = () => $("#smartToggle").checked;
    const pool = doc ? EQ.filter((q) => q.doc === key) : EQ;
    const n = doc ? Math.min(10, pool.length) : ex.n || Object.values(ex.mix).reduce((a, b) => a + b, 0);
    return {
      id: 0, ed: key, name: "Edecom", label: `Edecom · ${doc ? doc.title : ex.name}`, n, pass: 90,
      pick: () => shuffle(ex && ex.mix ? Object.entries(ex.mix).flatMap(([d, k]) => weightedPick(EQ.filter((q) => q.doc === d), k, smart())) : weightedPick(pool, n, smart())),
    };
  }
  function startEdExam(key) {
    if (location.hash !== "#edecom/examen") {
      sim = null; clearInterval(timerId); edResult = false;
      history.pushState(null, "", "#edecom/examen");
      route();
    }
    const l = edLevel(key);
    startSim(l, l.pick());
  }
  function renderEdExam() {
    placeSim(false);
    const hist = store.get("edhist", []);
    const best = (k) => { const h = hist.filter((x) => x.k === k); return h.length ? `Tu mejor nota: <b>${Math.max(...h.map((x) => x.pct))}%</b> · ${h.length} intento${h.length === 1 ? "" : "s"}` : "Sin intentos todavía"; };
    const opt = (id, name) => `<label class="switch"><input type="checkbox" data-mirror="${id}" ${$("#" + id).checked ? "checked" : ""}><span class="slider"></span><span>${name}</span></label>`;
    $("#edContent").innerHTML = `
      <div id="edSetup">
        <h1 style="margin-top:0">Simular la rendida de Edecom</h1>
        <p class="lead">Las ${EQ.length} preguntas salen solo de los apuntes de Edecom. Se aprueba con <span class="key">90%</span>, como en el examen real.</p>
        <div class="grid levels">${Object.entries(ED_EXAMS).map(([k, x]) => { const l = edLevel(k); return `
          <button class="level-card" data-edsim="${k}">
            <h3>${x.name}</h3><p>${x.desc}</p>
            <div class="meta"><span class="tag">${l.n} preguntas</span><span class="tag good">Aprobás con ${l.pass}%</span></div>
            <div class="best">${best(k)}</div>
          </button>`; }).join("")}</div>
        <div class="panel options-panel">
          <div class="options-row">${opt("practiceToggle", "Modo práctica")}<span class="muted">Ves si acertaste y por qué apenas respondés.</span></div>
          <div class="options-row">${opt("smartToggle", "Repaso inteligente")}<span class="muted">Salen más seguido las que fallaste.</span></div>
          <div class="options-row">${opt("timerToggle", "Temporizador")}<span class="muted">1 minuto por pregunta.</span></div>
        </div>
        <h2>Por apunte</h2>
        <div class="ed-index">${window.EDECOM.map((d) => `
          <button class="home-card ed-card" data-edsim="${d.id}"><span class="ed-num">Tema ${d.num}${d.extra ? " · complementario" : ""}</span><h3>${esc(d.title)}</h3><p>${edLevel(d.id).n} preguntas</p><p class="small-note">${best(d.id)}</p></button>`).join("")}</div>
        <p class="muted small-note">No son las preguntas oficiales: están armadas a partir de los apuntes. La cantidad de preguntas del examen real no figura en ellos.</p>
      </div>
      <div id="edSimHost"></div>`;
    placeSim(true);
    const running = !!(sim && sim.level.ed);
    $("#edSetup").hidden = running || edResult;
    $("#simRun").hidden = !running;
    $("#simResult").hidden = running || !edResult;
  }
  $("#edContent").addEventListener("change", (e) => {
    const m = e.target.closest("[data-mirror]");
    if (!m) return;
    const o = $("#" + m.dataset.mirror);
    o.checked = m.checked;
    o.dispatchEvent(new Event("change"));
  });
  $("#edContent").addEventListener("click", (e) => {
    const b = e.target.closest("[data-edsim]");
    if (b) startEdExam(b.dataset.edsim);
  });
  function edFont(step) {
    const n = Math.max(-1, Math.min(4, store.get("edfont", 0) + step));
    if (step) store.set("edfont", n);
    const b = $("#edContent .ed-body");
    if (b) b.style.fontSize = `${1.05 + n * 0.1}rem`;
  }
  function edReadBtn(id) {
    const ok = store.get("edread", []).includes(id), b = $("#edRead");
    b.textContent = ok ? "✓ Leído (tocá para desmarcar)" : "Marcar como leído";
    b.classList.toggle("good", ok);
  }
  $("#edContent").addEventListener("click", (e) => {
    const f = e.target.closest("[data-fs]");
    if (f) { edFont(+f.dataset.fs); return; }
    if (e.target.closest("#edRead")) {
      const read = new Set(store.get("edread", []));
      read.has(edOpen) ? read.delete(edOpen) : read.add(edOpen);
      store.set("edread", [...read]);
      renderEdecom(edOpen);
      edReadBtn(edOpen);
    }
  });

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

  // ───────── práctico ─────────
  function renderPractico() {
    const P = window.PRACTICO, S = window.SIGNS;
    const colorTxt = { rojo: ["Rojo", "Peligro o falla grave: detenete en un lugar seguro."], ambar: ["Ámbar", "Aviso: revisalo pronto, en general se puede seguir con cuidado."], verde: ["Verde", "Informativo: un sistema está encendido."], azul: ["Azul", "Informativo: luces altas encendidas."] };
    const checked = store.get("check", {});
    const pq = Q.filter((q) => q.topic === "practico");
    $("#practicoContent").innerHTML = `
      <div class="sign-group">
        <h2>Testigos del tablero</h2>
        <p class="muted">El color dice qué tan urgente es. Al dar contacto se encienden todos (es una prueba) y al arrancar el motor tienen que apagarse.</p>
        <div class="legend-row">${Object.entries(colorTxt).map(([k, v]) => `<span class="lg"><i class="lg-${k}"></i><span><b>${v[0]}.</b> ${v[1]}</span></span>`).join("")}</div>
        ${["rojo", "ambar", "verde"].map((c) => `<div class="sign-grid">${Object.keys(P.TESTIGOS).filter((k) => (c === "verde" ? ["verde", "azul"] : [c]).includes(P.TESTIGOS[k].color)).map((k) => `<div class="sign testigo">${window.signSVG(k)}<b>${esc(S[k].name)}</b><span>${esc(S[k].desc)}</span></div>`).join("")}</div>`).join("")}
      </div>
      <div class="sign-group">
        <h2>Antes de manejar</h2>
        <p class="muted">Tildá lo que vas revisando. En el examen práctico el examinador mira que lo hagas.</p>
        <div class="check-grid">${P.CHECK.map(([t, items], gi) => `<div class="panel check-card"><h3>${esc(t)}</h3>${items.map((it, ii) => `<label class="check"><input type="checkbox" data-ck="${gi}-${ii}" ${checked[gi + "-" + ii] ? "checked" : ""}><span>${esc(it)}</span></label>`).join("")}</div>`).join("")}</div>
        <p><button class="btn small ghost" id="ckReset">Destildar todo</button></p>
      </div>
      <div class="sign-group">
        <h2>Maniobras paso a paso</h2>
        ${P.MANIOBRAS.map(([t, steps]) => `<details class="maniobra"><summary>${esc(t)}</summary><ol>${steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></details>`).join("")}
      </div>
      <div class="sign-group">
        <h2>Detección de fallas</h2>
        <p class="muted">Además del teórico y el práctico, se evalúa que sepas revisar los elementos de seguridad del auto.</p>
        <div class="table-wrap"><table><tr><th>Qué</th><th>Qué revisar</th></tr>${P.FALLAS.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join("")}</table></div>
      </div>
      <div class="sign-group">
        <h2>Consejos para el examen práctico</h2>
        <ul class="tips">${P.EXAMEN.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="callout warn"><b>Ojo</b><p>Cada Centro Emisor arma su propia pista y su planilla de faltas. Preguntá en tu CEL qué maniobras te van a pedir.</p></div>
      </div>
      <div class="panel center">
        <h3>Practicá con preguntas</h3>
        <p class="muted">${pq.length} preguntas de testigos, controles y maniobras.</p>
        <div class="sync-actions" style="justify-content:center">
          <button class="btn primary" id="pqStart">Hacer las preguntas del práctico</button>
          <a class="btn" href="#tarjetas" id="pqCards">Verlas como tarjetas</a>
        </div>
      </div>`;
    $("#practicoContent").addEventListener("change", (e) => {
      const c = e.target.closest("[data-ck]");
      if (!c) return;
      const st = store.get("check", {});
      if (c.checked) st[c.dataset.ck] = 1; else st[c.dataset.ck] = 0;
      store.set("check", st);
    });
    $("#ckReset").addEventListener("click", () => { store.set("check", {}); $$("#practicoContent [data-ck]").forEach((c) => { c.checked = false; }); });
    $("#pqStart").addEventListener("click", () => {
      const n = Math.min(15, pq.length);
      startSim({ id: 0, name: "Práctico", label: "Preguntas del práctico", n, pass: 80, pool: pq }, shuffle(pq).slice(0, n));
      location.hash = "simulador";
    });
    $("#pqCards").addEventListener("click", () => { $("#fcTopic").value = "practico"; fcBuild(); });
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
              <div class="src-used">${x.used.length ? "Se usa en: " + x.used.map((u) => `<a href="#temario/${u}">${esc(titles[u] || u)}</a>`).join("") : (x.view ? `<a href="${x.view}">Leer los apuntes completos</a>` : "Índice de los materiales de estudio")}</div>
              ${x.url ? `<a class="btn small" href="${x.url}" target="_blank" rel="noopener">Abrir original ↗</a>` : x.view ? "" : `<span class="muted" style="font-size:.85rem">Citada en el manual</span>`}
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
  $("#practiceToggle").checked = store.get("practice", false);
  $("#smartToggle").checked = store.get("smart", true);
  const optInfo = () => {
    $("#practiceInfo").textContent = $("#practiceToggle").checked ? "Ves si acertaste y por qué apenas respondés." : "Como el examen: la corrección llega al final.";
    $("#smartInfo").textContent = $("#smartToggle").checked ? "Salen más seguido las preguntas que fallaste." : "Preguntas totalmente al azar.";
  };
  optInfo();
  $("#practiceToggle").addEventListener("change", () => { store.set("practice", $("#practiceToggle").checked); optInfo(); });
  $("#smartToggle").addEventListener("change", () => { store.set("smart", $("#smartToggle").checked); optInfo(); });
  $("#timerToggle").checked = store.get("timer", false);
  const timerInfo = () => { $("#timerInfo").textContent = $("#timerToggle").checked ? "1 minuto por pregunta. Al llegar a cero se corrige automáticamente." : "Sin límite de tiempo."; };
  timerInfo();
  $("#timerToggle").addEventListener("change", () => { store.set("timer", $("#timerToggle").checked); timerInfo(); });

  function pickQuestions(level) {
    const chosen = [];
    const used = new Set();
    const smart = $("#smartToggle").checked;
    const lvls = Object.keys(level.mix).map(Number).sort((a, b) => b - a);
    lvls.forEach((lv, idx) => {
      const want = idx === lvls.length - 1 ? level.n - chosen.length : Math.round(level.n * level.mix[lv]);
      weightedPick(Q.filter((q) => q.level === lv && !used.has(q.id)), want, smart).forEach((q) => { chosen.push(q); used.add(q.id); });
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
    sim = { level, qs, i: 0, start: Date.now(), timed: $("#timerToggle").checked, remaining: qs.length * 60, custom: !!customQs, practice: $("#practiceToggle").checked };
    edResult = false;
    $(level.ed ? "#edSetup" : "#simSetup").hidden = true; $("#simResult").hidden = true; $("#simRun").hidden = false;
    $("#simLevelTag").textContent = (customQs ? level.label || "Repaso de errores" : `Nivel ${level.id} · ${level.name}`) + (sim.practice ? " · práctica" : "");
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

  const qImg = (q) => q.img ? `<div class="q-sign"><img class="q-img" src="${q.img}" alt="Figura de la pregunta"></div>` : "";
  const qSrc = (q) => q.link ? `<a href="${q.link}">${esc(q.source)}</a>` : esc(q.source);
  function renderQuestion() {
    const q = sim.qs[sim.i];
    const L = "ABCD";
    const shown = sim.practice && q.picked !== null;
    $("#simCounter").textContent = `Pregunta ${sim.i + 1} de ${sim.qs.length}`;
    $("#simProgress").style.width = `${(sim.qs.filter((x) => x.picked !== null).length / sim.qs.length) * 100}%`;
    $("#questionCard").innerHTML = `
      <div class="q-topic">${esc(TOPICS[q.topic] || q.topic)}</div>
      <h2>${esc(q.q)}</h2>
      ${q.sign ? `<div class="q-sign">${window.signSVG(q.sign, "Señal de la pregunta")}</div>` : ""}
      ${qImg(q)}
      <div class="opts">
        ${q.order.map((oi, k) => {
          let cls = q.picked === oi ? "selected" : "";
          if (shown) cls = oi === q.answer ? "correct" : q.picked === oi ? "wrong" : "dim";
          return `<button class="opt ${cls}" data-oi="${oi}" ${shown ? "disabled" : ""}><span class="letter">${L[k]}</span><span>${esc(q.options[oi])}</span></button>`;
        }).join("")}
      </div>
      ${shown ? `<div class="feedback ${q.picked === q.answer ? "ok" : "bad"}">
        <b>${q.picked === q.answer ? "✓ ¡Correcto!" : "✗ Incorrecto. La respuesta es: " + esc(q.options[q.answer])}</b>
        <p>${esc(q.why)}</p>
        <span class="rv-src">Fuente: ${qSrc(q)}</span>
      </div>` : ""}`;
    $("#prevQ").disabled = sim.i === 0;
    $("#nextQ").textContent = sim.i === sim.qs.length - 1 ? "Revisar" : "Siguiente →";
    $("#qDots").innerHTML = sim.qs.map((x, k) => `<button class="dot ${x.picked !== null ? (sim.practice ? (x.picked === x.answer ? "right" : "miss") : "answered") : ""} ${k === sim.i ? "current" : ""}" data-k="${k}" aria-label="Ir a la pregunta ${k + 1}">${k + 1}</button>`).join("");
  }
  $("#questionCard").addEventListener("click", (e) => {
    const b = e.target.closest(".opt");
    if (!b || b.disabled) return;
    if (sim.practice && sim.qs[sim.i].picked !== null) return;
    sim.qs[sim.i].picked = +b.dataset.oi;
    renderQuestion();
    if (sim.practice) { const fb = $("#questionCard .feedback"); if (fb && fb.getBoundingClientRect().bottom > innerHeight) fb.scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    if (sim.i < sim.qs.length - 1) setTimeout(() => { if (sim) { sim.i++; renderQuestion(); } }, 260);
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
    if ($("#edSimHost")) { renderEdExam(); return; }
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

    qs.forEach((q) => recordAnswer(q.id, q.picked === q.answer));
    if (!sim.custom && !sim.practice) {
      const hist = store.get("history", []);
      hist.push({ level: lvl.id, pct, date: new Date().toISOString() });
      store.set("history", hist.slice(-100));
      const best = store.get("best", {});
      if (best[lvl.id] == null || pct > best[lvl.id]) best[lvl.id] = pct;
      store.set("best", best);
    }
    if (lvl.ed && !lvl.review && !sim.practice) {
      const hist = store.get("edhist", []);
      hist.push({ k: lvl.ed, pct, date: new Date().toISOString() });
      store.set("edhist", hist.slice(-100));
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
          ${qImg(q)}
          ${isOk ? "" : `<div class="rv-ans yours">✗ Tu respuesta: ${q.picked === null ? "<em>sin responder</em>" : esc(q.options[q.picked])}</div>`}
          <div class="rv-ans correct">✓ Respuesta correcta: <b>${esc(q.options[q.answer])}</b></div>
          <div class="rv-why"><b>Por qué:</b> ${esc(q.why)}</div>
          <div class="rv-src">Fuente: ${qSrc(q)} · Tema: ${esc(TOPICS[q.topic] || q.topic)}</div>
        </div>
      </details>`;

    $("#simResult").innerHTML = `
      <div class="result-hero ${pass ? "pass" : "fail"}">
        <div class="score">${pct}%</div>
        <h2>${pass ? "¡Aprobado! 🎉" : "Todavía no. ¡Seguí practicando!"}</h2>
        <p>${ok.length} correctas de ${qs.length} · necesitabas ${lvl.pass}% · ${sim.custom ? (lvl.label || "repaso de errores").toLowerCase() : "nivel " + lvl.name}${sim.practice ? " · modo práctica" : ""}${timeout ? " · se terminó el tiempo" : ""} · ${mins} min</p>
        <div class="result-actions">
          ${wrong.length ? `<button class="btn primary" id="retryWrong">Practicar mis ${wrong.length} errores</button>` : ""}
          <button class="btn" id="retrySame">${lvl.ed ? "Otro intento" : "Otro intento en este nivel"}</button>
          <button class="btn ghost" id="backLevels">${lvl.ed ? "Volver a las simulaciones" : "Elegir otro nivel"}</button>
        </div>
      </div>
      <div class="panel topic-break"><h3>Cómo te fue por tema</h3>${topicRows}</div>
      <div class="review">
        ${wrong.length ? `<h2>Respuestas incorrectas (${wrong.length})</h2><p class="muted">Tocá cada pregunta para ver la respuesta correcta y por qué.</p>${wrong.map((q, k) => item(q, k + 1, false)).join("")}` : `<div class="panel"><b>¡Sin errores!</b> Respondiste todo bien.</div>`}
        ${ok.length ? `<h2>Respuestas correctas (${ok.length})</h2>${ok.map((q, k) => item(q, k + 1, true)).join("")}` : ""}
      </div>`;
    edResult = !!lvl.ed;
    $("#simRun").hidden = true; $("#simResult").hidden = false;
    const retryWrong = $("#retryWrong");
    if (retryWrong) retryWrong.addEventListener("click", () => startSim({ ...lvl, name: "Repaso", label: "Repaso de errores", review: true, n: wrong.length }, wrong.map((q) => (lvl.ed ? EQ : Q).find((x) => x.id === q.id))));
    $("#retrySame").addEventListener("click", () => { if (lvl.ed) { startEdExam(lvl.ed); return; } const L0 = LEVELS.find((l) => l.id === lvl.id); if (L0 && !lvl.custom) startSim(L0); else if (lvl.pool) startSim(lvl, shuffle(lvl.pool).slice(0, lvl.n)); else startSim(L0 || lvl); });
    $("#backLevels").addEventListener("click", () => { if (lvl.ed) { edResult = false; renderEdExam(); window.scrollTo(0, 0); return; } $("#simResult").hidden = true; $("#simSetup").hidden = false; renderLevels(); });
    window.scrollTo(0, 0);
    sim = null;
  }

  // ───────── tarjetas ─────────
  let fc = { list: [], i: 0 };
  const fcTopic = $("#fcTopic"), fcMode = $("#fcMode"), card = $("#flashcard");
  fcTopic.innerHTML = `<option value="all">Todos los temas</option><option value="smart">Las que más me cuestan</option><option value="missed">Mis errores del simulador</option>` +
    Object.entries(TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");

  function fcBuild() {
    const known = new Set(store.get("known", []));
    const missed = new Set(store.get("missed", []));
    let list = Q;
    const idx = new Map(Q.map((q, i) => [q.id, i]));
    if (fcTopic.value === "smart") list = weakList();
    else if (fcTopic.value === "missed") list = list.filter((q) => missed.has(q.id));
    else if (fcTopic.value !== "all") list = list.filter((q) => q.topic === fcTopic.value);
    if (fcMode.value === "pending") list = list.filter((q) => !known.has(q.id));
    fc = { list: fcTopic.value === "smart" ? list.slice() : list.slice().sort((a, b) => a.level - b.level || idx.get(a.id) - idx.get(b.id)), i: 0 };
    fcRender();
  }
  function fcRender() {
    const known = new Set(store.get("known", []));
    const wasFlipped = card.classList.contains("flipped");
    card.classList.remove("flipped");
    const total = fc.list.length;
    if (!total) {
      $("#fcFront").innerHTML = fcTopic.value === "missed" || fcTopic.value === "smart" ? "Todavía no hay preguntas falladas. Hacé un simulacro primero." : "¡No quedan tarjetas pendientes en este tema! 🎉";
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
    recordAnswer(q.id, knownFlag);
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
  renderPractico();
  renderFuentes();
  renderLevels();
  fcBuild();
  route();
})();
