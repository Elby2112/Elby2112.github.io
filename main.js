(() => {
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // highlight anything still marked TODO
  const t = (s) => (String(s ?? "").startsWith("TODO") ? `<mark class="todo">${esc(s)}</mark>` : esc(s));
  const ext = (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`;

  /* ── simple text fields ── */
  document.querySelectorAll("[data-k]").forEach((el) => (el.innerHTML = t(C[el.dataset.k])));
  $("#year").textContent = new Date().getFullYear();
  $("#mail-btn").href = `mailto:${C.links.email}`;

  /* ── photo (hidden if the file is missing) ── */
  [$("#photo"), $("#nav-avatar")].forEach((img) => {
    if (!C.photo) { img.hidden = true; return; }
    img.onerror = () => { img.hidden = true; $(".hero").classList.add("no-photo"); };
    img.src = C.photo;
  });
  if (!C.photo) $(".hero").classList.add("no-photo");

  /* ── CV button: appears only when the PDF exists ── */
  fetch(C.cv, { method: "HEAD" })
    .then((r) => { if (r.ok && (r.headers.get("content-type") || "").includes("pdf")) { $("#cv-link").href = C.cv; $("#cv-link").hidden = false; } })
    .catch(() => {});

  /* ── social icons ── */
  const icons = {
    github: "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3",
    linkedin: "M20.4 20.5h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
    medium: "M13.5 12a6.8 6.8 0 1 1-13.5 0 6.8 6.8 0 0 1 13.5 0zm7.5 0c0 3.5-1.5 6.4-3.4 6.4s-3.4-2.9-3.4-6.4 1.5-6.4 3.4-6.4S21 8.5 21 12zm3 0c0 3.2-.5 5.8-1.2 5.8s-1.2-2.6-1.2-5.8.5-5.8 1.2-5.8S24 8.8 24 12z",
    youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z",
    email: "M20 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z",
  };
  const names = { github: "GitHub", linkedin: "LinkedIn", medium: "Medium", youtube: "YouTube", email: "Email" };
  const socialHTML = ["github", "linkedin", "medium", "youtube", "email"]
    .map((k) => {
      const href = k === "email" ? `mailto:${C.links.email}` : C.links[k];
      const tgt = k === "email" ? "" : ' target="_blank" rel="noopener"';
      return `<li><a href="${esc(href)}"${tgt} aria-label="${names[k]}" title="${names[k]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg></a></li>`;
    })
    .join("");
  $("#socials").innerHTML = socialHTML;
  $("#socials-footer").innerHTML = socialHTML;

  /* ── about, timeline, highlights (shared by both views) ── */
  $("#about-text").innerHTML = C.about.map((p) => `<p>${t(p)}</p>`).join("");

  const tItem = (title, org, dates, points) => `<div class="t-item">
      <div class="t-head"><h4>${t(title)}</h4><span>${t(dates)}</span></div>
      <p class="t-org">${t(org)}</p>
      ${points?.length ? `<ul>${points.map((p) => `<li>${t(p)}</li>`).join("")}</ul>` : ""}
    </div>`;
  $("#exp-list").innerHTML = C.experience.map((e) => tItem(e.role, e.org, e.dates, e.points)).join("");
  $("#edu-list").innerHTML = C.education.map((e) => tItem(e.degree, e.org, e.dates)).join("");
  $("#lang-list").innerHTML = C.languages.map((l) => `<li>${t(l)}</li>`).join("");
  $("#highlight-list").innerHTML = C.highlights
    .map((h) => `<div class="hl"><span class="icon" aria-hidden="true">${h.icon}</span><h3>${t(h.title)}</h3><p>${t(h.text)}</p></div>`)
    .join("");

  /* ── videos (every project with a YouTube id) ── */
  const yt = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  $("#video-list").innerHTML = C.projects
    .filter((p) => p.video)
    .map((p) => `<a class="video" href="https://www.youtube.com/watch?v=${esc(p.video)}" target="_blank" rel="noopener">
        <div class="thumb"><img src="${yt(p.video)}" alt="" loading="lazy" /><span class="play">▶ Demo</span></div>
        <h4>${t(p.title)}: demo</h4></a>`)
    .join("");

  /* ── a small drawing for projects without a video ── */
  const art = (seed, side) => {
    let x = seed * 7919;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    if (side === "data") {
      const bars = Array.from({ length: 9 }, (_, i) => {
        const h = 25 + rnd() * 70;
        return `<rect x="${22 + i * 20}" y="${120 - h}" width="12" height="${h}" rx="3" fill="var(--accent)" opacity="${0.35 + rnd() * 0.55}"/>`;
      }).join("");
      return `<svg viewBox="0 0 220 150" preserveAspectRatio="xMidYMid slice">${bars}<line x1="16" y1="120" x2="204" y2="120" stroke="var(--line)" stroke-width="2"/></svg>`;
    }
    return `<svg viewBox="0 0 220 150" preserveAspectRatio="xMidYMid slice">
      <rect x="80" y="18" width="60" height="114" rx="12" fill="none" stroke="var(--accent)" stroke-width="3"/>
      <rect x="90" y="34" width="40" height="8" rx="4" fill="var(--accent)" opacity=".6"/>
      <rect x="90" y="50" width="40" height="34" rx="6" fill="var(--accent)" opacity=".25"/>
      <rect x="90" y="92" width="28" height="6" rx="3" fill="var(--accent)" opacity=".45"/></svg>`;
  };

  /* ── projects, grouped by category ── */
  const opened = new Set(); // categories where "Show more" was clicked
  const card = ({ p, i }, n) => {
        const links = [
          p.links?.demo && ext(p.links.demo, "▶ Demo"),
          p.links?.article && ext(p.links.article, "Write-up ↗"),
          p.links?.code && ext(p.links.code, "Code ↗"),
        ].filter(Boolean).join("");
        const thumb = p.video
          ? `<img src="${yt(p.video)}" alt="" loading="lazy" />`
          : `<div class="art">${art(i + 3, p.category === "apps" ? "software" : "data")}</div>`;
        return `<article class="card" style="animation-delay:${n * 60}ms">
          <div class="thumb">${thumb}${p.award ? `<span class="award">${esc(p.award)}</span>` : ""}</div>
          <div class="card-body">
            <span class="kind">${t(p.kind)}</span>
            <h3>${t(p.title)}</h3>
            <p>${t(p.summary)}</p>
            <ul class="chips">${p.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            ${links ? `<div class="links">${links}</div>` : ""}
          </div></article>`;
  };
  const render = () => {
    $("#project-groups").innerHTML = C.categories
      .map((c) => {
        const all = C.projects.map((p, i) => ({ p, i })).filter(({ p }) => p.category === c.id);
        if (!all.length) return "";
        const shown = opened.has(c.id) ? all : all.filter(({ p }) => p.featured);
        const hidden = all.length - shown.length;
        return `<div class="group">
          <h3 class="group-title">${esc(c.title)} <span class="count">${all.length}</span></h3>
          <div class="cards">${shown.map(card).join("")}</div>
          ${hidden ? `<div class="center"><button class="pill more" data-c="${esc(c.id)}">Show ${hidden} more</button></div>` : ""}
        </div>`;
      })
      .join("");

    // skills
    $("#skill-list").innerHTML = Object.entries(C.skills)
      .map(([g, items]) => `<div class="skill"><h3>${esc(g)}</h3><ul class="chips">${items.map((x) => `<li>${t(x)}</li>`).join("")}</ul></div>`)
      .join("");

    // writing
    $("#post-list").innerHTML = C.writing
      .map((w) => `<a class="post" href="${esc(w.url)}" target="_blank" rel="noopener">
          <span class="date">${esc(w.date)}</span><h4>${t(w.title)}</h4><span class="where">${esc(w.where)} ↗</span></a>`)
      .join("");
  };

  $("#project-groups").addEventListener("click", (e) => {
    const b = e.target.closest(".more");
    if (b) { opened.add(b.dataset.c); render(); }
  });
  render();

  /* ── theme: dark grey ↔ sunlight ── */
  $("#theme").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
})();
