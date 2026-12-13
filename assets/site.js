/* =====================================================================
   Shared behaviour for every page. You normally do NOT need to edit this
   file — change assets/data.js instead.
   ===================================================================== */
(function () {
  "use strict";
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Theme (applied early to avoid flash) ---------- */
  const savedTheme = store.get("theme");
  const prefersDark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = savedTheme || (prefersDark ? "dark" : "light");

  /* ---------- Icons ---------- */
  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    mono: t => `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".18"/><text x="12" y="15.6" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="${t.length > 2 ? 7.5 : 9.5}" font-weight="600" fill="currentColor">${t}</text></svg>`
  };
  const profileIcon = { scholar: "GS", orcid: "iD", scopus: "Sc", researchgate: "RG", github: "&lt;/&gt;" };
  window.SiteIcons = ICON;

  /* ---------- Header & footer ---------- */
  const navItems = [
    ["home", "index.html", "Home"],
    ["publications", "publications.html", "Publications"],
    ["talks", "talks.html", "Talks"],
    ["education", "education.html", "Education"],
    ["teaching", "teaching.html", "Teaching & CV"],
    ["contact", "index.html#contact", "Contact"]
  ];
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `<div class="wrap">
      <a class="brand" href="${root}index.html"><span class="brand-mark">MU</span><span>${esc(site.title)}</span></a>
      <nav class="nav" id="nav" aria-label="Main">${navItems.map(([k, h, t]) => `<a href="${root}${h}"${k === page ? ' class="active" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
      <div class="header-tools">
        <button class="icon-btn" id="theme-toggle" aria-label="Toggle dark mode"></button>
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
      </div></div>`;
  document.body.prepend(header);
  const skip = document.createElement("a");
  skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
  document.body.prepend(skip);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="wrap"><span>© ${new Date().getFullYear()} ${esc(site.title)} · ${esc(currentPosition.shortInstitution)}, ${esc(currentPosition.location)}</span>
    <span>Last updated ${esc(site.lastUpdated)}<span id="visitor-count"></span> · <a href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false">Back to top ↑</a></span></div>`;
  document.body.append(footer);

  const themeBtn = $("#theme-toggle");
  const paintTheme = () => { const d = document.documentElement.dataset.theme === "dark"; themeBtn.innerHTML = d ? ICON.sun : ICON.moon; themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); };
  paintTheme();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; store.set("theme", next); paintTheme();
    document.dispatchEvent(new CustomEvent("themechange"));
  });
  const nav = $("#nav"), menuBtn = $("#menu-toggle");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open); menuBtn.innerHTML = open ? ICON.close : ICON.menu;
  });
  $$("a", nav).forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menuBtn.innerHTML = ICON.menu; }));
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Toast & clipboard ---------- */
  const toast = document.createElement("div"); toast.className = "toast"; toast.setAttribute("role", "status"); document.body.append(toast);
  let toastTimer;
  function notify(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 1800); }
  async function copyText(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch (_) {} t.remove(); }
    notify(msg || "Copied to clipboard");
  }
  window.copyText = copyText;

  /* ---------- Helpers for publications ---------- */
  const ME = "Moin Uddin";
  const allPapers = () => [...publications.map(p => ({ ...p, kind: "published" })), ...underReview.map(p => ({ ...p, kind: "review" }))];
  const paperUrl = p => p.doi ? `https://doi.org/${p.doi}` : (p.url || "");
  const authorsHTML = a => a.map(n => n === ME ? `<span class="me">${esc(n)}</span>` : esc(n)).join(", ").replace(/, ([^,]*)$/, " and $1");
  const venueText = p => {
    let s = `<i>${esc(p.journal)}</i>`;
    if (p.volume) s += `, ${esc(p.volume)}`;
    if (p.number) s += `(${esc(p.number)})`;
    if (p.article) s += `, Article ${esc(p.article)}`;
    if (p.pages) s += `, ${esc(p.pages)}`;
    return s;
  };
  const topicLabel = { riemannian: "Riemannian", variational: "Variational", complexity: "Complexity", splitting: "Splitting", newton: "Newton-type" };
  function bibtex(p) {
    const first = p.authors[0].split(" ").pop().replace(/[^A-Za-z]/g, "");
    const word = p.title.split(/\s+/).find(w => w.length > 3).replace(/[^A-Za-z]/g, "").toLowerCase();
    const auth = p.authors.map(n => { const parts = n.split(" "); const last = parts.pop(); return `${last}, ${parts.join(" ")}`; }).join(" and ");
    const f = [["author", auth], ["title", `{${p.title}}`], ["journal", p.kind === "review" ? "" : p.journal], ["year", p.year],
      ["volume", p.volume], ["number", p.number], ["pages", (p.pages || p.article || "").replace("–", "--")], ["doi", p.doi],
      ["eprint", p.arxiv], ["archivePrefix", p.arxiv ? "arXiv" : ""], ["note", p.kind === "review" ? `${p.status || "Under review"} at ${p.journal}` : ""]]
      .filter(([, v]) => v).map(([k, v]) => `  ${k.padEnd(13)} = {${v}}`).join(",\n");
    return `@${p.kind === "review" ? "unpublished" : "article"}{${first}${p.year}${word},\n${f}\n}`;
  }
  function plainCitation(p) {
    const a = p.authors.join(", ").replace(/, ([^,]*)$/, " and $1");
    let s = `${a}, ${p.title}, ${p.journal}`;
    if (p.volume) s += `, ${p.volume}`; if (p.number) s += `(${p.number})`;
    if (p.article) s += `, ${p.article}`; if (p.pages) s += `, ${p.pages}`;
    s += p.kind === "review" ? ` (${p.status || "under review"}).` : ` (${p.year}).`;
    if (p.doi) s += ` https://doi.org/${p.doi}`;
    return s;
  }
  window.Pub = { bibtex, plainCitation, allPapers };

  function pubCard(p, idx) {
    const url = paperUrl(p);
    const title = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title);
    const tags = (p.topics || []).map(t => `<span class="chip t-${t}">${topicLabel[t] || t}</span>`).join("");
    const links = [
      p.doi ? `<a class="chip" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">DOI ↗</a>` : (p.url ? `<a class="chip" href="${esc(p.url)}" target="_blank" rel="noopener">Link ↗</a>` : ""),
      p.arxiv ? `<a class="chip" href="https://arxiv.org/abs/${esc(p.arxiv)}" target="_blank" rel="noopener">arXiv ↗</a>` : ""
    ].join("");
    return `<article class="pub${p.kind === "review" ? " review" : ""}" data-idx="${idx}">
      <div class="yr">${p.kind === "review" ? "—" : esc(p.year)}${p.kind === "review" ? `<small>${esc(p.status || "Under review")}</small>` : ""}</div>
      <div>
        <h3>${title}</h3>
        <p class="authors">${authorsHTML(p.authors)}</p>
        <p class="venue">${p.kind === "review" ? `Submitted to <i>${esc(p.journal)}</i>` : venueText(p)}</p>
        <div class="meta">${tags}<span class="spacer"></span>${links}
          <button class="chip" data-act="bib" aria-expanded="false">BibTeX</button>
          <button class="chip" data-act="cite">Copy citation</button></div>
        <div class="bib"><pre>${esc(bibtex(p))}</pre><button class="chip" data-act="copybib" style="position:absolute;top:8px;right:8px;cursor:pointer">Copy</button></div>
      </div></article>`;
  }
  function wirePubActions(container, list) {
    container.addEventListener("click", e => {
      const b = e.target.closest("button[data-act]"); if (!b) return;
      const card = b.closest(".pub"); const p = list[+card.dataset.idx];
      if (b.dataset.act === "bib") { const box = $(".bib", card); const o = box.classList.toggle("open"); b.setAttribute("aria-expanded", o); }
      if (b.dataset.act === "copybib") copyText(bibtex(p), "BibTeX copied");
      if (b.dataset.act === "cite") copyText(plainCitation(p), "Citation copied");
    });
  }

  /* ---------- Renderers (any page can use these placeholders) ---------- */
  const R = {};
  R["profiles"] = el => { el.innerHTML = profiles.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener">${ICON.mono(profileIcon[p.icon] || p.name[0])}${esc(p.name)}</a>`).join(""); };
  R["role"] = el => { el.innerHTML = `<b>${esc(currentPosition.title)}</b>${esc(currentPosition.center)}<br>${esc(currentPosition.institution)}, ${esc(currentPosition.location)}`; };

  R["stats"] = el => {
    const countries = new Set([currentPosition.location.split(",").pop().trim(), ...Object.values(coauthors).map(c => c.country)]);
    const years = publications.map(p => +p.year);
    const items = [
      [publications.length, "Journal articles"],
      [underReview.length, "Under review"],
      [Object.keys(coauthors).length, "Co-authors"],
      [countries.size, "Countries of collaboration"],
      [talks.filter(t => t.type === "talk").length, "Conference talks"]
    ];
    el.innerHTML = items.map(([n, l]) => `<div class="stat"><strong data-count="${n}">${n}</strong><span>${l}</span></div>`).join("");
    el.title = `Publications ${Math.min(...years)}–${Math.max(...years)}`;
  };

  R["pubs-featured"] = el => {
    const list = publications.slice(0, 3).map(p => ({ ...p, kind: "published" }));
    el.innerHTML = list.map(pubCard).join(""); wirePubActions(el, list);
  };

  R["news"] = el => {
    const thisYear = new Date().getFullYear();
    const auto = publications.filter(p => +p.year >= thisYear - 1).map(p => ({ date: p.year, tag: "Paper", text: `<i>${esc(p.title)}</i> — ${esc(p.journal)}.`, link: paperUrl(p) }));
    if (+currentPosition.startYear >= thisYear - 1) auto.push({ date: currentPosition.startYear, tag: "Position", text: `Joined ${esc(currentPosition.institution)} as ${esc(currentPosition.title)}.` });
    const manual = news.map(n => ({ ...n, tag: n.tag || "Update", text: esc(n.text) }));
    const items = [...manual, ...auto].slice(0, 6);
    el.innerHTML = items.map(n => `<div class="news-item"><time>${esc(n.date)}</time><p>${n.link ? `<a href="${n.link.startsWith("http") ? esc(n.link) : root + esc(n.link)}"${n.link.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${n.text}</a>` : n.text}</p></div>`).join("");
  };

  R["positions"] = el => { el.innerHTML = positions.map(p => `<li><div class="when">${esc(p.years)}</div><div class="what">${esc(p.role)}</div><div class="where">${esc(p.place)}</div></li>`).join(""); };

  R["talks"] = el => {
    const label = { talk: "Contributed talk", workshop: "Participant", visit: "Research visit" };
    el.innerHTML = talks.map(t => `<div class="talk"><time>${esc(t.date)}</time><div><h3>${esc(t.title)}</h3><p>${esc(t.event)}</p><p class="muted">${esc(t.place)}</p></div><span class="chip${t.type === "talk" ? " t-variational" : t.type === "visit" ? " t-riemannian" : ""}">${label[t.type] || t.type}</span></div>`).join("");
  };
  R["talks-short"] = el => {
    el.innerHTML = talks.filter(t => t.type !== "workshop").slice(0, 4).map(t => `<li><div class="when">${esc(t.date)}</div><div class="what">${esc(t.title)}</div><div class="where">${esc(t.place)}</div></li>`).join("");
  };
  R["service"] = el => { el.innerHTML = service.map(s => `<li><div class="when">${esc(s.since)} – present</div><div class="what">${esc(s.role)}</div><div class="where"><i>${esc(s.journal)}</i></div></li>`).join(""); };

  R["emails"] = el => {
    const labels = ["Institutional", "Personal"];
    el.innerHTML = emails.map((m, i) => `<div class="mail-row"><small>${labels[i] || "Email"}</small><a href="mailto:${esc(m)}">${esc(m)}</a><button class="icon-btn" data-copy="${esc(m)}" aria-label="Copy ${esc(m)}">${ICON.copy}</button></div>`).join("");
    el.addEventListener("click", e => { const b = e.target.closest("[data-copy]"); if (b) copyText(b.dataset.copy, "Email address copied"); });
  };

  /* Collaboration network (radial SVG built from the publication list). */
  R["network"] = (el) => {
    const papers = allPapers();
    const counts = {}, pairs = {};
    papers.forEach(p => {
      const co = p.authors.filter(a => a !== ME);
      co.forEach(a => counts[a] = (counts[a] || 0) + 1);
      for (let i = 0; i < co.length; i++) for (let j = i + 1; j < co.length; j++) { const k = [co[i], co[j]].sort().join("|"); pairs[k] = (pairs[k] || 0) + 1; }
    });
    const names = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const W = 560, H = 480, cx = W / 2, cy = 250, r = 165;
    const pos = {}; names.forEach((n, i) => { const t = -Math.PI / 2 + i * 2 * Math.PI / names.length; pos[n] = [cx + r * Math.cos(t), cy + r * Math.sin(t), t]; });
    let svg = `<svg class="network" viewBox="0 0 ${W} ${H}" role="img" aria-label="Co-author network"><circle class="ring" cx="${cx}" cy="${cy}" r="${r}"/>`;
    Object.entries(pairs).forEach(([k, w]) => { const [a, b] = k.split("|"); svg += `<line class="edge" data-a="${esc(a)}" data-b="${esc(b)}" x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke-opacity=".7" stroke-dasharray="3 4"/>`; });
    names.forEach(n => { svg += `<line class="edge" data-a="${esc(n)}" data-b="${ME}" x1="${cx}" y1="${cy}" x2="${pos[n][0]}" y2="${pos[n][1]}" style="stroke-width:${1 + counts[n] * 0.9}"/>`; });
    names.forEach(n => {
      const [x, y, t] = pos[n]; const rad = 14 + counts[n] * 2.2; const right = Math.cos(t) > 0.2, left = Math.cos(t) < -0.2;
      const top = !right && !left && Math.sin(t) < 0;
      const lx = x + (right ? rad + 8 : left ? -rad - 8 : 0), ly = y + (!right && !left ? (top ? -rad - 24 : rad + 18) : 4);
      const anchor = right ? "start" : left ? "end" : "middle";
      const c = coauthors[n] || {};
      svg += `<g class="node" data-name="${esc(n)}" tabindex="0"><title>${esc(c.full || n)} — ${counts[n]} joint paper${counts[n] > 1 ? "s" : ""}</title><circle cx="${x}" cy="${y}" r="${rad}"/><text class="cnt" x="${x}" y="${y + 4}" text-anchor="middle">${counts[n]}</text><text x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(n)}</text>${c.country ? `<text x="${lx}" y="${ly + 14}" text-anchor="${anchor}" style="font:10px var(--mono);fill:var(--ink-3)">${esc(c.country)}</text>` : ""}</g>`;
    });
    svg += `<g class="node center"><circle cx="${cx}" cy="${cy}" r="30"/><text x="${cx}" y="${cy + 4}" text-anchor="middle">MU</text></g></svg>`;
    el.innerHTML = svg;
    const list = $('[data-render="coauthors"]');
    if (list) list.innerHTML = names.map(n => { const c = coauthors[n] || {}; const nm = c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.full || n)}</a>` : esc(c.full || n); return `<li data-name="${esc(n)}"><span><b>${nm}</b><small>${esc([c.affiliation, c.note].filter(Boolean).join(" · "))}</small></span><span class="flag">${esc(c.country || "")}<br>${counts[n]} paper${counts[n] > 1 ? "s" : ""}</span></li>`; }).join("");
    const hl = name => {
      $$(".node", el).forEach(g => g.classList.toggle("hl", g.dataset.name === name));
      $$(".edge", el).forEach(l => l.classList.toggle("hl", !!name && (l.dataset.a === name || l.dataset.b === name) && (l.dataset.b === ME || l.dataset.a === ME)));
      if (list) $$("li", list).forEach(li => li.classList.toggle("hl", li.dataset.name === name));
    };
    [el, list].filter(Boolean).forEach(c => {
      c.addEventListener("mouseover", e => { const t = e.target.closest("[data-name]"); hl(t ? t.dataset.name : null); });
      c.addEventListener("mouseleave", () => hl(null));
      c.addEventListener("focusin", e => { const t = e.target.closest("[data-name]"); if (t) hl(t.dataset.name); });
    });
  };

  /* Full publication list with search + filters (publications page). */
  R["pubs-all"] = el => {
    const list = allPapers();
    const state = { q: "", topic: "all" };
    const topics = ["all", ...new Set(list.flatMap(p => p.topics || []))];
    const bar = $('[data-render="pub-toolbar"]');
    if (bar) {
      bar.innerHTML = `<label class="search">${ICON.search}<input type="search" placeholder="Search titles, co-authors, journals…" aria-label="Search publications"></label>
        <div class="filters" role="group" aria-label="Filter by topic">${topics.map(t => `<button data-topic="${t}" aria-pressed="${t === "all"}">${t === "all" ? "All" : topicLabel[t] || t}</button>`).join("")}</div>
        <button class="btn btn-ghost btn-sm" id="dl-bib">${ICON.download} .bib</button>`;
      $("input", bar).addEventListener("input", e => { state.q = e.target.value.toLowerCase().trim(); draw(); });
      $(".filters", bar).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; state.topic = b.dataset.topic; $$(".filters button", bar).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
      $("#dl-bib", bar).addEventListener("click", () => {
        const blob = new Blob([list.map(bibtex).join("\n\n") + "\n"], { type: "text/plain" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "moin-uddin-publications.bib"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        notify("Downloaded BibTeX file");
      });
    }
    const note = $('[data-render="pub-count"]');
    function draw() {
      const shown = list.map((p, i) => [p, i]).filter(([p]) =>
        (state.topic === "all" || (p.topics || []).includes(state.topic)) &&
        (!state.q || [p.title, p.journal, p.authors.join(" "), p.year].join(" ").toLowerCase().includes(state.q)));
      let html = "", lastGroup = null;
      shown.forEach(([p, i]) => {
        const g = p.kind === "review" ? "Under review" : p.year;
        if (g !== lastGroup) { html += `<div class="year-head">${g}</div>`; lastGroup = g; }
        html += pubCard(p, i);
      });
      el.innerHTML = html || `<p class="muted">No papers match this search.</p>`;
      if (note) note.textContent = `Showing ${shown.length} of ${list.length} papers`;
    }
    wirePubActions(el, list); draw();
  };

  $$("[data-render]").forEach(el => { const f = R[el.dataset.render]; if (f && !["coauthors", "pub-toolbar", "pub-count"].includes(el.dataset.render)) f(el); });

  /* ---------- Count-up numbers & reveal on scroll ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return; const t = en.target; io.unobserve(t);
      t.classList.add("in");
      $$("[data-count]", t).forEach(n => { const end = +n.dataset.count; let s = null; const step = ts => { s ??= ts; const k = Math.min(1, (ts - s) / 900); n.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
    }), { threshold: 0.12 });
    $$(".reveal").forEach(el => io.observe(el));
  } else $$(".reveal").forEach(el => el.classList.add("in"));

  /* ---------- Optional visitor counter (GoatCounter) ---------- */
  if (site.goatcounter) {
    const s = document.createElement("script"); s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = `https://${site.goatcounter}.goatcounter.com/count`; document.body.append(s);
    fetch(`https://${site.goatcounter}.goatcounter.com/counter/TOTAL.json`).then(r => r.json()).then(d => { $("#visitor-count").textContent = ` · ${d.count} visits`; }).catch(() => {});
  }
})();
