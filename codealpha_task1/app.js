/* ============================================================
   LinguaFlow — App Logic (app.js)
   Uses MyMemory API (free, no key required)
   ============================================================ */

// ─── Language Data ───────────────────────────────────────────
const LANGUAGES = [
  { code: "auto",  name: "Auto Detect" },
  { code: "af",    name: "Afrikaans" },
  { code: "sq",    name: "Albanian" },
  { code: "am",    name: "Amharic" },
  { code: "ar",    name: "Arabic" },
  { code: "hy",    name: "Armenian" },
  { code: "az",    name: "Azerbaijani" },
  { code: "eu",    name: "Basque" },
  { code: "be",    name: "Belarusian" },
  { code: "bn",    name: "Bengali" },
  { code: "bs",    name: "Bosnian" },
  { code: "bg",    name: "Bulgarian" },
  { code: "ca",    name: "Catalan" },
  { code: "ceb",   name: "Cebuano" },
  { code: "zh",    name: "Chinese (Simplified)" },
  { code: "zh-TW", name: "Chinese (Traditional)" },
  { code: "co",    name: "Corsican" },
  { code: "hr",    name: "Croatian" },
  { code: "cs",    name: "Czech" },
  { code: "da",    name: "Danish" },
  { code: "nl",    name: "Dutch" },
  { code: "en",    name: "English" },
  { code: "eo",    name: "Esperanto" },
  { code: "et",    name: "Estonian" },
  { code: "fi",    name: "Finnish" },
  { code: "fr",    name: "French" },
  { code: "fy",    name: "Frisian" },
  { code: "gl",    name: "Galician" },
  { code: "ka",    name: "Georgian" },
  { code: "de",    name: "German" },
  { code: "el",    name: "Greek" },
  { code: "gu",    name: "Gujarati" },
  { code: "ht",    name: "Haitian Creole" },
  { code: "ha",    name: "Hausa" },
  { code: "haw",   name: "Hawaiian" },
  { code: "he",    name: "Hebrew" },
  { code: "hi",    name: "Hindi" },
  { code: "hmn",   name: "Hmong" },
  { code: "hu",    name: "Hungarian" },
  { code: "is",    name: "Icelandic" },
  { code: "ig",    name: "Igbo" },
  { code: "id",    name: "Indonesian" },
  { code: "ga",    name: "Irish" },
  { code: "it",    name: "Italian" },
  { code: "ja",    name: "Japanese" },
  { code: "jv",    name: "Javanese" },
  { code: "kn",    name: "Kannada" },
  { code: "kk",    name: "Kazakh" },
  { code: "km",    name: "Khmer" },
  { code: "rw",    name: "Kinyarwanda" },
  { code: "ko",    name: "Korean" },
  { code: "ku",    name: "Kurdish" },
  { code: "ky",    name: "Kyrgyz" },
  { code: "lo",    name: "Lao" },
  { code: "la",    name: "Latin" },
  { code: "lv",    name: "Latvian" },
  { code: "lt",    name: "Lithuanian" },
  { code: "lb",    name: "Luxembourgish" },
  { code: "mk",    name: "Macedonian" },
  { code: "mg",    name: "Malagasy" },
  { code: "ms",    name: "Malay" },
  { code: "ml",    name: "Malayalam" },
  { code: "mt",    name: "Maltese" },
  { code: "mi",    name: "Maori" },
  { code: "mr",    name: "Marathi" },
  { code: "mn",    name: "Mongolian" },
  { code: "my",    name: "Myanmar (Burmese)" },
  { code: "ne",    name: "Nepali" },
  { code: "no",    name: "Norwegian" },
  { code: "ny",    name: "Nyanja (Chichewa)" },
  { code: "or",    name: "Odia (Oriya)" },
  { code: "ps",    name: "Pashto" },
  { code: "fa",    name: "Persian" },
  { code: "pl",    name: "Polish" },
  { code: "pt",    name: "Portuguese" },
  { code: "pa",    name: "Punjabi" },
  { code: "ro",    name: "Romanian" },
  { code: "ru",    name: "Russian" },
  { code: "sm",    name: "Samoan" },
  { code: "gd",    name: "Scots Gaelic" },
  { code: "sr",    name: "Serbian" },
  { code: "st",    name: "Sesotho" },
  { code: "sn",    name: "Shona" },
  { code: "sd",    name: "Sindhi" },
  { code: "si",    name: "Sinhala" },
  { code: "sk",    name: "Slovak" },
  { code: "sl",    name: "Slovenian" },
  { code: "so",    name: "Somali" },
  { code: "es",    name: "Spanish" },
  { code: "su",    name: "Sundanese" },
  { code: "sw",    name: "Swahili" },
  { code: "sv",    name: "Swedish" },
  { code: "tl",    name: "Tagalog (Filipino)" },
  { code: "tg",    name: "Tajik" },
  { code: "ta",    name: "Tamil" },
  { code: "tt",    name: "Tatar" },
  { code: "te",    name: "Telugu" },
  { code: "th",    name: "Thai" },
  { code: "tr",    name: "Turkish" },
  { code: "tk",    name: "Turkmen" },
  { code: "uk",    name: "Ukrainian" },
  { code: "ur",    name: "Urdu" },
  { code: "ug",    name: "Uyghur" },
  { code: "uz",    name: "Uzbek" },
  { code: "vi",    name: "Vietnamese" },
  { code: "cy",    name: "Welsh" },
  { code: "xh",    name: "Xhosa" },
  { code: "yi",    name: "Yiddish" },
  { code: "yo",    name: "Yoruba" },
  { code: "zu",    name: "Zulu" },
];

const QUICK_TARGETS = [
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "ar", name: "Arabic" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ru", name: "Russian" },
  { code: "hi", name: "Hindi" },
  { code: "pt", name: "Portuguese" },
  { code: "it", name: "Italian" },
];

// ─── DOM Refs ─────────────────────────────────────────────────
const sourceSelect   = document.getElementById("sourceLang");
const targetSelect   = document.getElementById("targetLang");
const swapBtn        = document.getElementById("swapBtn");
const sourceTextarea = document.getElementById("sourceText");
const outputDiv      = document.getElementById("outputText");
const translateBtn   = document.getElementById("translateBtn");
const charCount      = document.getElementById("charCount");
const clearBtn       = document.getElementById("clearBtn");
const pasteBtn       = document.getElementById("pasteBtn");
const copyBtn        = document.getElementById("copyBtn");
const copyIcon       = document.getElementById("copyIcon");
const sourceTts      = document.getElementById("sourceTts");
const targetTts      = document.getElementById("targetTts");
const statusBar      = document.getElementById("statusBar");
const toast          = document.getElementById("toast");
const chipsContainer = document.getElementById("quickChips");
const confidenceWrap = document.getElementById("confidenceWrap");
const confidenceFill = document.getElementById("confidenceFill");
const confidenceVal  = document.getElementById("confidenceValue");

// ─── State ────────────────────────────────────────────────────
let currentTranslation  = "";
let isTranslating       = false;
let debounceTimer       = null;
let currentSpeech       = null;

// ─── Init ─────────────────────────────────────────────────────
(function init() {
  populateSelects();
  buildQuickChips();
  setDefaults();
  bindEvents();
})();

function populateSelects() {
  const sourceFrag = document.createDocumentFragment();
  const targetFrag = document.createDocumentFragment();

  LANGUAGES.forEach(lang => {
    // Source includes auto-detect
    const srcOpt = document.createElement("option");
    srcOpt.value = lang.code;
    srcOpt.textContent = lang.name;
    sourceFrag.appendChild(srcOpt);

    // Target skips auto-detect
    if (lang.code !== "auto") {
      const tgtOpt = document.createElement("option");
      tgtOpt.value = lang.code;
      tgtOpt.textContent = lang.name;
      targetFrag.appendChild(tgtOpt);
    }
  });

  sourceSelect.appendChild(sourceFrag);
  targetSelect.appendChild(targetFrag);
}

function setDefaults() {
  sourceSelect.value = "auto";
  targetSelect.value = "es";          // default → Spanish
}

function buildQuickChips() {
  QUICK_TARGETS.forEach(lang => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = lang.name;
    chip.dataset.code = lang.code;
    chip.setAttribute("aria-label", `Translate to ${lang.name}`);
    chip.addEventListener("click", () => {
      targetSelect.value = lang.code;
      document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      if (sourceTextarea.value.trim()) triggerTranslation();
    });
    chipsContainer.appendChild(chip);
  });
  // Mark Spanish as active by default
  chipsContainer.querySelector('[data-code="es"]')?.classList.add("active");
}

// ─── Events ───────────────────────────────────────────────────
function bindEvents() {
  // Character counter
  sourceTextarea.addEventListener("input", () => {
    const len = sourceTextarea.value.length;
    charCount.textContent = `${len} / 5000`;
    charCount.className = "char-count" + (len > 4500 ? " danger" : len > 4000 ? " warn" : "");
    clearDebounce();
    debounceTimer = setTimeout(() => {
      if (sourceTextarea.value.trim()) triggerTranslation();
    }, 800);
  });

  // Translate button
  translateBtn.addEventListener("click", () => {
    clearDebounce();
    triggerTranslation();
  });

  // Enter key (Ctrl+Enter or just Enter when not multiline intent)
  sourceTextarea.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      clearDebounce();
      triggerTranslation();
    }
  });

  // Swap
  swapBtn.addEventListener("click", swapLanguages);

  // Clear
  clearBtn.addEventListener("click", clearAll);

  // Paste
  pasteBtn.addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      sourceTextarea.value = text;
      sourceTextarea.dispatchEvent(new Event("input"));
      showToast("Pasted from clipboard", "success");
    } catch {
      showToast("Clipboard access denied", "error");
    }
  });

  // Copy
  copyBtn.addEventListener("click", copyTranslation);

  // TTS
  sourceTts.addEventListener("click", () => speakText(sourceTextarea.value, sourceSelect.value));
  targetTts.addEventListener("click", () => speakText(currentTranslation, targetSelect.value));

  // Language change → auto-translate
  sourceSelect.addEventListener("change", () => {
    if (sourceTextarea.value.trim()) triggerTranslation();
  });
  targetSelect.addEventListener("change", () => {
    updateChipActive();
    if (sourceTextarea.value.trim()) triggerTranslation();
  });
}

function clearDebounce() {
  if (debounceTimer) clearTimeout(debounceTimer);
}

// ─── Core Translation ─────────────────────────────────────────
async function triggerTranslation() {
  const text = sourceTextarea.value.trim();
  if (!text) { clearAll(); return; }
  if (isTranslating) return;

  const srcLang = sourceSelect.value;
  const tgtLang = targetSelect.value;

  if (srcLang !== "auto" && srcLang === tgtLang) {
    displayTranslation(text, 100);
    return;
  }

  setLoadingState(true);
  hideStatus();

  try {
    const result = await translateWithMyMemory(text, srcLang, tgtLang);
    displayTranslation(result.translatedText, result.match * 100);
  } catch (err) {
    console.error("Translation error:", err);
    showStatus(
      "⚠️ Translation failed. Please check your connection and try again.",
      "error"
    );
    setLoadingState(false);
  }
}

async function translateWithMyMemory(text, srcLang, tgtLang) {
  // MyMemory API – free, up to 5000 chars/req, 1000 req/day
  const langPair = srcLang === "auto"
    ? `|${tgtLang}`
    : `${srcLang}|${tgtLang}`;

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langPair)}`;
  const response = await fetch(url);

  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();

  if (data.responseStatus !== 200) {
    throw new Error(data.responseDetails || "API error");
  }

  const translated = data.responseData.translatedText;
  const match      = data.responseData.match ?? 0;

  return { translatedText: translated, match };
}

function displayTranslation(text, matchPct) {
  currentTranslation = text;

  outputDiv.innerHTML = "";
  outputDiv.classList.add("has-text", "fade-in");
  outputDiv.classList.remove("loading");
  outputDiv.textContent = text;

  // Confidence bar
  if (typeof matchPct === "number") {
    const pct = Math.round(matchPct);
    confidenceWrap.style.display = "flex";
    confidenceFill.style.width   = `${pct}%`;
    confidenceVal.textContent    = `${pct}%`;
  }

  setLoadingState(false);
  hideStatus();
}

function setLoadingState(loading) {
  isTranslating = loading;
  translateBtn.disabled = loading;

  if (loading) {
    outputDiv.innerHTML = "";
    outputDiv.classList.add("loading");
    outputDiv.classList.remove("has-text");
    confidenceWrap.style.display = "none";

    const dots = document.createElement("div");
    dots.className = "loading-dots";
    dots.innerHTML = "<span></span><span></span><span></span>";
    outputDiv.appendChild(dots);

    translateBtn.style.opacity = "0.7";
  } else {
    translateBtn.style.opacity = "1";
    outputDiv.classList.remove("loading");
  }
}

// ─── Swap Languages ───────────────────────────────────────────
function swapLanguages() {
  const currentSrc = sourceSelect.value;
  const currentTgt = targetSelect.value;

  if (currentSrc === "auto") {
    showToast("Cannot swap Auto Detect", "error");
    return;
  }

  const prevOutput = currentTranslation;

  // Swap selectors
  sourceSelect.value = currentTgt;
  targetSelect.value = currentSrc;

  // Swap textarea content
  if (prevOutput) {
    sourceTextarea.value = prevOutput;
    sourceTextarea.dispatchEvent(new Event("input"));
  }

  updateChipActive();
  if (sourceTextarea.value.trim()) {
    setTimeout(triggerTranslation, 100);
  }
}

// ─── Clear ────────────────────────────────────────────────────
function clearAll() {
  sourceTextarea.value = "";
  outputDiv.innerHTML = "<span class='placeholder-text'>Translation will appear here…</span>";
  outputDiv.classList.remove("has-text", "loading", "fade-in");
  charCount.textContent = "0 / 5000";
  charCount.className = "char-count";
  currentTranslation = "";
  confidenceWrap.style.display = "none";
  hideStatus();
}

// ─── Copy ─────────────────────────────────────────────────────
async function copyTranslation() {
  if (!currentTranslation) {
    showToast("Nothing to copy yet!", "error");
    return;
  }
  try {
    await navigator.clipboard.writeText(currentTranslation);
    // Animate icon to checkmark
    copyIcon.innerHTML = `
      <polyline points="20 6 9 17 4 12" stroke="currentColor" stroke-width="2.5"
        stroke-linecap="round" stroke-linejoin="round"/>`;
    copyBtn.style.color = "#10b981";
    copyBtn.style.borderColor = "#10b981";
    showToast("✅ Copied to clipboard!", "success");
    setTimeout(() => {
      copyIcon.innerHTML = `
        <rect x="9" y="9" width="13" height="13" rx="2"/>
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>`;
      copyBtn.style.color = "";
      copyBtn.style.borderColor = "";
    }, 2000);
  } catch {
    showToast("Copy failed", "error");
  }
}

// ─── Text-to-Speech ───────────────────────────────────────────
function speakText(text, langCode) {
  if (!text || !text.trim()) {
    showToast("No text to speak", "error");
    return;
  }
  if (!("speechSynthesis" in window)) {
    showToast("TTS not supported in this browser", "error");
    return;
  }

  // Stop any ongoing speech
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    sourceTts.classList.remove("speaking");
    targetTts.classList.remove("speaking");
    if (currentSpeech && currentSpeech.text === text) return; // toggle off
  }

  const utterance = new SpeechSynthesisUtterance(text);

  // Map language code to BCP 47
  const bcp47 = mapToBCP47(langCode);
  if (bcp47) utterance.lang = bcp47;

  utterance.rate  = 0.95;
  utterance.pitch = 1.0;
  currentSpeech   = utterance;

  // Determine which button to animate
  const isSource = (text === sourceTextarea.value.trim()) || (text === sourceTextarea.value);
  const btn      = isSource ? sourceTts : targetTts;

  btn.classList.add("speaking");
  utterance.onend = () => { btn.classList.remove("speaking"); currentSpeech = null; };
  utterance.onerror = () => { btn.classList.remove("speaking"); currentSpeech = null; };

  window.speechSynthesis.speak(utterance);
}

function mapToBCP47(code) {
  const map = {
    "auto": "en",
    "zh": "zh-CN", "zh-TW": "zh-TW",
    "en": "en-US", "es": "es-ES", "fr": "fr-FR",
    "de": "de-DE", "it": "it-IT", "pt": "pt-BR",
    "ru": "ru-RU", "ar": "ar-SA", "ja": "ja-JP",
    "ko": "ko-KR", "hi": "hi-IN", "nl": "nl-NL",
    "pl": "pl-PL", "tr": "tr-TR", "sv": "sv-SE",
    "da": "da-DK", "fi": "fi-FI", "no": "no-NO",
    "cs": "cs-CZ", "sk": "sk-SK", "hu": "hu-HU",
    "ro": "ro-RO", "uk": "uk-UA", "el": "el-GR",
    "he": "he-IL", "th": "th-TH", "vi": "vi-VN",
    "id": "id-ID", "ms": "ms-MY", "fa": "fa-IR",
  };
  return map[code] || code;
}

// ─── Status helpers ───────────────────────────────────────────
function showStatus(msg, type = "info") {
  statusBar.textContent = msg;
  statusBar.className   = `status-bar ${type}`;
  statusBar.style.display = "block";
}
function hideStatus() {
  statusBar.style.display = "none";
}

// ─── Toast ────────────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, type = "") {
  toast.textContent = msg;
  toast.className   = "toast show" + (type ? ` ${type}` : "");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = "toast"; }, 2800);
}

// ─── Chip sync ────────────────────────────────────────────────
function updateChipActive() {
  const tgt = targetSelect.value;
  document.querySelectorAll(".chip").forEach(c => {
    c.classList.toggle("active", c.dataset.code === tgt);
  });
}
