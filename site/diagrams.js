/* Diagrams redrawn from the handwritten PDF. Colours come from CSS variables, so they follow the theme. */
(function () {
  const svg = (w, h, label, body, cls = "") =>
    `<svg class="dg ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  // A row of small labelled drawings that wraps on narrow screens.
  const tiles = items => `<ul class="tiles">${items.map(([name, body]) =>
    `<li>${`<svg class="dg" viewBox="0 0 100 60" aria-hidden="true">${body}</svg>`}<span>${name}</span></li>`).join("")}</ul>`;
  const code = t => `<text class="mono" x="50" y="38" text-anchor="middle">${t}</text>`;
  const magnifier = `<circle cx="46" cy="25" r="15"/><path class="thick" d="M57 36 L70 50"/>`;
  const arrow = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${x2 - 9 * Math.cos(a + d)} ${y2 - 9 * Math.sin(a + d)}`;
    return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(.5)} L${x2} ${y2} L${p(-.5)}"/>`;
  };

  function wheel(pillars, done = []) {
    const pos = [[320, 70], [140, 135], [500, 135], [85, 300], [555, 300], [130, 465], [510, 465], [245, 540], [395, 540]];
    const traces = ["M320 225V128", "M265 225V200L229 164H190", "M375 225V200L411 164H450", "M230 300H143", "M410 300H497",
      "M265 375V400L229 436H180", "M375 375V400L411 436H460", "M300 375V427L245 482", "M340 375V427L395 482"];
    let pins = "";
    for (let i = 0; i < 9; i++) {
      const x = 244 + i * 19, y = 238 + i * 15.5;
      pins += `M${x} 213V225M${x} 375V387M218 ${y}H230M410 ${y}H422`;
    }
    const nodes = pillars.map((p, i) => {
      const [x, y] = pos[i], two = p.short.length > 1;
      return `<a href="${p.slug}.html"${done.includes(p.slug) ? ' class="done"' : ""} aria-label="Pillar ${i + 1}: ${p.title}${done.includes(p.slug) ? ", done" : ""}"><circle class="node" cx="${x}" cy="${y}" r="58"/>
        <circle class="badge" cx="${x}" cy="${y - 56}" r="15"/><text class="num" x="${x}" y="${y - 50.5}" text-anchor="middle">${i + 1}</text>
        ${p.short.map((t, k) => `<text class="lbl" x="${x}" y="${y + (two ? -1 + k * 20 : 7)}" text-anchor="middle">${t.replace("&", "&amp;")}</text>`).join("")}</a>`;
    }).join("");
    return `<svg class="dg wheel" viewBox="0 0 640 605" role="group" aria-label="The 9 pillars around an ARM Cortex-M chip">
      ${traces.map((t, i) => `<path class="trace${done.includes(pillars[i].slug) ? " done" : ""}" d="${t}"/>`).join("")}<path class="pulse" d="${traces.join("")}"/><path d="${pins}"/>
      <rect class="chip" x="230" y="225" width="180" height="150" rx="8"/>
      <text class="chip-a" x="320" y="293" text-anchor="middle">ARM</text><text class="chip-b" x="320" y="322" text-anchor="middle">CORTEX-M</text>${nodes}</svg>`;
  }

  window.DIAGRAMS = {
    wheel,
    codeSymbols: () => tiles([
      ["loop", code("while(1)")], ["code block", code("{ }")], ["header", code("#include")], ["code", code("&lt;/&gt;")],
      ["pointer", code("*ptr")], ["memory", `<rect x="27" y="6" width="46" height="48" rx="3"/><path d="M35 20H65"/><text class="mono s" x="50" y="42" text-anchor="middle">0x2000</text>`],
      ["binary", code("10101010")], ["hex", code("0xFF")]]),
    taskQueue: () => svg(360, 170, "Task 1 and Task 2 both send into one queue",
      `<rect x="50" y="10" width="100" height="50" rx="4"/><rect x="210" y="10" width="100" height="50" rx="4"/>
       <text x="100" y="41" text-anchor="middle">Task 1</text><text x="260" y="41" text-anchor="middle">Task 2</text>
       ${arrow(100, 60, 100, 108)}${arrow(260, 60, 260, 108)}
       <rect class="accent" x="70" y="110" width="220" height="48" rx="4"/><path d="M125 110V158M235 110V158"/><text x="180" y="140" text-anchor="middle">Queue</text>`, "mid"),
    circuitSymbols: () => tiles([
      ["Resistor", `<path d="M5 30H25L30 18L38 42L46 18L54 42L62 18L70 42L75 30H95"/>`],
      ["Capacitor", `<path d="M10 30H44M44 12V48M56 12V48M56 30H90"/>`],
      ["Diode", `<path d="M10 30H36M36 14V46L62 30ZM62 14V46M62 30H90"/>`],
      ["LED", `<path d="M10 34H36M36 18V50L62 34ZM62 18V50M62 34H90"/><path class="hot" d="M58 14L66 4M66 4L60 5.500M66 4L65 10M70 18L78 8M78 8L72 9.500M78 8L77 14"/>`],
      ["Battery", `<path d="M10 30H38M38 12V48M46 21V39M54 12V48M62 21V39M62 30H90"/><text class="s" x="28" y="20" text-anchor="middle">+</text><text class="s" x="74" y="20" text-anchor="middle">−</text>`],
      ["Transistor", `<circle cx="52" cy="30" r="22"/><path d="M14 30H44M44 17V43M44 24L62 13V2M44 36L62 47V58"/><path class="fill" d="M60 46L51 45.500L55 38.500Z"/>`],
      ["GND", `<path d="M50 6V28M30 28H70M37 36H63M44 44H56"/>`],
      ["Supply", `<path d="M50 54V30M34 30H66"/><text class="hot-t" x="50" y="22" text-anchor="middle">5V</text>`],
      ["Oscilloscope", `<rect x="14" y="6" width="72" height="46" rx="4"/><rect x="20" y="12" width="44" height="34"/><path class="ok" d="M22 29Q27 10 32 29T42 29T52 29T62 29"/><circle class="fill-hot" cx="75" cy="17" r="4"/><circle class="fill-hot" cx="75" cy="29" r="4"/><circle class="fill-hot" cx="75" cy="41" r="4"/>`]]),
    canBus: () => svg(520, 150, "Two ECUs connected by a twisted pair, CAN high and CAN low",
      `<rect x="10" y="40" width="100" height="70" rx="4"/><rect x="410" y="40" width="100" height="70" rx="4"/>
       <text x="60" y="81" text-anchor="middle">ECU</text><text x="460" y="81" text-anchor="middle">ECU</text>
       <path class="hot" d="M110 60H140L170 90H200L230 60H260L290 90H320L350 60H410"/>
       <path class="cool" d="M110 90H140L170 60H200L230 90H260L290 60H320L350 90H410"/>
       <text class="hot-t" x="260" y="36" text-anchor="middle">CAN_H</text><text class="cool-t" x="260" y="126" text-anchor="middle">CAN_L</text>`),
    debugTools: () => tiles([
      ["Bug", `<ellipse class="fill-red" cx="50" cy="34" rx="13" ry="17"/><path class="fill" d="M40 20A10 9 0 0 1 60 20Z"/><path d="M50 20V51M38 27L28 21M37 35H26M39 43L29 50M62 27L72 21M63 35H74M61 43L71 50M46 11L41 4M54 11L59 4"/>`],
      ["Breakpoint", `<circle class="fill-red" cx="50" cy="30" r="13"/>`], ["Inspect", magnifier],
      ["Waveform", `<path class="dash" d="M8 30H92"/><path class="ok" d="M8 30Q18 -4 29 30T50 30T71 30T92 30"/>`],
      ["Logic analyzer", `<path class="ok" d="M6 46H20V14H38V46H52V14H66V46H74V14H84V46H94"/>`],
      ["Multimeter", `<rect x="32" y="3" width="36" height="54" rx="5"/><rect x="38" y="9" width="24" height="13"/><circle cx="50" cy="35" r="8"/><path d="M50 35L55 30"/><circle class="fill" cx="43" cy="50" r="2"/><circle class="fill" cx="57" cy="50" r="2"/>`]]),
    debugLoop: () => {
      const s = ["Test", "Debug", "Fix", "Repeat"];
      return svg(520, 110, "Test, debug, fix, repeat", s.map((t, i) => {
        const x = 10 + i * 132;
        return `<rect x="${x}" y="10" width="100" height="44" rx="4"/><path class="ok thick" d="M${x + 11} 32l5 6l10 -13"/><text x="${x + 61}" y="38" text-anchor="middle">${t}</text>${i < 3 ? arrow(x + 103, 32, x + 129, 32) : ""}`;
      }).join("") + `<path d="M456 54V88H60"/>${arrow(60, 88, 60, 58)}`);
    },
    buildFlow: () => svg(520, 120, "Code, then build, then flash, then debug",
      `<path class="fill-hot" d="M30 15H62L76 29V71H30Z"/><path class="on-hot" d="M39 36H66M39 47H66M39 58H58"/>
       <g transform="translate(197 43)"><circle r="18"/><circle r="7"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path class="thick" transform="rotate(${a})" d="M0 -19V-27"/>`).join("")}</g>
       <rect class="chip" x="311" y="23" width="40" height="40" rx="3"/><path d="M319 15V23M331 15V23M343 15V23M319 63V71M331 63V71M343 63V71M303 31H311M303 43H311M303 55H311M351 31H359M351 43H359M351 55H359"/>
       <g transform="translate(414 12) scale(1.150)">${magnifier}</g>
       ${arrow(92, 43, 152, 43)}${arrow(238, 43, 290, 43)}${arrow(374, 43, 432, 43)}
       <text x="53" y="104" text-anchor="middle">Code</text><text x="197" y="104" text-anchor="middle">Build</text><text x="331" y="104" text-anchor="middle">Flash</text><text x="467" y="104" text-anchor="middle">Debug</text>`),
    gitBranches: () => svg(420, 170, "A main line with branches splitting off",
      `<path d="M40 140H380"/><path d="M100 140C140 140 130 85 170 85H380"/><path d="M210 85C250 85 240 30 280 30H380"/>
       <circle class="fill" cx="40" cy="140" r="9"/><circle class="fill" cx="100" cy="140" r="9"/><circle class="fill" cx="250" cy="140" r="9"/><circle class="fill" cx="380" cy="140" r="9"/>
       <circle class="fill-cool" cx="210" cy="85" r="9"/><circle class="fill-cool" cx="380" cy="85" r="9"/><circle class="fill-hot" cx="290" cy="30" r="9"/><circle class="fill-hot" cx="380" cy="30" r="9"/>`, "mid"),
    safetyIcons: () => tiles([
      ["Safety", `<path d="M50 4L72 11V28Q72 47 50 57Q28 47 28 28V11Z"/><path class="ok thick" d="M40 29L48 37L61 20"/>`],
      ["Security", `<path d="M39 27V17A11 11 0 0 1 61 17V27"/><rect class="fill-hot" x="32" y="27" width="36" height="28" rx="3"/><circle class="fill" cx="50" cy="38" r="3.500"/><path d="M50 40V47"/>`],
      ["Key", `<circle cx="30" cy="30" r="13"/><circle cx="26" cy="30" r="3"/><path class="thick" d="M43 30H84M84 30V41M73 30V39"/>`]])
  };
})();
