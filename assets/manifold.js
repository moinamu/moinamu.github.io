/* =====================================================================
   Interactive hero: Riemannian gradient descent on the unit sphere S².
   Minimises the Rayleigh quotient f(x) = xᵀAx, whose minimisers ±v₁ are
   eigenvectors of the smallest eigenvalue. Each step moves along a geodesic
   (exponential map) in the direction of −grad f(x), the projection of the
   Euclidean gradient onto the tangent space T_x S².
   Drag to rotate · click the sphere to pick a new starting point.
   ===================================================================== */
(function () {
  const canvas = document.getElementById("manifold");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const hud = document.getElementById("manifold-readout");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- small linear algebra ---- */
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sc = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const nrm = a => Math.hypot(a[0], a[1], a[2]);
  const unit = a => sc(a, 1 / nrm(a));
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const matVec = (M, v) => [dot(M[0], v), dot(M[1], v), dot(M[2], v)];

  /* A = Q diag(λ) Qᵀ with a tilted eigenbasis */
  const lam = [0.55, 1.6, 3.0];
  const q1 = unit([0.55, -0.45, 0.70]);
  const q2 = unit(cross(q1, [0, 0, 1]));
  const q3 = cross(q1, q2);
  const Q = [q1, q2, q3];
  const A = [0, 1, 2].map(i => [0, 1, 2].map(j => Q.reduce((s, q, k) => s + lam[k] * q[i] * q[j], 0)));
  const f = x => dot(x, matVec(A, x));
  const grad = x => { const Ax = matVec(A, x); return sc(add(Ax, sc(x, -dot(x, Ax))), 2); };   // P_x(∇f) = 2(Ax − (xᵀAx)x)
  const expMap = (x, v) => { const t = nrm(v); if (t < 1e-12) return x; return add(sc(x, Math.cos(t)), sc(v, Math.sin(t) / t)); };
  const fmin = lam[0], fmax = lam[2];

  /* Armijo backtracking along the geodesic */
  function step(x) {
    const g = grad(x), gg = dot(g, g); let a = 0.35;
    while (f(expMap(x, sc(g, -a))) > f(x) - 1e-4 * a * gg && a > 1e-4) a *= 0.5;
    return expMap(x, sc(g, -a));
  }

  /* ---- view ---- */
  let yaw = 0.6, pitch = 0.2, W = 0, H = 0, R = 0, dpr = 1;
  function resize() {
    const r = canvas.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; R = Math.min(W, H) * 0.36;
  }
  function view(p) {  // rotate world → camera (y-up, z towards viewer)
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = cy * p[0] + sy * p[1], y1 = -sy * p[0] + cy * p[1], z1 = p[2];
    return [x1, sp * y1 + cp * z1, cp * y1 - sp * z1];   // [screen x, screen y (up), depth; depth < 0 faces viewer]
  }
  function proj(p) { const v = view(p); return [W / 2 + R * v[0], H / 2 - R * v[1], v[2]]; }
  function unview(sx, sy) {  // screen → point on the visible hemisphere (or null)
    const x = (sx - W / 2) / R, y = -(sy - H / 2) / R, r2 = x * x + y * y; if (r2 > 1) return null;
    const z = -Math.sqrt(1 - r2);                       // depth of the visible hemisphere
    const cy = Math.cos(yaw), sy2 = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y1 = sp * y + cp * z, z1 = cp * y - sp * z;   // invert the pitch
    return unit([cy * x - sy2 * y1, sy2 * x + cy * y1, z1]);
  }

  /* Fibonacci point cloud coloured by f */
  const cloud = []; const N = 1500;
  for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), t = i * Math.PI * (3 - Math.sqrt(5)); const p = [r * Math.cos(t), y, r * Math.sin(t)]; cloud.push([p, (f(p) - fmin) / (fmax - fmin)]); }
  /* Colours for light and dark themes */
  const PAL = {
    light: { glow: "rgba(29,63,94,.07)", glow0: "rgba(29,63,94,0)", s0: "#ffffff", s1: "#d9e3ed", rim: "rgba(29,63,94,.35)",
             gf: "rgba(29,63,94,.16)", gb: "rgba(29,63,94,.04)", path: "#1d3f5e", pathB: "rgba(29,63,94,.18)",
             cur: "#9a7b4f", plane: "rgba(154,123,79,.14)", planeS: "rgba(154,123,79,.75)", arrow: "#7d6240",
             opt: "#3f7d5a", optRing: "63,125,90", label: "#1d3f5e", cloud: [[63,125,90],[109,143,179],[200,213,226]] },
    dark:  { glow: "rgba(156,192,228,.10)", glow0: "rgba(156,192,228,0)", s0: "#22364b", s1: "#0e1822", rim: "rgba(255,255,255,.28)",
             gf: "rgba(255,255,255,.12)", gb: "rgba(255,255,255,.04)", path: "#e6e9ee", pathB: "rgba(255,255,255,.16)",
             cur: "#d2b37f", plane: "rgba(210,179,127,.16)", planeS: "rgba(210,179,127,.8)", arrow: "#e3c99c",
             opt: "#74b892", optRing: "116,184,146", label: "#e6e9ee", cloud: [[116,184,146],[110,150,195],[70,95,125]] }
  };
  const pal = () => PAL[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];
  const colour = (s, a) => {  // low f → green, high f → pale
    const [c0, c1, c2] = pal().cloud;
    const m = s < .5 ? [c0, c1, s / .5] : [c1, c2, (s - .5) / .5];
    const c = m[0].map((v, i) => Math.round(v + (m[1][i] - v) * m[2]));
    return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  };
  const graticule = [];
  for (let k = -2; k <= 2; k++) { const la = k * Math.PI / 6, ring = []; for (let i = 0; i <= 96; i++) { const t = i / 96 * 2 * Math.PI; ring.push([Math.cos(la) * Math.cos(t), Math.cos(la) * Math.sin(t), Math.sin(la)]); } graticule.push(ring); }
  for (let k = 0; k < 6; k++) { const lo = k * Math.PI / 6, ring = []; for (let i = 0; i <= 96; i++) { const t = i / 96 * 2 * Math.PI; ring.push([Math.cos(t) * Math.cos(lo), Math.cos(t) * Math.sin(lo), Math.sin(t)]); } graticule.push(ring); }

  /* ---- optimisation state ---- */
  let iterates = [], target = null, anim = 0, hold = 0, done = false;
  const xstar = x => dot(x, q1) >= 0 ? q1 : sc(q1, -1);
  function randomStart() {   // a start point on the visible side whose limit point is also visible
    let p;
    for (let i = 0; i < 800; i++) {
      p = unit([Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1]);
      const c = dot(p, q1);
      if (Math.abs(c) > 0.05 && Math.abs(c) < 0.45 && view(p)[2] < -0.3 && view(xstar(p))[2] < -0.15) return p;
    }
    return p;
  }
  function restart(x0) { iterates = [x0 || randomStart()]; target = step(iterates[0]); anim = 0; hold = 0; done = false; }
  restart();

  const slerp = (a, b, t) => { const c = Math.min(1, Math.max(-1, dot(a, b))), w = Math.acos(c); if (w < 1e-9) return a; return add(sc(a, Math.sin((1 - t) * w) / Math.sin(w)), sc(b, Math.sin(t * w) / Math.sin(w))); };
  function arc(a, b, draw) { const n = 18; for (let i = 0; i < n; i++) draw(slerp(a, b, i / n), slerp(a, b, (i + 1) / n)); }

  function line(p, q, style, w) { ctx.strokeStyle = style; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  function label(txt, sub, p, color) {
    ctx.font = `italic 600 ${15}px "Source Serif 4", Georgia, serif`; ctx.fillStyle = color; ctx.fillText(txt, p[0] + 10, p[1] - 9);
    if (sub) { const w = ctx.measureText(txt).width; ctx.font = `italic 600 10px "Source Serif 4", Georgia, serif`; ctx.fillText(sub, p[0] + 10 + w, p[1] - 5); }
  }

  function render(t) {
    const P = pal();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // glow + sphere body
    let g = ctx.createRadialGradient(W / 2, H / 2, R * .6, W / 2, H / 2, R * 1.5);
    g.addColorStop(0, P.glow); g.addColorStop(1, P.glow0);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(W / 2 - R * .35, H / 2 - R * .4, R * .1, W / 2, H / 2, R);
    g.addColorStop(0, P.s0); g.addColorStop(1, P.s1);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, H / 2, R, 0, 7); ctx.fill();

    // back graticule faint, front graticule brighter
    graticule.forEach(ring => { for (let i = 0; i < ring.length - 1; i++) { const a = proj(ring[i]), b = proj(ring[i + 1]); const front = a[2] < 0; line(a, b, front ? P.gf : P.gb, 1); } });
    // point cloud (front only)
    for (const [p, s] of cloud) { const v = proj(p); if (v[2] < 0) { ctx.fillStyle = colour(s, 0.35 + 0.55 * (-v[2])); ctx.fillRect(v[0] - 1.1, v[1] - 1.1, 2.2, 2.2); } }
    ctx.strokeStyle = P.rim; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(W / 2, H / 2, R, 0, 7); ctx.stroke();

    // optimum (both antipodal minimisers; the one we approach is highlighted)
    const xs = xstar(iterates[iterates.length - 1]);
    [q1, sc(q1, -1)].forEach(m => {
      const v = proj(m); if (v[2] >= 0) return;
      const main = m === xs || dot(m, xs) > .99;
      const pulse = (Math.sin(t / 400) + 1) / 2;
      ctx.strokeStyle = `rgba(${P.optRing},${main ? .45 + .4 * pulse : .3})`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(v[0], v[1], 7 + (main ? 6 * pulse : 0), 0, 7); ctx.stroke();
      ctx.fillStyle = P.opt; ctx.beginPath(); ctx.arc(v[0], v[1], 4, 0, 7); ctx.fill();
      if (main) label("x", "★", v, P.opt);
    });

    // path of iterates (geodesic arcs)
    const pts = iterates.slice(); const cur = target ? slerp(iterates[iterates.length - 1], target, anim) : iterates[iterates.length - 1];
    const drawSeg = (a, b) => { const p = proj(a), q = proj(b); line(p, q, p[2] < 0 ? P.path : P.pathB, 2); };
    for (let i = 0; i < pts.length - 1; i++) arc(pts[i], pts[i + 1], drawSeg);
    if (target) arc(iterates[iterates.length - 1], cur, drawSeg);
    pts.forEach((p, i) => { const v = proj(p); ctx.fillStyle = v[2] < 0 ? P.path : P.pathB; ctx.beginPath(); ctx.arc(v[0], v[1], i === 0 ? 4.5 : 3, 0, 7); ctx.fill(); });
    const v0 = proj(pts[0]); if (v0[2] < 0) label("x", "0", v0, P.label);

    // tangent plane + negative Riemannian gradient at the current point
    const vc = proj(cur);
    if (vc[2] < 0) {
      const gr = grad(cur), gn = nrm(gr);
      let u = gn > 1e-6 ? sc(gr, 1 / gn) : unit(cross(cur, [0, 0, 1])); const w = cross(cur, u);
      const s = 0.24, corners = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => proj(add(cur, add(sc(u, a * s), sc(w, b * s)))));
      ctx.fillStyle = P.plane; ctx.strokeStyle = P.planeS; ctx.lineWidth = 1;
      ctx.beginPath(); corners.forEach((c, i) => i ? ctx.lineTo(c[0], c[1]) : ctx.moveTo(c[0], c[1])); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (gn > 2e-3) {
        const L = Math.min(0.42, 0.12 + gn * 0.12), tip = proj(add(cur, sc(u, -L)));
        line(vc, tip, P.arrow, 2);
        const ang = Math.atan2(tip[1] - vc[1], tip[0] - vc[0]);
        ctx.fillStyle = P.arrow; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]);
        ctx.lineTo(tip[0] - 9 * Math.cos(ang - .4), tip[1] - 9 * Math.sin(ang - .4)); ctx.lineTo(tip[0] - 9 * Math.cos(ang + .4), tip[1] - 9 * Math.sin(ang + .4)); ctx.fill();
      }
      ctx.fillStyle = P.cur; ctx.beginPath(); ctx.arc(vc[0], vc[1], 5.5, 0, 7); ctx.fill();
      ctx.strokeStyle = P.s0; ctx.lineWidth = 1.5; ctx.stroke();
      const ctxt = corners[0]; ctx.font = `italic 12px "Source Serif 4", Georgia, serif`; ctx.fillStyle = P.planeS; ctx.fillText("Tₓ𝓜", ctxt[0] + 4, ctxt[1]);
    }
    if (hud) {
      const k = iterates.length - 1, x = cur;
      hud.innerHTML = `k = <b>${k}</b> &nbsp; f(x<sub>k</sub>) = <b>${f(x).toFixed(4)}</b><br>‖grad f(x<sub>k</sub>)‖ = <b>${nrm(grad(x)).toExponential(2)}</b>${done ? ' &nbsp;<b style="color:var(--green)">converged</b>' : ""}`;
    }
  }

  /* ---- loop ---- */
  let last = 0, running = true, autoSpin = true, dragging = false;
  function tick(t) {
    const dt = Math.min(50, t - (last || t)); last = t;
    if (!dragging && autoSpin && !reduce) yaw += dt * 0.00012;
    if (!done) {
      anim += dt / 420;
      if (anim >= 1) {
        iterates.push(target); anim = 0;
        if (nrm(grad(target)) < 2e-3 || iterates.length > 60) { done = true; target = null; }
        else target = step(target);
      }
    } else if (!reduce) { hold += dt; if (hold > 3200) restart(); }
    render(t);
    if (running) requestAnimationFrame(tick);
  }

  /* ---- interaction ---- */
  let down = null;
  canvas.addEventListener("pointerdown", e => { down = { x: e.clientX, y: e.clientY, yaw, pitch, moved: false }; canvas.setPointerCapture(e.pointerId); dragging = true; });
  canvas.addEventListener("pointermove", e => {
    if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) down.moved = true;
    yaw = down.yaw + dx * 0.008; pitch = Math.max(-1.3, Math.min(1.3, down.pitch + dy * 0.008));
    if (!running) render(performance.now());
  });
  canvas.addEventListener("pointerup", e => {
    if (down && !down.moved) { const r = canvas.getBoundingClientRect(); const p = unview(e.clientX - r.left, e.clientY - r.top); if (p) { restart(p); autoSpin = false; } }
    down = null; dragging = false;
  });
  canvas.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); restart(); } });

  resize(); addEventListener("resize", () => { resize(); render(performance.now()); });
  document.addEventListener("themechange", () => render(performance.now()));
  if (reduce) { // static: show a converged run
    while (!done) { iterates.push(target); if (nrm(grad(target)) < 2e-3 || iterates.length > 60) { done = true; target = null; } else target = step(target); }
    running = false; render(0);
  } else {
    const io = new IntersectionObserver(([en]) => { const vis = en.isIntersecting; if (vis && !running) { running = true; last = 0; requestAnimationFrame(tick); } running = vis; });
    io.observe(canvas); requestAnimationFrame(tick);
  }
})();
