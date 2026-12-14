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
    role: "developer & security enthusiast",
    bio: "Hi! I'm Bahy, a developer and security enthusiast. I built this blog to share what I'm learning, working on, and thinking about.",
    topics: [
      "Software development and engineering practices",
      "Web and application security",
      "Side projects and experiments",
      "Notes from things I learn"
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
          <p class="term-label">what i write about:</p>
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
