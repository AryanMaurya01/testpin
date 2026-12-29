(function () {
  const R = window.ROADMAP, D = window.DIAGRAMS, root = document.documentElement;
  const page = document.body.dataset.page;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const id = s => s.toLowerCase().replace(/\+/g, "p").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const words = v => typeof v === "string" ? v.split(/\s+/).length : Array.isArray(v) ? v.reduce((n, x) => n + words(x), 0) : 0;
  const minutes = p => Math.max(1, Math.ceil(words([p.intro, p.topics || p.sectors, p.useCase || "", p.trend || "", p.covers || [],
    p.final ? Object.values(p.final) : []]) / 200)) + " min read";
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const origBtn = (pg, text) => `<button type="button" data-original="${pg}">${text}</button>`;
  const getDone = () => { try { return JSON.parse(store.get("pp-done")) || []; } catch { return []; } };
  const star = `<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7.500.6-5.700 4.900 1.800 7.300L12 17.800 5.400 21.800l1.800-7.300L1.500 9.600 9 9z"/></svg>`;
  const lock = `<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
  const logo = `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M11 1V35M18 1V35M25 1V35M1 11H35M1 18H35M1 25H35" stroke="#d9a520" stroke-width="3"/><rect x="5" y="5" width="26" height="26" rx="3" fill="#fff" stroke="#102242" stroke-width="3"/><text x="18" y="23" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="14" fill="#102242">{}</text></svg>`;

  function hub() {
    const done = getDone(), next = R.pillars.findIndex(p => !done.includes(p.slug));
    const start = next < 0 ? "Read pillar 1 again" : done.length ? `Continue with pillar ${next + 1}` : "Start with pillar 1";
    return `<main id="main" class="wrap hub">
      <div class="hero"><div><h1>${esc(R.title)}</h1><p>${esc(R.tagline)}</p>
        <div class="cta"><a class="primary" href="${R.pillars[Math.max(0, next)].slug}.html">${start}</a>${origBtn(1, "View handwritten original")}</div>
        <button type="button" class="text" data-download>Download the PDF, ${R.original.price}</button>
        <p class="count">${done.length ? `${done.length} of 9 pillars done. Finished pillars light up on the chip.` : "Pass a pillar's quiz and it lights up on the chip."}</p></div>
        ${D.wheel(R.pillars, done)}</div>
      <section><h2>The 9 pillars</h2><ol class="cards">${R.pillars.map((p, i) => `<li><a href="${p.slug}.html"${done.includes(p.slug) ? ' class="done"' : ""}>
        <h3><span class="n">${i + 1}</span>${esc(p.title)}</h3><p>${esc(p.intro)}</p><span class="meta">${p.topics.length} topics, ${minutes(p)}${done.includes(p.slug) ? ', <strong class="use">done</strong>' : ""}</span></a></li>`).join("")}</ol></section>
      <section><h2>About this roadmap</h2><div class="about">${R.intro.map(s => `<div><h3>${esc(s.heading)}</h3>${
        s.list ? `<ul>${s.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : s.paras.map(x => `<p>${esc(x)}</p>`).join("")}</div>`).join("")}</div></section>
      <section><h2>${esc(R.careers.title)}</h2><p>${esc(R.careers.intro)} ${R.careers.sectors.map(s => esc(s[0])).join(", ")}.</p>
        <a href="${R.careers.slug}.html">See the sectors and companies</a></section></main>`;
  }

  function sidebar(cur, anchors) {
    const done = getDone();
    const item = (p, n) => `<li><a href="${p.slug}.html"${p === cur ? ' aria-current="page"' : ""}>${n}${esc(p.title)}<span class="tick" data-tick="${p.slug}">${done.includes(p.slug) ? " ✓" : ""}</span></a>${
      p === cur ? `<ol>${anchors.map(a => `<li><a href="#${id(a)}">${esc(a)}</a></li>`).join("")}</ol>` : ""}</li>`;
    return `<aside class="side"><details${innerWidth > 900 ? " open" : ""}><summary>Roadmap topics</summary><nav aria-label="Roadmap topics"><ol>${
      R.pillars.map((p, i) => item(p, i + 1 + ". ")).join("")}${item(R.careers, "")}</ol></nav></details></aside>`;
  }

  const figure = f => `<figure>${D[f.key]()}<figcaption>${esc(f.caption)}${origBtn(f.page, "View original page")}</figcaption></figure>`;
  const h2 = (t, c) => `<h2 id="${id(t)}"${c ? ` class="${c}"` : ""}>${t}</h2>`;

  function pillarBody(p) {
    return h2("What to master") + p.topics.map(([t, x]) => `<h3 id="${id(t)}">${esc(t)}</h3><p>${esc(x)}</p>`).join("")
      + (p.figures || []).map(figure).join("")
      + h2("Real world use case", "use") + `<p>${esc(p.useCase)}</p>` + h2("Industry trend", "use") + `<p>${esc(p.trend)}</p>`
      + (p.covers ? h2("PinAndPaper Pro Learner covers", "pro") + `<ul>${p.covers.map(c => `<li>${esc(c)}</li>`).join("")}</ul>` : "");
  }
  const quizHtml = slug => h2("Quick quiz") + `<form id="quiz"><p>5 questions. Get 4 right and this pillar lights up on the roadmap.</p>${
    window.QUIZ[slug].map(([q, opts], n) => `<fieldset><legend>${n + 1}. ${esc(q)}</legend>${
      opts.map((o, j) => `<label><input type="radio" name="q${n}" value="${j}" required> <span>${esc(o)}</span></label>`).join("")}<p class="why" hidden></p></fieldset>`).join("")}
    <button class="primary">Check answers</button><p id="score" tabindex="-1" role="status"></p></form>`;
  function careersBody(c) {
    return c.sectors.map(([t, x, co]) => `<h2 id="${id(t)}">${esc(t)}</h2><p>${esc(x)}</p><p class="companies"><strong>Companies:</strong> ${co.map(esc).join(", ")}</p>`).join("")
      + h2("Final thought", "pro") + `<p>${c.final.lines.map(esc).join("<br>")}</p><p>As embedded systems grow in complexity:</p><ul>${
        c.final.growth.map(g => `<li>${esc(g)}</li>`).join("")}</ul>` + c.final.close.map(x => `<p>${esc(x)}</p>`).join("");
  }

  function reader(slug) {
    const all = [...R.pillars, R.careers], i = all.findIndex(p => p.slug === slug), p = all[i], prev = all[i - 1], next = all[i + 1];
    const isPillar = p !== R.careers;
    const anchors = isPillar ? [...p.topics.map(t => t[0]), "Quick quiz"] : [...p.sectors.map(s => s[0]), "Final thought"];
    return `<div class="wrap reader">${sidebar(p, anchors)}<main id="main"><article>
      <h1>${star}${esc(p.title)}</h1><div class="byline">${isPillar ? `<span>Pillar ${i + 1} of 9</span>` : ""}<span>${minutes(p)}</span>${origBtn(p.pages[0], "View handwritten original")}</div>
      <p class="lead">${esc(p.intro)}</p>${isPillar ? pillarBody(p) + quizHtml(slug) + `<button type="button" id="done" class="done-btn"></button>` : careersBody(p)}
      <nav class="pager" aria-label="Previous and next">${prev ? `<a href="${prev.slug}.html"><span>Previous</span>${esc(prev.title)}</a>` : ""}${
        next ? `<a href="${next.slug}.html"><span>Next</span>${esc(next.title)}</a>` : `<a href="index.html"><span>Finished</span>Back to the roadmap</a>`}</nav></article></main></div>`;
  }

  const isHub = page === "index";
  document.body.innerHTML = `<a class="skip" href="#main">Skip to content</a>
    <header class="bar"><div class="bar-in"><a class="brand" href="index.html">${logo}PinAndPaper</a><nav aria-label="Site">${isHub ? "" : '<a href="index.html">All pillars</a>'}</nav>
      <div class="find" role="search"><input id="q" type="search" autocomplete="off" placeholder="Search topics, tools, companies" aria-label="Search the roadmap"><div id="hits" hidden></div></div>
      <div class="tools">${isHub ? "" : `<button type="button" id="smaller" aria-label="Smaller text">A−</button><button type="button" id="bigger" aria-label="Bigger text">A+</button>`}
      <select id="theme" aria-label="Theme"><option value="notebook">Notebook</option><option value="light">Light</option><option value="dark">Dark</option></select></div></div>
      ${isHub ? "" : '<div id="progress"></div>'}</header>
    ${isHub ? hub() : reader(page)}
    <footer><div class="wrap">PinAndPaper. Paper first. Product always.</div></footer>
    <dialog aria-label="Handwritten original"></dialog>`;

  const $ = s => document.querySelector(s);
  $("#theme").value = root.dataset.theme;
  $("#theme").onchange = e => { root.dataset.theme = e.target.value; store.set("pp-look", e.target.value); };

  if (!isHub) {
    const sizes = [16, 18, 20, 22, 24];
    let k = sizes.indexOf(+store.get("pp-size")); if (k < 0) k = 1;
    const apply = () => { root.style.setProperty("--fs", sizes[k] + "px"); $("#smaller").disabled = k === 0; $("#bigger").disabled = k === sizes.length - 1; progress(); };
    const step = d => { k = Math.min(sizes.length - 1, Math.max(0, k + d)); store.set("pp-size", sizes[k]); apply(); };
    const progress = () => { const max = root.scrollHeight - innerHeight; $("#progress").style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 1})`; };
    $("#smaller").onclick = () => step(-1); $("#bigger").onclick = () => step(1);
    addEventListener("scroll", progress, { passive: true }); addEventListener("resize", progress);
    apply();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }

  /* Search, on every page. Looks in titles, topic text, use cases, trends and companies. */
  const index = [
    ...R.pillars.flatMap((p, i) => [
      { t: p.title, x: p.intro, in: `Pillar ${i + 1}`, url: `${p.slug}.html` },
      ...p.topics.map(([t, x]) => ({ t, x, in: p.title, url: `${p.slug}.html#${id(t)}` })),
      { t: "Real world use case", x: p.useCase, in: p.title, url: `${p.slug}.html#real-world-use-case` },
      { t: "Industry trend", x: p.trend, in: p.title, url: `${p.slug}.html#industry-trend` },
      ...(p.covers ? [{ t: "PinAndPaper Pro Learner covers", x: p.covers.join(". "), in: p.title, url: `${p.slug}.html#${id("PinAndPaper Pro Learner covers")}` }] : [])]),
    ...R.careers.sectors.map(([t, x, co]) => ({ t, x: `${x} Companies: ${co.join(", ")}.`, in: "Careers", url: `${R.careers.slug}.html#${id(t)}` }))];
  const q = $("#q"), hits = $("#hits");
  const mark = (s, re) => { let out = "", at = 0; for (const m of s.matchAll(re)) { out += esc(s.slice(at, m.index)) + `<mark>${esc(m[0])}</mark>`; at = m.index + m[0].length; } return out + esc(s.slice(at)); };
  function find(text) {
    const terms = text.trim().split(/\s+/).filter(Boolean).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!terms.length) return null;
    // Match the start of words first, so "can" does not find "scan". If nothing matches, look inside words.
    for (const pre of ["(?<![a-z0-9])", ""]) {
      const res = terms.map(w => new RegExp(pre + w, "i")), all = new RegExp(pre + `(?:${terms.join("|")})`, "gi");
      // Titles rank first, then text where a short term is in capitals (CAN, not "can").
      const caps = new RegExp(`(?<![A-Za-z0-9])${terms[0].toUpperCase()}`);
      const rank = o => res.every(r => r.test(o.t)) ? 0 : caps.test(o.x) ? 1 : 2;
      const found = index.filter(o => res.every(r => r.test(o.t + " " + o.x))).map(o => ({ o, r: rank(o) })).sort((a, b) => a.r - b.r);
      if (found.length) return found.map(({ o }) => {
        const at = Math.max(0, o.x.search(caps) >= 0 ? o.x.search(caps) : o.x.search(new RegExp(all.source, "i")));
        const from = at < 50 ? 0 : o.x.indexOf(" ", at - 40) + 1, cut = o.x.slice(from, from + 110);
        return `<a href="${o.url}"><strong>${mark(o.t, all)}</strong> <span class="in">${esc(o.in)}</span><span class="snip">${from ? "…" : ""}${mark(cut, all)}${from + 110 < o.x.length ? "…" : ""}</span></a>`;
      });
    }
    return [];
  }
  const showHits = () => {
    const found = find(q.value);
    hits.hidden = !found;
    if (found) hits.innerHTML = `<p role="status">${found.length ? `${found.length} result${found.length > 1 ? "s" : ""}` : "Nothing matches that. Try a shorter word."}</p>${found.join("")}`;
    hits.scrollTop = 0;
  };
  q.oninput = q.onfocus = showHits;
  $(".find").addEventListener("keydown", e => {
    const links = [...hits.querySelectorAll("a")], at = links.indexOf(document.activeElement);
    if (e.key === "Escape") { hits.hidden = true; q.blur(); }
    else if (e.key === "Enter" && e.target === q) links[0]?.click();
    else if (e.key === "ArrowDown") { e.preventDefault(); links[Math.min(links.length - 1, at + 1)]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (at > 0) links[at - 1].focus(); else { q.focus(); } }
  });
  document.addEventListener("click", e => { if (!e.target.closest(".find") || e.target.closest("#hits a")) hits.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "/" && !$("dialog").open && !e.target.closest("input,select")) { e.preventDefault(); q.focus(); } });
  if (isHub) addEventListener("pageshow", e => { if (e.persisted) location.reload(); });

  // "Mark as done"
  if ($("#done")) {
    const paint = () => {
      const on = getDone().includes(page);
      $("#done").textContent = on ? "✓ Done. Tap to undo" : "Mark this pillar as done";
      $("#done").setAttribute("aria-pressed", on);
      const t = document.querySelector(`[data-tick="${page}"]`); if (t) t.textContent = on ? " ✓" : "";
    };
    $("#done").onclick = () => { const d = getDone(); store.set("pp-done", JSON.stringify(d.includes(page) ? d.filter(x => x !== page) : [...d, page])); paint(); };
    paint();

    const quiz = $("#quiz"), QS = window.QUIZ[page];
    quiz.onsubmit = e => {
      e.preventDefault();
      let right = 0;
      quiz.querySelectorAll("fieldset").forEach((f, n) => {
        const [, opts, ans, why] = QS[n], ok = +f.querySelector(":checked").value === ans, w = f.querySelector(".why");
        right += ok; w.hidden = false; w.className = `why ${ok ? "ok" : "no"}`;
        w.textContent = (ok ? "✓ Right. " : `✗ The answer is: ${opts[ans]}. `) + why;
        f.disabled = true;
      });
      const pass = right >= 4;
      if (pass && !getDone().includes(page)) { store.set("pp-done", JSON.stringify([...getDone(), page])); paint(); }
      quiz.querySelector(".primary").hidden = true;
      $("#score").innerHTML = `<strong>${right} out of 5.</strong> ${pass ? "Passed. This pillar is lit on the roadmap." : "Get 4 right to pass."} <button type="reset">Try again</button>`;
      $("#score").focus();
    };
    quiz.onreset = () => {
      quiz.querySelectorAll("fieldset").forEach(f => { f.disabled = false; f.querySelector(".why").hidden = true; });
      quiz.querySelector(".primary").hidden = false; $("#score").innerHTML = "";
      $("#quick-quiz").scrollIntoView();
    };
  }

  /* Handwritten document viewer. The first pages are free; one checkout opens the rest and the PDF download.
     The checkout is a dummy: it asks for no payment details and only sets a flag in this browser.
     A real one needs a payment provider, and a server that sends the locked scans and the PDF only after payment. */
  const dlg = $("dialog"), O = R.original, pad = n => String(n).padStart(2, "0");
  let cur = 1, paid = store.get("pp-paid") === "1", paying = 0;

  const open = n => paid || n <= O.freePages;
  const scan = n => `pages/${open(n) ? "p" : "lock"}${pad(n)}.jpg`;

  function drawViewer() {
    dlg.innerHTML = `<div class="v-head"><strong id="v-title" aria-live="polite"></strong>
        ${paid ? '<button type="button" data-act="reset">Reset test purchase</button>' : ""}
        <button type="button" class="primary v-dl" data-act="download">Download PDF${paid ? "" : `, ${O.price}`}</button>
        <button type="button" data-act="prev" aria-label="Previous page">←</button><button type="button" data-act="next" aria-label="Next page">→</button><button type="button" data-act="close">Close</button></div>
      <div class="v-body"><div class="v-thumbs">${Array.from({ length: paid ? O.totalPages : O.freePages }, (_, i) => i + 1).map(n =>
        `<button type="button" data-go="${n}" aria-label="Page ${n}"><img loading="lazy" src="${scan(n)}" alt=""><span>${n}</span></button>`).join("")}${paid ? "" : `<button type="button" class="more" data-go="${O.freePages + 1}">${lock}<span>${O.totalPages - O.freePages} more pages</span></button>`}</div>
        <div class="v-stage" tabindex="0" aria-label="Page"></div></div>`;
    show(cur);
  }
  function show(n) {
    clearTimeout(paying);
    cur = Math.min(O.totalPages, Math.max(1, n));
    const stage = dlg.querySelector(".v-stage");
    dlg.querySelector("#v-title").textContent = open(cur) ? `Page ${cur} of ${O.totalPages}` : `${O.freePages} of ${O.totalPages} pages are free`;
    dlg.querySelector('[data-act="prev"]').disabled = cur === 1;
    dlg.querySelector('[data-act="next"]').disabled = cur === O.totalPages || !open(cur);
    dlg.querySelectorAll("[data-go]").forEach(b => {
      const on = +b.dataset.go === (open(cur) ? cur : O.freePages + 1); b.toggleAttribute("aria-current", on);
      if (on) { const s = b.parentNode; s.scrollTo({ top: b.offsetTop - s.clientHeight / 2 + 60, left: b.offsetLeft - s.clientWidth / 2 + 30 }); }
    });
    stage.classList.remove("has-panel");
    stage.innerHTML = `<img src="${scan(cur)}" alt="${open(cur) ? `Handwritten page ${cur}` : ""}">`;
    stage.scrollTop = 0;
    if (!open(cur)) addPanel(`<h2>Get all ${O.totalPages} pages</h2>
      <p>The first ${O.freePages} pages are free. Unlock the other ${O.totalPages - O.freePages} and the PDF download.</p>
      <p class="price">${O.price} <span>one time</span></p>
      <button type="button" class="primary" data-act="download">Unlock for ${O.price}</button>
      <button type="button" class="plain" data-act="free">Back to the free pages</button>`);
  }
  /* A panel over the current page: the checkout, then the download link. */
  function addPanel(html) {
    const stage = dlg.querySelector(".v-stage");
    stage.querySelector(".pay")?.remove();
    stage.classList.add("has-panel");
    stage.insertAdjacentHTML("beforeend", `<div class="pay">${html}</div>`);
  }
  function panel(html) { show(cur); addPanel(html); dlg.querySelector(".pay .primary").focus(); }
  const download = () => panel(paid
    ? `<h2>All ${O.totalPages} pages unlocked</h2>
      <p>Keep reading here, or download the PDF (${O.fileSize}).</p>
      <a class="primary" href="${O.file}" download target="_blank">Download PDF</a>
      <button type="button" class="plain" data-act="back">Keep reading</button>`
    : `<h2>Checkout</h2>
      <p>Opens every handwritten page and the PDF download.</p>
      <p class="row"><span>Embedded Systems Roadmap, ${O.totalPages} pages</span><strong>${O.price}</strong></p>
      <fieldset><legend>Pay with</legend><label><input type="radio" name="m" checked> UPI</label><label><input type="radio" name="m"> Card</label></fieldset>
      <p class="test">Test checkout. No money is taken and no payment details are needed.</p>
      <button type="button" class="primary" data-act="pay">Pay ${O.price}</button>
      <button type="button" class="plain" data-act="back">Cancel</button>`);
  const setPaid = on => { paid = on; store.set("pp-paid", on ? "1" : "0"); drawViewer(); };
  const acts = {
    close: () => dlg.close(), prev: () => show(open(cur) ? cur - 1 : O.freePages), next: () => { if (open(cur)) show(cur + 1); }, back: () => show(cur), free: () => show(O.freePages), download,
    pay: b => { b.disabled = true; b.textContent = "Processing…"; paying = setTimeout(() => { setPaid(true); download(); }, 900); },
    reset: () => setPaid(false)
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (e.target === dlg) dlg.close();
    else if (b?.dataset.original) { cur = +b.dataset.original; dlg.showModal(); drawViewer(); }
    else if (b?.hasAttribute("data-download")) { dlg.showModal(); drawViewer(); download(); }
    else if (b?.dataset.go) show(+b.dataset.go);
    else if (b?.dataset.act) acts[b.dataset.act](b);
  });
  dlg.addEventListener("close", () => clearTimeout(paying));
  dlg.addEventListener("keydown", e => {
    if (e.target.type === "radio") return;
    if (e.key === "ArrowRight") acts.next(); else if (e.key === "ArrowLeft") acts.prev();
  });
})();
