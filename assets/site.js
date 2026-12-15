// Shared helpers for the blog pages.

function formatDate(iso) {
  const date = new Date(iso + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function postStats(post) {
  const words = post.content
    .map((block) => block.text || block.code || (block.items || []).join(" "))
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return { words, minutes };
}

// Inline markdown: **bold**, `code`, [text](https://link)
function renderInline(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>'
    );
}

// Hidden header terminal: click the brand to run commands.
(function () {
  const ABOUT = {
    name: "Bahy",
    role: "Red Teamer, CTI Analyst, Bug Hunter, And CTF Player",
    bio: "Hello! I am Bahy, a Red Teamer specializing in web, mobile, network, and AI penetration testing, as well as phishing simulations. Also, I am a CTI enthusiast skilled in OSINT investigations, dark web monitoring, TTPs tracking, and full threat intelligence lifecycle management, with a decent background in Agentic AI workflows, cloud computing, and software engineering, enabling me to conduct threat research and analyze adversaries' methodologies.",
    topics: [
      "Offensive agentic workflows and harness development",
      "AI security",
      "Dark web and Telegram monitoring",
      "Threat actor attribution"
    ],
    github: "https://github.com/bahylol"
  };

  function initTerminal() {
    const brand = document.querySelector(".site-header .brand");
    if (!brand || document.getElementById("term-form")) return;

    const headerInner = brand.parentElement;

    brand.setAttribute("title", "Click for hidden terminal");

    const form = document.createElement("form");
    form.className = "term-form";
    form.id = "term-form";
    form.hidden = true;
    form.autocomplete = "off";
    form.innerHTML = `
      <span class="term-prompt" aria-hidden="true">root@bahy:~#</span>
      <input class="term-input" id="term-input" type="text" aria-label="Terminal command" placeholder="type a command..." maxlength="80" spellcheck="false">
      <span class="term-cursor" aria-hidden="true"></span>`;
    brand.after(form);

    const card = document.createElement("section");
    card.className = "term-card";
    card.id = "term-card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", "Terminal output");
    card.hidden = true;
    card.innerHTML = `
      <header class="term-card-head">
        <span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="term-card-title" id="term-card-title">terminal</span>
        <button class="term-card-close" id="term-card-close" type="button" aria-label="Close terminal">&times;</button>
      </header>
      <div class="term-card-body" id="term-card-body" aria-live="polite"></div>`;
    document.body.appendChild(card);

    const input = document.getElementById("term-input");
    const cardTitle = document.getElementById("term-card-title");
    const cardBody = document.getElementById("term-card-body");
    const closeBtn = document.getElementById("term-card-close");

    function hideCard() {
      card.hidden = true;
      cardBody.innerHTML = "";
    }

    function showCard(title, html) {
      cardTitle.textContent = title;
      cardBody.innerHTML = html;
      card.hidden = false;
    }

    function activate() {
      brand.hidden = true;
      form.hidden = false;
      input.value = "";
      hideCard();
      input.focus();
    }

    function deactivate() {
      form.hidden = true;
      brand.hidden = false;
      hideCard();
    }

    function formatPostDate(iso) {
      const d = new Date(iso + "T00:00:00");
      return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    }

    function cmdLs() {
      const list = typeof posts !== "undefined" ? posts : [];
      if (!list.length) {
        return { title: "ls", html: '<p class="term-muted">no posts found.</p>' };
      }
      const sorted = [...list].sort((a, b) => b.date.localeCompare(a.date));
      const items = sorted
        .map(
          (p) => `
          <a class="term-post" href="post.html?post=${encodeURIComponent(p.slug)}">
            <span class="term-post-date">${formatPostDate(p.date)}</span>
            <span class="term-post-title">${escapeHtml(p.title)}</span>
            <span class="term-post-excerpt">${escapeHtml(p.excerpt || "")}</span>
          </a>`
        )
        .join("");
      return {
        title: "ls ./posts",
        html: `<div class="term-line"><span class="term-prompt-inline">$</span> ls</div><div class="term-post-list">${items}</div>`
      };
    }

    function cmdWhoami() {
      const topics = ABOUT.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
      return {
        title: "whoami",
        html: `
          <div class="term-line"><span class="term-prompt-inline">$</span> whoami</div>
          <p class="term-name">${escapeHtml(ABOUT.name)}</p>
          <p class="term-role">${escapeHtml(ABOUT.role)}</p>
          <p>${escapeHtml(ABOUT.bio)}</p>
          <p class="term-label">currently interested in / working on:</p>
          <ul class="term-list">${topics}</ul>
          <p class="term-line-links">
            <a href="about.html">-&gt; open full about page</a>
            <a href="${ABOUT.github}" target="_blank" rel="noopener">-&gt; github.com/bahylol</a>
          </p>`
      };
    }

    function cmdHelp() {
      return {
        title: "help",
        html: `
          <div class="term-line"><span class="term-prompt-inline">$</span> help</div>
          <p class="term-muted">available commands:</p>
          <dl class="term-help">
            <dt>ls</dt><dd>list blog posts</dd>
            <dt>whoami</dt><dd>show who i am</dd>
            <dt>clear</dt><dd>clear terminal output</dd>
            <dt>help</dt><dd>show this help message</dd>
            <dt>exit</dt><dd>close the terminal</dd>
          </dl>
          <p class="term-muted">press <kbd>Esc</kbd> to exit at any time.</p>`
      };
    }

    function runCommand(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      if (cmd === "clear") {
        input.value = "";
        hideCard();
        return;
      }
      if (cmd === "exit") {
        deactivate();
        return;
      }
      if (cmd === "ls" || cmd === "ls -la" || cmd === "ls ./posts") {
        const out = cmdLs();
        showCard(out.title, out.html);
      } else if (cmd === "whoami") {
        const out = cmdWhoami();
        showCard(out.title, out.html);
      } else if (cmd === "help" || cmd === "--help" || cmd === "?") {
        const out = cmdHelp();
        showCard(out.title, out.html);
      } else {
        showCard(
          "error",
          `<div class="term-line"><span class="term-prompt-inline">$</span> ${escapeHtml(raw.trim())}</div>
           <p class="term-error">bash: ${escapeHtml(raw.trim())}: command not found</p>
           <p class="term-muted">type <strong>help</strong> for available commands.</p>`
        );
      }
    }

    brand.addEventListener("click", (e) => {
      e.preventDefault();
      activate();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(input.value);
      input.value = "";
      input.focus();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        deactivate();
      }
    });

    closeBtn.addEventListener("click", () => {
      hideCard();
      input.focus();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !form.hidden) {
        deactivate();
      }
    });

    document.addEventListener("click", (e) => {
      if (form.hidden) return;
      if (form.contains(e.target) || card.contains(e.target) || e.target === brand || brand.contains(e.target)) return;
      deactivate();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTerminal);
  } else {
    initTerminal();
  }
})();

// Lightbox for images inside posts (click to view larger + zoom)
(function () {
  let lightbox = null;
  let imgEl = null;
  let zoomLabel = null;
  let stage = null;
  let currentImage = null;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let lastFocused = null;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let startPanX = 0;
  let startPanY = 0;
  let lastWheelAt = 0;

  const STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4];

  function buildLightbox() {
    lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.id = "lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image viewer");
    lightbox.innerHTML = `
      <div class="lightbox-card">
        <header class="lightbox-head">
          <div class="lightbox-controls">
            <button class="lightbox-btn" type="button" data-zoom="out" aria-label="Zoom out">&minus;</button>
            <span class="lightbox-zoom" id="lightbox-zoom" aria-live="polite">100%</span>
            <button class="lightbox-btn" type="button" data-zoom="in" aria-label="Zoom in">+</button>
            <button class="lightbox-btn" type="button" data-zoom="reset" aria-label="Reset zoom">fit</button>
            <button class="lightbox-btn lightbox-close" type="button" aria-label="Close image viewer">&times;</button>
          </div>
        </header>
        <div class="lightbox-stage" id="lightbox-stage">
          <img class="lightbox-img" id="lightbox-img" alt="" draggable="false">
        </div>
      </div>`;
    document.body.appendChild(lightbox);

    imgEl = lightbox.querySelector("#lightbox-img");
    zoomLabel = lightbox.querySelector("#lightbox-zoom");
    stage = lightbox.querySelector("#lightbox-stage");

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
      const btn = e.target.closest("[data-zoom]");
      if (!btn) return;
      const action = btn.dataset.zoom;
      if (action === "in") zoomStep(1);
      if (action === "out") zoomStep(-1);
      if (action === "reset") setZoom(1, false);
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", close);

    imgEl.addEventListener("dblclick", () => {
      setZoom(zoom === 1 ? 2 : 1, false);
    });

    // Drag to pan when zoomed in (no scrollbars).
    imgEl.addEventListener("pointerdown", (e) => {
      if (zoom <= 1) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      startPanX = panX;
      startPanY = panY;
      try {
        imgEl.setPointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
      applyTransform();
      e.preventDefault();
    });

    imgEl.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      panX = startPanX + (e.clientX - dragStartX);
      panY = startPanY + (e.clientY - dragStartY);
      clampPan();
      applyTransform();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      try {
        imgEl.releasePointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
      applyTransform();
    }
    imgEl.addEventListener("pointerup", endDrag);
    imgEl.addEventListener("pointercancel", endDrag);

    // Zoom with the mouse wheel instead of scrolling the image.
    stage.addEventListener(
      "wheel",
      (e) => {
        if (lightbox.hidden) return;
        e.preventDefault();
        const now = Date.now();
        if (now - lastWheelAt < 120) return;
        lastWheelAt = now;
        zoomStep(e.deltaY < 0 ? 1 : -1);
      },
      { passive: false }
    );

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomStep(1);
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        zoomStep(-1);
      } else if (e.key === "0") {
        e.preventDefault();
        setZoom(1, false);
      }
    });
  }

  function applyTransform() {
    imgEl.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
    if (zoom <= 1) {
      imgEl.style.cursor = "zoom-in";
    } else {
      imgEl.style.cursor = dragging ? "grabbing" : "grab";
    }
  }

  function clampPan() {
    if (zoom <= 1) {
      panX = 0;
      panY = 0;
      return;
    }
    const maxX = Math.max(0, (imgEl.offsetWidth * zoom - stage.clientWidth) / 2);
    const maxY = Math.max(0, (imgEl.offsetHeight * zoom - stage.clientHeight) / 2);
    panX = Math.min(maxX, Math.max(-maxX, panX));
    panY = Math.min(maxY, Math.max(-maxY, panY));
  }

  function setZoom(value, keepPan) {
    zoom = Math.min(STEPS[STEPS.length - 1], Math.max(STEPS[0], value));
    if (!keepPan || zoom <= 1) {
      panX = 0;
      panY = 0;
    }
    zoomLabel.textContent = Math.round(zoom * 100) + "%";
    clampPan();
    applyTransform();
  }

  function zoomStep(dir) {
    let idx = 0;
    if (dir > 0) {
      idx = STEPS.findIndex((s) => s > zoom + 0.001);
      if (idx === -1) idx = STEPS.length - 1;
    } else {
      for (let i = STEPS.length - 1; i >= 0; i--) {
        if (STEPS[i] < zoom - 0.001) {
          idx = i;
          break;
        }
      }
      if (STEPS[idx] >= zoom - 0.001) idx = 0;
    }
    setZoom(STEPS[idx], true);
  }

  function open(img) {
    if (!lightbox) buildLightbox();
    currentImage = img;
    lastFocused = document.activeElement;
    const alt = img.getAttribute("alt") || "Image";
    imgEl.src = img.currentSrc || img.src;
    imgEl.alt = alt;
    dragging = false;
    setZoom(1, false);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function close() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    imgEl.removeAttribute("src");
    zoom = 1;
    panX = 0;
    panY = 0;
    if (currentImage) {
      currentImage.focus({ preventScroll: true });
      currentImage = null;
    }
  }

  document.addEventListener("click", (e) => {
    const img = e.target.closest("article .content img");
    if (!img) return;
    e.preventDefault();
    open(img);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const img = e.target.closest && e.target.closest("article .content img");
    if (!img) return;
    e.preventDefault();
    open(img);
  });
})();

// Zen mode toggle for blog posts: hides the table of contents and navbar.
(function () {
  const KEY = "bahy-zen";

  function initZen() {
    const toc = document.querySelector(".toc");
    if (!toc || document.getElementById("zen-toggle")) return;

    const btn = document.createElement("button");
    btn.className = "zen-toggle";
    btn.id = "zen-toggle";
    btn.type = "button";
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = "[ zen ]";
    document.body.appendChild(btn);

    function setZen(on) {
      document.body.classList.toggle("zen-mode", on);
      btn.textContent = on ? "[ exit zen ]" : "[ zen ]";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      try {
        if (on) localStorage.setItem(KEY, "1");
        else localStorage.removeItem(KEY);
      } catch (e) {
        /* ignore */
      }
    }

    let initial = false;
    try {
      initial = localStorage.getItem(KEY) === "1";
    } catch (e) {
      /* ignore */
    }
    if (initial) setZen(true);

    btn.addEventListener("click", () => {
      setZen(!document.body.classList.contains("zen-mode"));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key.toLowerCase() !== "z" || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target;
      if (target && target.matches && target.matches("input, textarea, select, [contenteditable]")) return;
      setZen(!document.body.classList.contains("zen-mode"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initZen);
  } else {
    initZen();
  }
})();
