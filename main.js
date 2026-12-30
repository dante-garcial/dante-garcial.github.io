{
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
const safe = url => /^(https?:|mailto:|\/(?!\/)|[\w-]+[/.])/i.test(url) && !/^(javascript|data|vbscript):/i.test(url);
const link = (text, url) => { const a = el("a", text); if (safe(url)) a.href = url; return a; };
const load = async name => { const r = await fetch(`data/${name}.json`, { cache: "no-cache" }); if (!r.ok) throw new Error(name); return r.json(); };
const row = items => { const p = el("p", "", "links"); items.forEach(x => p.append(link(x.text, x.url))); return p; };

const showProfile = d => {
  $("lead").textContent = d.lead;
  for (const id of ["heroLinks", "footLinks"])
    for (const [text, url] of [["GitHub", d.github], ["LinkedIn", d.linkedin], ["CV (PDF)", d.cv]]) if (url) $(id).append(link(text, url));
  $("email").append(link(d.email, "mailto:" + d.email));
  for (const a of d.awards || []) {
    const li = el("li"), s = el("span", a.title);
    if (a.note) s.append(el("small", a.note));
    li.append(el("strong", a.place), s); $("awardList").append(li);
  }
  if (!d.awards?.length) { $("awards").hidden = true; document.querySelector('nav a[href="#awards"]').hidden = true; }
  for (const a of d.about || []) { const b = el("div"); b.append(el("dt", a.title), el("dd", a.text)); $("aboutList").append(b); }
};

const showProjects = d => {
  const groups = new Map();                        // sections appear in the order of their first project
  for (const p of d.projects || []) groups.set(p.category, [...(groups.get(p.category) || []), p]);
  for (const [name, list] of groups) {
    const box = el("div", "", "group"); box.append(el("h3", name));
    for (const p of list) {
      const item = el("article", "", "project"), head = el("div"), body = el("div");
      head.append(el("h4", p.title)); if (p.meta) head.append(el("small", p.meta));
      for (const t of [p.summary, p.role, p.result]) if (t) body.append(el("p", t));
      if (p.tools?.length) body.append(el("p", p.tools.join(", "), "tools"));
      const urls = [...(p.files || []), ...(p.links || [])].filter(x => x.url);
      if (urls.length) body.append(row(urls));
      const pics = (p.gallery || []).filter(g => g.image && safe(g.image));
      if (pics.length) {
        const g = el("div", "", "gallery");
        for (const x of pics) {
          const f = el("figure"), a = el("a"), i = el("img");
          a.href = i.src = x.image; i.alt = x.caption || p.title; i.loading = "lazy"; a.append(i); f.append(a);
          if (x.caption) f.append(el("figcaption", x.caption));
          g.append(f);
        }
        body.append(g);
      }
      if (p.details) {
        const more = el("details"); more.append(el("summary", "Read the documentation"));
        p.details.split(/\n\s*\n/).forEach(t => more.append(el("p", t))); body.append(more);
      }
      item.append(head, body); box.append(item);
    }
    $("groups").append(box);
  }
};
load("profile").then(showProfile).catch(console.error);
load("projects").then(showProjects).catch(e => { console.error(e); $("groups").append(el("p", "The project list could not be loaded. Please reload the page.")); });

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
