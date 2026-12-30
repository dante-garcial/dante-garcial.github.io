{
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const link = (text, url) => { const a = el("a", text); a.href = url; return a; };

/* Links */
for (const id of ["heroLinks", "footLinks"])
  for (const [text, url] of [["GitHub", PROFILE.github], ["LinkedIn", PROFILE.linkedin], ["CV (PDF)", PROFILE.cv]])
    if (url) document.getElementById(id).append(link(text, url));

/* Projects */
for (const g of GROUPS) {
  if (!g.projects.length) continue;
  const box = el("div", "", "group");
  box.append(el("h3", g.name));
  for (const p of g.projects) {
    const item = el("article", "", "project"), head = el("div"), body = el("div");
    head.append(el("h4", p.title));
    if (p.meta) head.append(el("small", p.meta));
    for (const t of [p.summary, p.role, p.result]) if (t) body.append(el("p", t));
    if (p.tools?.length) body.append(el("p", p.tools.join(", "), "tools"));
    if (p.links?.length) { const l = el("p", "", "links"); p.links.forEach(x => l.append(link(x.text, x.url))); body.append(l); }
    if (p.image) { const i = el("img"); i.src = p.image; i.alt = p.alt || p.title; i.loading = "lazy"; body.append(i); }
    item.append(head, body); box.append(item);
  }
  document.getElementById("groups").append(box);
}

/* Simulated motor burn (t in s, thrust in N) with repeatable Gaussian noise */
let seed = 7;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
const thrust = t => t < .4 ? 0 : (1 - Math.exp(-(t - .4) / .09)) * (150 + 45 * Math.sin((t - .4) * 1.15)) / (1 + Math.exp((t - 3.1) / .1));
const T = 4, N = 260, NOISE = 16;
const samples = Array.from({ length: N }, (_, i) => { const t = i * T / (N - 1); return { t, z: thrust(t) + NOISE * gauss() }; });

/* One-dimensional Kalman filter, random-walk model */
const Q = 60, R = NOISE ** 2;           // process and measurement variance
let x = 0, P = R;
for (const s of samples) {
  P += Q;                               // predict
  const K = P / (P + R);                // gain
  x += K * (s.z - x);                   // update
  P *= 1 - K;
  s.x = x;
}

const svg = document.getElementById("plot");
const draw = () => {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
  const L = 44, B = 34, top = 10, X = t => L + t / T * (W - L - 8), Y = v => H - B - (v + 40) / 280 * (H - B - top);
  const txt = (x, y, s, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" fill="#d3dcf6" font-size="13">${s}</text>`;
  let out = "";
  for (const v of [0, 100, 200]) out += `<line x1="${L}" x2="${W - 8}" y1="${Y(v)}" y2="${Y(v)}" stroke="#fff" stroke-opacity=".22"/>` + txt(L - 8, Y(v) + 4, v, "end");
  for (const t of [0, 1, 2, 3]) out += txt(X(t), H - 10, t);
  out += txt(W - 8, H - 10, "Time (s)", "end") + txt(L + 4, Y(200) - 8, "Thrust (N)", "start");
  out += samples.map(s => `<circle cx="${X(s.t).toFixed(1)}" cy="${Y(s.z).toFixed(1)}" r="2" fill="#9db6ff"/>`).join("");
  out += `<polyline fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" points="${samples.map(s => X(s.t).toFixed(1) + "," + Y(s.x).toFixed(1)).join(" ")}"/>`;
  svg.innerHTML = out;
};
const ro = new ResizeObserver(draw); ro.observe(svg); draw();
}
