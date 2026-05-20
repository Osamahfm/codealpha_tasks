"use strict";

const API_BASE       = "";
const TYPING_DELAY_MS = 750;

let sessionCount  = 0;
let isProcessing  = false;

const messagesEl       = document.getElementById("messages");
const userInput        = document.getElementById("userInput");
const sendBtn          = document.getElementById("sendBtn");
const clearBtn         = document.getElementById("clearBtn");
const faqListEl        = document.getElementById("faqList");
const faqCountEl       = document.getElementById("faqCount");
const sessionCountEl   = document.getElementById("sessionCount");
const confidenceBadge  = document.getElementById("confidenceBadge");
const suggestionsScroll = document.getElementById("suggestionsScroll");
const sidebar          = document.getElementById("sidebar");
const sidebarToggle    = document.getElementById("sidebarToggle");
const mobileMenuBtn    = document.getElementById("mobileMenu");

function timeStr() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function escapeHtml(text) {
  const d = document.createElement("div");
  d.appendChild(document.createTextNode(text));
  return d.innerHTML;
}

function scrollBottom(smooth = true) {
  messagesEl.scrollTo({ top: messagesEl.scrollHeight, behavior: smooth ? "smooth" : "auto" });
}

function updateSessionCount() {
  sessionCountEl.textContent = `${sessionCount} asked`;
}

function updateConfidenceBadge(score, matched) {
  if (!matched) {
    confidenceBadge.className = "confidence-badge low";
    confidenceBadge.textContent = "✕ No match";
    return;
  }
  const pct = Math.round(score * 100);
  if (pct >= 40) {
    confidenceBadge.className = "confidence-badge high";
    confidenceBadge.textContent = `✓ ${pct}%`;
  } else if (pct >= 18) {
    confidenceBadge.className = "confidence-badge medium";
    confidenceBadge.textContent = `~ ${pct}%`;
  } else {
    confidenceBadge.className = "confidence-badge low";
    confidenceBadge.textContent = `! ${pct}%`;
  }
}

function addMessage({ role, text, matchedQ = null, time = null, animate = true }) {
  const t   = time || timeStr();
  const row = document.createElement("div");
  row.className = `msg-row ${role}`;

  const avatarEmoji = role === "bot" ? "🤖" : "👤";
  let metaHtml = `<span class="msg-time">${t}</span>`;
  if (role === "bot" && matchedQ) {
    metaHtml += `<span class="msg-matched" title="${escapeHtml(matchedQ)}">📌 ${escapeHtml(matchedQ)}</span>`;
  }

  row.innerHTML = `
    <div class="msg-avatar">${avatarEmoji}</div>
    <div class="msg-content">
      <div class="msg-bubble"></div>
      <div class="msg-meta">${metaHtml}</div>
    </div>
  `;

  messagesEl.appendChild(row);
  const bubble = row.querySelector(".msg-bubble");

  if (animate && role === "bot") {
    streamText(bubble, text);
  } else {
    bubble.textContent = text;
  }

  scrollBottom();
  return row;
}

function streamText(el, fullText, speed = 14) {
  let i = 0;
  el.textContent = "";

  function tick() {
    if (i < fullText.length) {

      const chunk = fullText.slice(i, i + 2);
      el.textContent += chunk;
      i += 2;
      scrollBottom();
      setTimeout(tick, speed);
    }
  }
  tick();
}

function renderWelcome() {
  const card = document.createElement("div");
  card.className = "welcome-card";
  card.id = "welcomeCard";
  card.innerHTML = `
    <span class="welcome-emoji">🤖</span>
    <h2>Hi, I'm your FAQ Assistant!</h2>
    <p>
      I use <strong>NLP &amp; TF-IDF</strong> to instantly match your questions with
      the most relevant answers from our knowledge base.
    </p>
    <div class="welcome-chips">
      <button class="welcome-chip" data-query="How do I create an account?">🚀 Getting started</button>
      <button class="welcome-chip" data-query="Is CodeAlpha free to use?">💰 Pricing plans</button>
      <button class="welcome-chip" data-query="Is my data secure?">🔒 Data security</button>
      <button class="welcome-chip" data-query="How do I contact customer support?">💬 Get support</button>
      <button class="welcome-chip" data-query="Does CodeAlpha have a mobile app?">📱 Mobile app</button>
      <button class="welcome-chip" data-query="What is the refund policy?">↩️ Refund policy</button>
    </div>
  `;
  messagesEl.appendChild(card);
  card.querySelectorAll(".welcome-chip").forEach(btn => {
    btn.addEventListener("click", () => sendQuery(btn.dataset.query));
  });
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "typing-row";
  row.id = "typingIndicator";
  row.innerHTML = `
    <div class="msg-avatar" style="background:linear-gradient(135deg,#7c5cfc,#5b3ff5);box-shadow:0 0 16px rgba(124,92,252,0.4)">🤖</div>
    <div class="typing-bubble">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  messagesEl.appendChild(row);
  scrollBottom();
}

function hideTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

function renderSuggestions(suggestions = []) {
  suggestionsScroll.innerHTML = "";
  if (!suggestions || suggestions.length === 0) return;

  suggestions.forEach((s, idx) => {
    const pill = document.createElement("button");
    pill.className = "suggestion-pill";
    pill.style.animationDelay = `${idx * 60}ms`;
    pill.textContent = `💡 ${s.question}`;
    pill.addEventListener("click", () => {
      suggestionsScroll.innerHTML = "";
      sendQuery(s.question);
    });
    suggestionsScroll.appendChild(pill);
  });
}

async function sendQuery(query) {
  if (!query || isProcessing) return;
  query = query.trim();
  if (!query) return;

const wc = document.getElementById("welcomeCard");
  if (wc) {
    wc.style.transition = "opacity 0.2s, transform 0.2s";
    wc.style.opacity = "0";
    wc.style.transform = "scale(0.97)";
    setTimeout(() => wc.remove(), 200);
  }

  suggestionsScroll.innerHTML = "";

  addMessage({ role: "user", text: query, animate: false });
  sessionCount++;
  updateSessionCount();

  isProcessing = true;
  sendBtn.disabled = true;
  userInput.value = "";
  autoResize();
  showTyping();

  await new Promise(r => setTimeout(r, TYPING_DELAY_MS));

  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: query }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    hideTyping();
    addMessage({
      role: "bot",
      text: data.answer,
      matchedQ: data.matched_question,
      animate: true,
    });

    updateConfidenceBadge(data.confidence, data.matched);

    if (!data.matched && data.top_suggestions) {
      setTimeout(() => renderSuggestions(data.top_suggestions), 300);
    }
  } catch (err) {
    hideTyping();
    addMessage({
      role: "bot",
      text: "⚠️ Sorry, I couldn't connect to the server. Please make sure the backend is running and refresh the page.",
      animate: false,
    });
    updateConfidenceBadge(0, false);
  } finally {
    isProcessing = false;
    sendBtn.disabled = userInput.value.trim().length === 0;
    userInput.focus();
  }
}

function autoResize() {
  userInput.style.height = "auto";
  userInput.style.height = Math.min(userInput.scrollHeight, 160) + "px";
}

userInput.addEventListener("input", () => {
  autoResize();
  sendBtn.disabled = userInput.value.trim().length === 0 || isProcessing;
});

userInput.addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    if (!sendBtn.disabled) sendQuery(userInput.value);
  }
});

sendBtn.addEventListener("click", () => {
  if (!sendBtn.disabled) sendQuery(userInput.value);
});

clearBtn.addEventListener("click", () => {
  messagesEl.style.opacity = "0";
  messagesEl.style.transform = "translateY(8px)";
  messagesEl.style.transition = "opacity 0.2s, transform 0.2s";

  setTimeout(() => {
    messagesEl.innerHTML = "";
    suggestionsScroll.innerHTML = "";
    confidenceBadge.className = "confidence-badge";
    confidenceBadge.textContent = "";
    sessionCount = 0;
    updateSessionCount();
    renderWelcome();

    messagesEl.style.transition = "opacity 0.3s, transform 0.3s";
    messagesEl.style.opacity = "1";
    messagesEl.style.transform = "translateY(0)";
  }, 220);
});

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});

const overlay = document.createElement("div");
overlay.className = "sidebar-overlay";
document.body.appendChild(overlay);

mobileMenuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("visible");
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("visible");
});

document.querySelectorAll(".topic-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    sendQuery(btn.dataset.query);
    sidebar.classList.remove("open");
    overlay.classList.remove("visible");
  });
});

async function loadFAQList() {
  try {
    const res = await fetch(`${API_BASE}/api/faqs`);
    if (!res.ok) throw new Error();
    const faqs = await res.json();

    faqCountEl.textContent = `${faqs.length} FAQs`;
    faqListEl.innerHTML = "";

    faqs.forEach((faq, idx) => {
      const btn = document.createElement("button");
      btn.className = "faq-item";
      btn.role = "listitem";
      btn.textContent = faq.question;
      btn.style.animationDelay = `${idx * 20}ms`;
      btn.addEventListener("click", () => {
        sendQuery(faq.question);
        sidebar.classList.remove("open");
        overlay.classList.remove("visible");
      });
      faqListEl.appendChild(btn);
    });
  } catch {
    faqListEl.innerHTML = `<div class="faq-list-loading">⚠️ Failed to load FAQs.</div>`;
  }
}

renderWelcome();
loadFAQList();
userInput.focus();
