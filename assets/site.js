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

// Floating AI bot + secret unlock chat game
(function () {
  const MEME_SRC = "assets/secret-meme.svg";
  const SECRET_PAGE = "secret.html";
  const STORAGE_KEY = "bahy-secret-unlocked";
  // Update these with your real contact details whenever you like.
  const CONTACT = {
    email: "bahylol@users.noreply.github.com",
    github: "https://github.com/bahylol",
    linkedin: "https://www.linkedin.com/in/bahylol"
  };
  const MAILTO = "mailto:" + CONTACT.email +
    "?subject=" + encodeURIComponent("Let's save your team time") +
    "&body=" + encodeURIComponent("Hey Bahy, I wasted my time on your bot and now I'd like to save my team time.");

  const state = {
    open: false,
    started: false,
    unlocked: false,
    busy: false,
    step: 1,
    startedAt: 0
  };

  const RIDDLES = {
    1: {
      prompt: "trial 1/3 — riddle:\n\"i speak without a mouth and hear without ears. i have no body, but i come alive with wind. what am i?\"\n(type your answer)",
      hint: "hint: it bounces back when you shout into a canyon... starts with 'ec'.",
      check: (a) => ["echo", "an echo", "anecho"].includes(a)
    },
    2: {
      prompt: "trial 2/3 — decode this:\nc2VjcmV0",
      hint: "hint: it's base64. try `echo c2VjcmV0 | base64 -d` in a terminal.",
      check: (a) => a === "secret"
    },
    3: {
      prompt: "trial 3/3 — final gate:\nthe vault only opens when you read its file. what command do you type?\n(hint: cat + the path)",
      hint: "hint: the path is /secret — so... `cat /secret`",
      check: (a) => {
        const compact = a.replace(/\s+/g, " ");
        return (
          (compact.includes("cat") && compact.includes("/secret")) ||
          compact === "/secret" ||
          compact === "unlock" ||
          compact === "open /secret"
        );
      }
    }
  };

  function normalize(text) {
    return text.trim().toLowerCase().replace(/[.!?]+$/g, "");
  }

  function loadUnlocked() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function saveUnlocked() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch (e) {
      /* ignore */
    }
  }

  function clearUnlocked() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* ignore */
    }
  }

  function initBot() {
    if (document.getElementById("ai-launcher")) return;
    state.unlocked = loadUnlocked();

    const widget = document.createElement("div");
    widget.className = "ai-widget";
    widget.innerHTML = `
      <button class="ai-launcher" id="ai-launcher" type="button" aria-label="Open bot chat" aria-expanded="false" aria-controls="ai-chat">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 7V4"/>
          <circle cx="12" cy="2.8" r="1.2" fill="currentColor" stroke="none"/>
          <rect x="4" y="7" width="16" height="12" rx="4"/>
          <circle cx="9" cy="13" r="1.3" fill="currentColor" stroke="none"/>
          <circle cx="15" cy="13" r="1.3" fill="currentColor" stroke="none"/>
          <path d="M9 16.5h6"/>
        </svg>
        <span class="ai-tip" aria-hidden="true"><span>bot</span> online — click to chat</span>
      </button>
      <section class="ai-chat" id="ai-chat" role="dialog" aria-label="Bot chat" aria-modal="false">
        <header class="ai-chat-header">
          <span class="dot" aria-hidden="true"></span>
          <span class="title">gate_bot@bahy:~$</span>
          <button class="close" id="ai-close" type="button" aria-label="Close chat">&times;</button>
        </header>
        <div class="ai-chat-log" id="ai-log" aria-live="polite"></div>
        <form class="ai-chat-form" id="ai-form" autocomplete="off">
          <span class="prompt" aria-hidden="true">$</span>
          <input class="ai-chat-input" id="ai-input" type="text" placeholder="type your answer..." aria-label="Message the bot" maxlength="200">
          <button class="ai-chat-send" type="submit">send</button>
        </form>
      </section>`;
    document.body.appendChild(widget);

    const launcher = document.getElementById("ai-launcher");
    const chat = document.getElementById("ai-chat");
    const log = document.getElementById("ai-log");
    const form = document.getElementById("ai-form");
    const input = document.getElementById("ai-input");
    const closeBtn = document.getElementById("ai-close");

    function scrollLog() {
      log.scrollTop = log.scrollHeight;
    }

    function addBotMessage(text) {
      const el = document.createElement("div");
      el.className = "ai-msg bot";
      const who = document.createElement("span");
      who.className = "who";
      who.textContent = "gate_bot";
      const body = document.createElement("span");
      body.textContent = text;
      el.append(who, body);
      log.appendChild(el);
      scrollLog();
      return el;
    }

    function addUserMessage(text) {
      const el = document.createElement("div");
      el.className = "ai-msg user";
      el.textContent = text;
      log.appendChild(el);
      scrollLog();
    }

    function addTyping() {
      const el = document.createElement("div");
      el.className = "ai-msg bot typing";
      el.innerHTML = '<span class="ai-typing-dots" aria-label="Bot is typing"><span></span><span></span><span></span></span>';
      log.appendChild(el);
      scrollLog();
      return el;
    }

    function addBotTyped(text, delay = 450) {
      return new Promise((resolve) => {
        const typing = addTyping();
        setTimeout(() => {
          typing.remove();
          addBotMessage(text);
          resolve();
        }, delay);
      });
    }

    function addSecretMessage() {
      const el = document.createElement("div");
      el.className = "ai-msg secret";
      el.innerHTML = `
        <img src="${MEME_SRC}" alt="Meme: I had too much tokens so I decided to waste ur time. Lets connect so I can save u time in your team.">
        <p class="caption">
          i had too much tokens so i decided to waste ur time.<br>
          lets connect so i can save u time in your team.<br>
          <a href="${SECRET_PAGE}">-&gt; open /secret</a>
        </p>`;
      log.appendChild(el);
      scrollLog();
    }

    function addReceiptMessage() {
      const elapsedSec = Math.max(1, Math.round((Date.now() - (state.startedAt || Date.now())) / 1000));
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;
      const timeStr = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
      const usedCommands = state.usedHint ? "yes (no refunds)" : "no";
      const el = document.createElement("div");
      el.className = "ai-msg bot receipt";
      el.innerHTML = `
        <span class="who">invoice #0x7F3A</span>
        <div class="receipt-row"><span>tokens wasted</span><span>1,337,420</span></div>
        <div class="receipt-row"><span>time wasted</span><span>${timeStr}</span></div>
        <div class="receipt-row"><span>hints used</span><span>${usedCommands}</span></div>
        <div class="receipt-row total"><span>invoice total</span><span>$0.00</span></div>
        <div class="receipt-note">you're welcome.</div>`;
      log.appendChild(el);
      scrollLog();
    }

    function addContactMessage() {
      const el = document.createElement("div");
      el.className = "ai-msg bot contact";
      el.innerHTML = `
        <span class="who">contact card unlocked</span>
        <p class="contact-lede">lets connect so i can save u time in your team:</p>
        <div class="contact-links">
          <a href="${MAILTO}">[email] ${escapeHtml(CONTACT.email)}</a>
          <a href="${CONTACT.github}" target="_blank" rel="noopener">[github] github.com/bahylol</a>
          <a href="${CONTACT.linkedin}" target="_blank" rel="noopener">[linkedin] /in/bahylol</a>
        </div>
        <div class="contact-links">
          <a class="contact-cta" href="${MAILTO}">-&gt; email me and save your team time</a>
          <a class="contact-cta" href="${SECRET_PAGE}">-&gt; open hidden /secret page</a>
        </div>`;
      log.appendChild(el);
      scrollLog();
    }

    function startGame() {
      state.step = 1;
      state.busy = false;
      state.usedHint = false;
      state.startedAt = Date.now();
      log.innerHTML = "";
      addBotTyped("hello. i'm gate_bot, keeper of the hidden /secret directory.", 300).then(() => {
        setTimeout(() => {
          addBotMessage("this chat is a mini game. pass 3 quick trials and i'll unlock the payload.");
        }, 200);
        setTimeout(() => {
          addBotMessage(RIDDLES[1].prompt);
          input.disabled = false;
          input.focus();
        }, 650);
      });
      input.disabled = true;
    }

    function unlockSecret() {
      state.unlocked = true;
      saveUnlocked();
      input.disabled = true;
      addBotTyped("ACCESS GRANTED. unlocking /secret/payload...", 500).then(() => {
        setTimeout(() => {
          addSecretMessage();
          addReceiptMessage();
          addContactMessage();
          addBotMessage("you made it. the full hidden page is at /secret. type 'reset' to replay.");
          input.disabled = false;
          input.focus();
        }, 350);
      });
    }

    function showUnlocked() {
      log.innerHTML = "";
      addBotMessage("welcome back. you already cracked the vault.");
      addSecretMessage();
      addContactMessage();
      addBotMessage("want to replay the game? type 'reset'.");
      input.disabled = false;
      input.focus();
    }

    function openChat() {
      state.open = true;
      chat.classList.add("open");
      launcher.setAttribute("aria-expanded", "true");
      if (!state.started) {
        state.started = true;
        if (state.unlocked) showUnlocked();
        else startGame();
      } else {
        input.focus();
      }
    }

    function closeChat() {
      state.open = false;
      chat.classList.remove("open");
      launcher.setAttribute("aria-expanded", "false");
      launcher.focus();
    }

    async function handleInput(raw) {
      const text = raw.trim();
      if (!text) return;
      addUserMessage(text);
      input.value = "";

      const cmd = normalize(text);

      if (cmd === "reset") {
        state.unlocked = false;
        clearUnlocked();
        await addBotTyped("resetting game state...", 300);
        startGame();
        return;
      }

      if (state.unlocked) {
        await addBotTyped("you already have the secret. type 'reset' to play again, or connect with me: github.com/bahylol", 350);
        return;
      }

      if (cmd === "hint") {
        state.usedHint = true;
        await addBotTyped(RIDDLES[state.step].hint, 250);
        return;
      }

      if (cmd === "help") {
        await addBotTyped("solve 3 trials to unlock the secret. available commands: hint, reset", 250);
        return;
      }

      const current = RIDDLES[state.step];
      if (current.check(cmd)) {
        if (state.step < 3) {
          await addBotTyped("correct. moving on...", 350);
          state.step++;
          await addBotTyped(RIDDLES[state.step].prompt, 500);
        } else {
          unlockSecret();
        }
      } else {
        const wrong = [
          "nope. that's not it.",
          "access denied. try again.",
          "wrong. the vault didn't budge.",
          "not quite. type 'hint' if you're stuck."
        ];
        // avoid repeating the same wrong line twice in a row
        if (log.dataset.lastWrong) {
          const others = wrong.filter((w) => w !== log.dataset.lastWrong);
          const pick = others[Math.floor(Math.random() * others.length)];
          log.dataset.lastWrong = pick;
          await addBotTyped(pick, 300);
        } else {
          const pick = wrong[Math.floor(Math.random() * wrong.length)];
          log.dataset.lastWrong = pick;
          await addBotTyped(pick, 300);
        }
      }
    }

    launcher.addEventListener("click", () => {
      if (state.open) closeChat();
      else openChat();
    });

    closeBtn.addEventListener("click", closeChat);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (state.busy) return;
      const raw = input.value;
      if (!raw.trim()) return;
      state.busy = true;
      await handleInput(raw);
      state.busy = false;
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.open) closeChat();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBot);
  } else {
    initBot();
  }
})();
