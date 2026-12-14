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

// Boot sequence: shown once per browser session, skippable with a click.
function runBootSequence() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  try {
    if (sessionStorage.getItem("bahy-booted")) return;
    sessionStorage.setItem("bahy-booted", "1");
  } catch (e) {
    return;
  }

  const overlay = document.createElement("div");
  overlay.className = "boot-overlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = '<div class="boot-box"><span id="boot-text"></span><span class="boot-cursor"></span></div>';
  document.body.appendChild(overlay);

  const lines = [
    "ssh bahy@bahylol.github.io",
    "mounting /posts... ok",
    "secure channel... ok"
  ];
  const target = overlay.querySelector("#boot-text");
  let lineIndex = 0;
  let charIndex = 0;
  let timer;

  const finish = () => {
    clearTimeout(timer);
    overlay.classList.add("done");
    setTimeout(() => overlay.remove(), 350);
  };

  const typeNext = () => {
    if (lineIndex >= lines.length) {
      timer = setTimeout(finish, 180);
      return;
    }
    const line = lines[lineIndex];
    if (charIndex === 0) {
      target.insertAdjacentHTML("beforeend", '<span class="boot-line"></span>');
    }
    const currentLine = target.lastElementChild;
    currentLine.textContent = line.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex >= line.length) {
      lineIndex++;
      charIndex = 0;
      if (lineIndex < lines.length) {
        target.insertAdjacentHTML("beforeend", "\n");
      }
      timer = setTimeout(typeNext, 90);
    } else {
      timer = setTimeout(typeNext, 10);
    }
  };

  overlay.addEventListener("click", finish);
  timer = setTimeout(typeNext, 120);
}

document.addEventListener("DOMContentLoaded", runBootSequence);
