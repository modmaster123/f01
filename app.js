(function () {
  "use strict";

  const STORAGE_CUSTOM_CARDS = "quicktalk_custom_cards_v1";
  const STORAGE_HISTORY = "quicktalk_history_v1";
  const STORAGE_API_KEY = "quicktalk_gemini_api_key_v1";

  const data = window.QUICKTALK_DATA;
  if (!data) {
    console.error("QUICKTALK_DATA not loaded.");
    return;
  }

  const state = {
    activeCategory: "daily",
    slots: {
      subject: null,
      state: null,
      need: []
    },
    quickPhrase: null,
    polishedResult: null,
    historyStack: [],
    recentHistory: loadJson(STORAGE_HISTORY, []),
    customCards: loadJson(STORAGE_CUSTOM_CARDS, []),
    geminiApiKey: loadString(STORAGE_API_KEY, ""),
    selectedPartnerReply: null,
    fsTheme: "dark",
    voices: [],
    toastTimer: null
  };

  // DOM References
  const el = {
    aiModePill: document.getElementById("ai-mode-pill"),
    slotBreadcrumbs: document.getElementById("slot-breadcrumbs"),
    sentenceModeTag: document.getElementById("sentence-mode-tag"),
    sentenceZh: document.getElementById("sentence-zh"),
    sentenceEn: document.getElementById("sentence-en"),
    sentenceJa: document.getElementById("sentence-ja"),
    sentenceSub: document.getElementById("sentence-subtranslations"),
    ttsStatus: document.getElementById("tts-status"),
    polishComparison: document.getElementById("polish-comparison"),
    polishEngineBadge: document.getElementById("polish-engine-badge"),
    polishRawText: document.getElementById("polish-raw-text"),
    polishZhText: document.getElementById("polish-zh-text"),
    polishEnText: document.getElementById("polish-en-text"),
    polishJaText: document.getElementById("polish-ja-text"),
    btnClosePolish: document.getElementById("btn-close-polish"),
    btnAiPolish: document.getElementById("btn-ai-polish"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    btnSpeak: document.getElementById("btn-speak"),
    btnUndo: document.getElementById("btn-undo"),
    btnClear: document.getElementById("btn-clear"),
    selectLang: document.getElementById("select-lang"),
    selectRate: document.getElementById("select-rate"),
    scenarioTabs: document.getElementById("scenario-tabs"),
    scenarioMeta: document.getElementById("scenario-meta"),
    titleSubject: document.getElementById("title-subject"),
    titleState: document.getElementById("title-state"),
    titleNeed: document.getElementById("title-need"),
    gridSubject: document.getElementById("grid-subject"),
    gridState: document.getElementById("grid-state"),
    gridNeed: document.getElementById("grid-need"),
    quickList: document.getElementById("quick-phrases-list"),
    historyList: document.getElementById("history-list"),
    btnClearHistory: document.getElementById("btn-clear-history"),
    fullscreenModal: document.getElementById("fullscreen-modal"),
    fsMainText: document.getElementById("fs-main-text"),
    fsEnText: document.getElementById("fs-en-text"),
    fsJaText: document.getElementById("fs-ja-text"),
    btnThemeDark: document.getElementById("btn-theme-dark"),
    btnThemeLight: document.getElementById("btn-theme-light"),
    btnFsSpeak: document.getElementById("btn-fs-speak"),
    btnFsClose: document.getElementById("btn-fs-close"),
    partnerReplyBanner: document.getElementById("partner-reply-banner"),
    partnerReplySelected: document.getElementById("partner-reply-selected"),
    partnerReplyButtons: document.getElementById("partner-reply-buttons"),
    btnOpenCustom: document.getElementById("btn-open-custom"),
    customCardModal: document.getElementById("custom-card-modal"),
    customCardForm: document.getElementById("custom-card-form"),
    customCategory: document.getElementById("custom-category"),
    customSlot: document.getElementById("custom-slot"),
    customEmoji: document.getElementById("custom-emoji"),
    customZh: document.getElementById("custom-zh"),
    customEn: document.getElementById("custom-en"),
    btnResetCustom: document.getElementById("btn-reset-custom"),
    btnOpenAiSettings: document.getElementById("btn-open-ai-settings"),
    aiSettingsModal: document.getElementById("ai-settings-modal"),
    aiSettingsForm: document.getElementById("ai-settings-form"),
    geminiApiKeyInput: document.getElementById("gemini-api-key"),
    btnClearApiKey: document.getElementById("btn-clear-api-key"),
    toast: document.getElementById("toast")
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }

  function loadString(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }

  function getAllCards() {
    return data.cards.concat(state.customCards);
  }

  function findCardById(id) {
    return getAllCards().find((c) => c.id === id) || null;
  }

  function pushUndoSnapshot() {
    state.historyStack.push({
      activeCategory: state.activeCategory,
      slots: {
        subject: state.slots.subject,
        state: state.slots.state,
        need: state.slots.need.slice()
      },
      quickPhrase: state.quickPhrase
    });
    if (state.historyStack.length > 20) {
      state.historyStack.shift();
    }
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2800);
  }

  function assembleRawSentence() {
    if (state.quickPhrase) {
      return {
        isEmpty: false,
        source: "quick",
        zh: state.quickPhrase.zh,
        en: state.quickPhrase.en,
        ja: state.quickPhrase.ja
      };
    }

    const subj = state.slots.subject ? findCardById(state.slots.subject) : null;
    const st = state.slots.state ? findCardById(state.slots.state) : null;
    const needs = state.slots.need.map(findCardById).filter(Boolean);

    if (!subj && !st && needs.length === 0) {
      return { isEmpty: true, source: "none", zh: "", en: "", ja: "" };
    }

    // Build smooth Traditional Chinese sentence
    const zhParts = [];
    if (subj) zhParts.push(subj.zh);
    if (st) zhParts.push(st.zh);
    if (needs.length > 0) {
      zhParts.push(needs.map((n) => n.zh).join("，並且"));
    }

    let zhSentence = "";
    if (zhParts.length === 1) {
      zhSentence = zhParts[0] + "。";
    } else if (subj && st && needs.length > 0) {
      zhSentence = `${subj.zh}${subj.zh.endsWith("，") ? "" : "，"}${st.zh}，${needs.map((n) => n.zh).join("、")}。`;
    } else {
      zhSentence = zhParts.join("，") + "。";
    }
    zhSentence = zhSentence.replace(/，，/g, "，").replace(/。。/g, "。");

    // Build English & Japanese sentences
    const enParts = [];
    if (subj) enParts.push(subj.en);
    if (st) enParts.push(st.en);
    if (needs.length > 0) enParts.push(needs.map((n) => n.en).join(", and "));
    const enSentence = enParts.join(", ").replace(/,\s*,/g, ",") + ".";

    const jaParts = [];
    if (subj) jaParts.push(subj.ja);
    if (st) jaParts.push(st.ja);
    if (needs.length > 0) jaParts.push(needs.map((n) => n.ja).join("、"));
    const jaSentence = jaParts.join("、").replace(/、、/g, "、") + "。";

    return {
      isEmpty: false,
      source: "builder",
      zh: zhSentence,
      en: enSentence,
      ja: jaSentence,
      parts: { subj, state: st, needs }
    };
  }

  function getActiveDisplaySentence() {
    const raw = assembleRawSentence();
    if (raw.isEmpty) return raw;
    if (state.polishedResult) {
      return {
        isEmpty: false,
        source: "polished",
        zh: state.polishedResult.zh_polite,
        en: state.polishedResult.en_polite,
        ja: state.polishedResult.ja_polite,
        rawZh: raw.zh
      };
    }
    return raw;
  }

  // Offline Context-Aware Natural Language Polisher (0ms, works without internet)
  function buildOfflinePolitePolish(raw) {
    const subj = raw.parts && raw.parts.subj ? raw.parts.subj.zh : "";
    const st = raw.parts && raw.parts.state ? raw.parts.state.zh : "";
    const needs = raw.parts && raw.parts.needs ? raw.parts.needs.map((n) => n.zh) : [];

    const subjEn = raw.parts && raw.parts.subj ? raw.parts.subj.en : "";
    const stEn = raw.parts && raw.parts.state ? raw.parts.state.en : "";
    const needsEn = raw.parts && raw.parts.needs ? raw.parts.needs.map((n) => n.en) : [];

    const subjJa = raw.parts && raw.parts.subj ? raw.parts.subj.ja : "";
    const stJa = raw.parts && raw.parts.state ? raw.parts.state.ja : "";
    const needsJa = raw.parts && raw.parts.needs ? raw.parts.needs.map((n) => n.ja) : [];

    let zhPolite = "";
    let enPolite = "";
    let jaPolite = "";

    if (raw.source === "quick") {
      zhPolite = `不好意思打擾您，${raw.zh.replace(/！$/, "")}，非常感謝您的體諒與協助！`;
      enPolite = `Excuse me for the inconvenience—${raw.en} Thank you so much for your kindness!`;
      jaPolite = `お手数をおかけして申し訳ありません。${raw.ja} ご配慮ありがとうございます。`;
    } else if (state.activeCategory === "medical") {
      const opener = subj ? `${subj}，` : "醫師／護理師您好，";
      const symptom = st ? `目前${st}` : "身體目前有些不適";
      const req = needs.length ? `，${needs.join("，並")}` : "";
      zhPolite = `不好意思打擾，${opener}${symptom}${req}。再麻煩您看螢幕協助，謝謝！`;

      const enCore = [subjEn, stEn, needsEn.join(" and ")].filter(Boolean).join("; ");
      enPolite = `Excuse me, Doctor/Nurse. ${enCore}. Thank you kindly for your medical assistance!`;

      const jaCore = [subjJa, stJa, needsJa.join("、")].filter(Boolean).join("。");
      jaPolite = `お忙しいところ恐れ入ります。${jaCore}。画面をご確認いただき、よろしくお願いいたします。`;
    } else if (state.activeCategory === "dining") {
      const opener = subj ? `${subj}，` : "老闆您好，不好意思，";
      const item = st ? `想點${st}` : "想點餐";
      const req = needs.length ? `，麻煩幫我${needs.join("、")}` : "";
      zhPolite = `${opener}${item}${req}，非常謝謝您！`;

      const enCore = [subjEn, stEn, needsEn.join(" and ")].filter(Boolean).join(", ");
      const needsGreeting = !/^(Hello|Excuse me)/i.test(enCore);
      enPolite = `${needsGreeting ? "Hello! " : ""}${enCore}, please. Thank you very much!`;

      const jaCore = [subjJa, stJa, needsJa.join("・")].filter(Boolean).join("、");
      jaPolite = `すみません、${jaCore} でお願いできますか？よろしくお願いいたします。`;
    } else if (state.activeCategory === "daily") {
      const core = [subj, st, needs.join("，並且")].filter(Boolean).join("，");
      zhPolite = `不好意思麻煩您，${core}，先謝謝您的幫忙！`;

      const enCore = [subjEn, stEn, needsEn.join(" and ")].filter(Boolean).join(", ");
      enPolite = `Excuse me, could you please help? ${enCore}. Thank you so much!`;

      const jaCore = [subjJa, stJa, needsJa.join("、")].filter(Boolean).join("、");
      jaPolite = `すみませんが、${jaCore}。お手数をおかけしますが、よろしくお願いいたします。`;
    } else {
      const core = [subj, st, needs.join("，")].filter(Boolean).join("，");
      zhPolite = `謝謝您的耐心，${core}，非常感謝！`;

      const enCore = [subjEn, stEn, needsEn.join(" and ")].filter(Boolean).join(". ");
      enPolite = `Thank you for your patience. ${enCore}. I really appreciate it!`;

      const jaCore = [subjJa, stJa, needsJa.join("、")].filter(Boolean).join("、");
      jaPolite = `ご丁寧にありがとうございます。${jaCore}。よろしくお願いいたします。`;
    }

    return {
      mode: "offline",
      zh_polite: zhPolite.replace(/，，/g, "，"),
      en_polite: enPolite.replace(/\.\./g, "."),
      ja_polite: jaPolite.replace(/。。/g, "。")
    };
  }

  async function runAiPolish() {
    const raw = assembleRawSentence();
    if (raw.isEmpty) {
      showToast("請先點選下方圖卡或右側快捷句");
      return;
    }

    // If already polished and clicked again, toggle off back to raw
    if (state.polishedResult) {
      state.polishedResult = null;
      renderConsole();
      return;
    }

    const apiKey = (state.geminiApiKey || "").trim();
    if (apiKey) {
      el.btnAiPolish.disabled = true;
      el.btnAiPolish.textContent = "✨ Gemini 潤飾中…";
      try {
        const endpoint =
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
          encodeURIComponent(apiKey);
        const prompt =
          `你是一位協助台灣失聲患者與外國旅客的溝通潤飾助手。` +
          `請將以下使用者點選圖卡組成的零碎語句（情境：${state.activeCategory}）` +
          `改寫成自然、溫和、有禮貌的繁體中文完整句，並提供對應的英文與日文禮貌表達。\n` +
          `原始句子：${raw.zh}\n` +
          `請嚴格回傳 JSON 格式：{"zh_polite":"...","en_polite":"...","ja_polite":"..."}`;

        const resp = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json", temperature: 0.3 }
          })
        });

        if (resp.ok) {
          const json = await resp.json();
          const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
          const parsed = text ? JSON.parse(text) : null;
          if (parsed && parsed.zh_polite) {
            state.polishedResult = {
              mode: "gemini",
              zh_polite: parsed.zh_polite,
              en_polite: parsed.en_polite || raw.en,
              ja_polite: parsed.ja_polite || raw.ja
            };
            renderConsole();
            showToast("已透過 Gemini 2.5 Flash 完成禮貌潤飾");
            return;
          }
        }
      } catch (err) {
        console.warn("Gemini API fallback to offline engine:", err);
      } finally {
        el.btnAiPolish.disabled = false;
        el.btnAiPolish.textContent = "✨ AI 智慧潤飾";
      }
    }

    // Default / Automatic Offline Fallback
    state.polishedResult = buildOfflinePolitePolish(raw);
    renderConsole();
    showToast("已完成情境禮貌潤飾與中英日轉換");
  }

  function recordHistory(displayObj) {
    if (!displayObj || displayObj.isEmpty) return;
    const cat = data.categories.find((c) => c.id === state.activeCategory);
    const entry = {
      zh: displayObj.zh,
      en: displayObj.en,
      ja: displayObj.ja,
      tag: displayObj.source === "quick" ? "快捷句" : cat ? cat.emoji : "💬"
    };
    state.recentHistory = [
      entry,
      ...state.recentHistory.filter((item) => item.zh !== entry.zh)
    ].slice(0, 5);
    saveJson(STORAGE_HISTORY, state.recentHistory);
    renderHistory();
  }

  // Web Speech API (TTS)
  function refreshVoices() {
    if ("speechSynthesis" in window) {
      state.voices = window.speechSynthesis.getVoices() || [];
    }
  }

  function pickVoice(lang) {
    if (!state.voices.length) refreshVoices();
    const target = lang.toLowerCase();
    const exact = state.voices.find((v) => v.lang.toLowerCase() === target);
    if (exact) return exact;
    const prefix = target.split("-")[0];
    return state.voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null;
  }

  function speakCurrentSentence() {
    const active = getActiveDisplaySentence();
    if (active.isEmpty) {
      showToast("請先點選下方圖卡或右側快捷句");
      return;
    }

    recordHistory(active);

    if (!("speechSynthesis" in window)) {
      showToast("目前瀏覽器不支援 Web Speech 語音朗讀，請使用放大字卡展示");
      return;
    }

    const lang = el.selectLang.value;
    const rate = parseFloat(el.selectRate.value) || 1.0;
    const textToSpeak =
      lang === "en-US" ? active.en : lang === "ja-JP" ? active.ja : active.zh;

    // Cancel any queued speech to prevent overlapping audio on rapid clicks
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = lang;
    utterance.rate = rate;
    const matchedVoice = pickVoice(lang);
    if (matchedVoice) utterance.voice = matchedVoice;

    utterance.onstart = () => {
      el.btnSpeak.classList.add("is-speaking");
      el.btnSpeak.textContent = "🔊 正在朗讀中…";
      el.ttsStatus.textContent = `🔊 播放中 (${lang} · ${rate}x)`;
    };
    utterance.onend = () => {
      el.btnSpeak.classList.remove("is-speaking");
      el.btnSpeak.textContent = "🔊 語音朗讀";
      el.ttsStatus.textContent = "";
    };
    utterance.onerror = () => {
      el.btnSpeak.classList.remove("is-speaking");
      el.btnSpeak.textContent = "🔊 語音朗讀";
      el.ttsStatus.textContent = "（本機裝置無對應語音包，可改用放大字卡）";
    };

    window.speechSynthesis.speak(utterance);
  }

  // Rendering Functions
  function renderAiModePill() {
    const hasKey = Boolean((state.geminiApiKey || "").trim());
    el.aiModePill.textContent = hasKey ? "☁️ Gemini API + 離線備援" : "⚡ 離線情境引擎";
    el.aiModePill.classList.toggle("is-cloud", hasKey);
  }

  function renderTabs() {
    el.scenarioTabs.innerHTML = "";
    data.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (state.activeCategory === cat.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", state.activeCategory === cat.id ? "true" : "false");
      btn.innerHTML = `<span class="tab-emoji">${cat.emoji}</span><span>${cat.name}</span>`;
      btn.addEventListener("click", () => {
        if (state.activeCategory !== cat.id) {
          pushUndoSnapshot();
          state.activeCategory = cat.id;
          state.slots = { subject: null, state: null, need: [] };
          state.quickPhrase = null;
          state.polishedResult = null;
          renderAll();
        }
      });
      el.scenarioTabs.appendChild(btn);
    });

    const currentCat = data.categories.find((c) => c.id === state.activeCategory);
    if (currentCat) {
      el.scenarioMeta.innerHTML = `<span><strong>${currentCat.emoji} ${currentCat.name}</strong>：${currentCat.subtitle}</span><span>依序點選 ① → ② → ③ 即可組句</span>`;
      el.titleSubject.textContent = currentCat.slotLabels.subject;
      el.titleState.textContent = currentCat.slotLabels.state;
      el.titleNeed.textContent = currentCat.slotLabels.need;
    }
  }

  function createCardButton(card, isSelected, isCustom) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vocab-card" + (isSelected ? " is-selected" : "") + (isCustom ? " is-custom" : "");
    btn.innerHTML = `
      <span class="card-emoji" aria-hidden="true">${card.emoji}</span>
      <div class="card-text-wrap">
        <div class="card-zh">${escapeHtml(card.zh)}</div>
        <div class="card-sub">${escapeHtml(card.en)}</div>
      </div>
    `;
    btn.addEventListener("click", () => handleCardClick(card));
    return btn;
  }

  function handleCardClick(card) {
    pushUndoSnapshot();
    state.quickPhrase = null;
    state.polishedResult = null;

    if (card.slot === "subject" || card.slot === "state") {
      state.slots[card.slot] = state.slots[card.slot] === card.id ? null : card.id;
    } else if (card.slot === "need") {
      const idx = state.slots.need.indexOf(card.id);
      if (idx >= 0) {
        state.slots.need.splice(idx, 1);
      } else {
        if (state.slots.need.length >= 3) {
          state.slots.need.shift();
          showToast("需求插槽最多同時選擇 3 項，已自動替換最舊一項");
        }
        state.slots.need.push(card.id);
      }
    }

    renderConsole();
    renderCards();
  }

  function renderCards() {
    const cards = getAllCards().filter((c) => c.category === state.activeCategory);
    const customIds = new Set(state.customCards.map((c) => c.id));

    el.gridSubject.innerHTML = "";
    el.gridState.innerHTML = "";
    el.gridNeed.innerHTML = "";

    cards.forEach((card) => {
      const isCustom = customIds.has(card.id);
      if (card.slot === "subject") {
        el.gridSubject.appendChild(createCardButton(card, state.slots.subject === card.id, isCustom));
      } else if (card.slot === "state") {
        el.gridState.appendChild(createCardButton(card, state.slots.state === card.id, isCustom));
      } else if (card.slot === "need") {
        el.gridNeed.appendChild(createCardButton(card, state.slots.need.includes(card.id), isCustom));
      }
    });
  }

  function renderConsole() {
    const subj = state.slots.subject ? findCardById(state.slots.subject) : null;
    const st = state.slots.state ? findCardById(state.slots.state) : null;
    const needs = state.slots.need.map(findCardById).filter(Boolean);

    const pills = el.slotBreadcrumbs.querySelectorAll("[data-slot-indicator]");
    pills.forEach((pill) => {
      const kind = pill.getAttribute("data-slot-indicator");
      if (kind === "subject") {
        pill.textContent = subj ? `① ${subj.emoji} ${subj.zh}` : "① 起手／主詞：未選";
        pill.classList.toggle("slot-empty", !subj);
      } else if (kind === "state") {
        pill.textContent = st ? `② ${st.emoji} ${st.zh}` : "② 狀態／品項：未選";
        pill.classList.toggle("slot-empty", !st);
      } else if (kind === "need") {
        pill.textContent = needs.length
          ? `③ ${needs.map((n) => n.emoji + " " + n.zh).join(" + ")}`
          : "③ 需求／程度：未選";
        pill.classList.toggle("slot-empty", needs.length === 0);
      }
    });

    const raw = assembleRawSentence();
    const active = getActiveDisplaySentence();

    if (active.isEmpty) {
      el.sentenceModeTag.textContent = "📢 當前溝通語句";
      el.sentenceZh.textContent = "請點選下方情境圖卡（1～3 個步驟）或右側快捷句，即可自動組成完整語句…";
      el.sentenceZh.classList.add("is-placeholder");
      el.sentenceSub.hidden = true;
      el.polishComparison.hidden = true;
      el.btnAiPolish.classList.remove("is-active");
      el.btnAiPolish.textContent = "✨ AI 智慧潤飾";
      return;
    }

    el.sentenceZh.classList.remove("is-placeholder");
    el.sentenceZh.textContent = active.zh;
    el.sentenceEn.textContent = active.en;
    el.sentenceJa.textContent = active.ja;
    el.sentenceSub.hidden = false;

    if (state.polishedResult) {
      el.sentenceModeTag.textContent = "✨ 已套用 AI 禮貌潤飾完整句";
      el.polishEngineBadge.textContent =
        state.polishedResult.mode === "gemini"
          ? "✨ Gemini 2.5 Flash 雲端智慧潤飾完成"
          : "✨ 離線情境自然語言潤飾（Before vs After 對照）";
      el.polishRawText.textContent = raw.zh;
      el.polishZhText.textContent = state.polishedResult.zh_polite;
      el.polishEnText.textContent = state.polishedResult.en_polite;
      el.polishJaText.textContent = state.polishedResult.ja_polite;
      el.polishComparison.hidden = false;
      el.btnAiPolish.classList.add("is-active");
      el.btnAiPolish.textContent = "✨ 已套用潤飾（點此還原）";
    } else {
      el.sentenceModeTag.textContent =
        active.source === "quick" ? "⚡ 已載入緊急快捷句" : "📢 當前組合語句";
      el.polishComparison.hidden = true;
      el.btnAiPolish.classList.remove("is-active");
      el.btnAiPolish.textContent = "✨ AI 智慧潤飾";
    }
  }

  function renderQuickPhrases() {
    el.quickList.innerHTML = "";
    data.quickPhrases.forEach((qp) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-btn";
      btn.innerHTML = `<span class="quick-btn-emoji" aria-hidden="true">${qp.emoji}</span><span>${escapeHtml(qp.zh)}</span>`;
      btn.addEventListener("click", () => {
        pushUndoSnapshot();
        state.slots = { subject: null, state: null, need: [] };
        state.polishedResult = null;
        state.quickPhrase = qp;
        recordHistory({ isEmpty: false, source: "quick", zh: qp.zh, en: qp.en, ja: qp.ja });
        renderConsole();
        renderCards();
      });
      el.quickList.appendChild(btn);
    });
  }

  function renderHistory() {
    el.historyList.innerHTML = "";
    if (!state.recentHistory.length) {
      el.historyList.innerHTML =
        '<p class="history-empty">尚無使用紀錄，點選圖卡或快捷句後將自動保存於此。</p>';
      return;
    }

    state.recentHistory.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      btn.innerHTML = `<span>${escapeHtml(item.zh)}</span><span class="history-tag">${escapeHtml(item.tag)}</span>`;
      btn.addEventListener("click", () => {
        pushUndoSnapshot();
        state.slots = { subject: null, state: null, need: [] };
        state.polishedResult = null;
        state.quickPhrase = { zh: item.zh, en: item.en, ja: item.ja };
        renderConsole();
        renderCards();
      });
      el.historyList.appendChild(btn);
    });
  }

  function renderPartnerButtons() {
    el.partnerReplyButtons.innerHTML = "";
    data.partnerReplies.forEach((pr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "partner-btn" + (state.selectedPartnerReply === pr.id ? " is-selected" : "");
      btn.textContent = `${pr.emoji} ${pr.zh}`;
      btn.addEventListener("click", () => {
        state.selectedPartnerReply = pr.id;
        el.partnerReplySelected.textContent = `${pr.emoji} ${pr.zh}（${pr.en}）`;
        el.partnerReplyBanner.hidden = false;
        renderPartnerButtons();
      });
      el.partnerReplyButtons.appendChild(btn);
    });
  }

  function openFullscreenModal() {
    const active = getActiveDisplaySentence();
    if (active.isEmpty) {
      showToast("請先點選下方圖卡或右側快捷句");
      return;
    }
    recordHistory(active);
    el.fsMainText.textContent = active.zh;
    el.fsEnText.textContent = `EN: ${active.en}`;
    el.fsJaText.textContent = `JA: ${active.ja}`;
    if (!state.selectedPartnerReply) {
      el.partnerReplyBanner.hidden = true;
    } else {
      const pr = data.partnerReplies.find((p) => p.id === state.selectedPartnerReply);
      if (pr) {
        el.partnerReplySelected.textContent = `${pr.emoji} ${pr.zh}（${pr.en}）`;
        el.partnerReplyBanner.hidden = false;
      }
    }
    renderPartnerButtons();
    el.fullscreenModal.hidden = false;
  }

  function applyFsTheme(theme) {
    state.fsTheme = theme;
    el.fullscreenModal.classList.toggle("theme-dark", theme === "dark");
    el.fullscreenModal.classList.toggle("theme-light", theme === "light");
    el.btnThemeDark.classList.toggle("is-active", theme === "dark");
    el.btnThemeLight.classList.toggle("is-active", theme === "light");
  }

  function renderAll() {
    renderAiModePill();
    renderTabs();
    renderCards();
    renderConsole();
    renderQuickPhrases();
    renderHistory();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event Bindings
  function bindEvents() {
    el.btnAiPolish.addEventListener("click", runAiPolish);
    el.btnClosePolish.addEventListener("click", () => {
      state.polishedResult = null;
      renderConsole();
    });

    el.btnFullscreen.addEventListener("click", openFullscreenModal);
    el.btnFsClose.addEventListener("click", () => {
      el.fullscreenModal.hidden = true;
      state.selectedPartnerReply = null;
    });
    el.btnFsSpeak.addEventListener("click", speakCurrentSentence);
    el.btnSpeak.addEventListener("click", speakCurrentSentence);

    el.btnThemeDark.addEventListener("click", () => applyFsTheme("dark"));
    el.btnThemeLight.addEventListener("click", () => applyFsTheme("light"));

    el.btnUndo.addEventListener("click", () => {
      const prev = state.historyStack.pop();
      if (!prev) {
        showToast("目前已是最早的狀態");
        return;
      }
      state.activeCategory = prev.activeCategory;
      state.slots = prev.slots;
      state.quickPhrase = prev.quickPhrase;
      state.polishedResult = null;
      renderAll();
    });

    el.btnClear.addEventListener("click", () => {
      pushUndoSnapshot();
      state.slots = { subject: null, state: null, need: [] };
      state.quickPhrase = null;
      state.polishedResult = null;
      renderConsole();
      renderCards();
    });

    el.btnClearHistory.addEventListener("click", () => {
      state.recentHistory = [];
      saveJson(STORAGE_HISTORY, []);
      renderHistory();
    });

    // Modals close buttons
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-close-modal");
        document.getElementById(id).hidden = true;
      });
    });

    // Custom Card Modal
    el.btnOpenCustom.addEventListener("click", () => {
      el.customCategory.value = state.activeCategory;
      el.customCardModal.hidden = false;
    });

    document.querySelectorAll(".emoji-pick").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.customEmoji.value = btn.getAttribute("data-emoji");
      });
    });

    el.customCardForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const zh = el.customZh.value.trim();
      if (!zh) return;
      const en = el.customEn.value.trim() || zh;
      const newCard = {
        id: "custom_" + Date.now(),
        category: el.customCategory.value,
        slot: el.customSlot.value,
        emoji: el.customEmoji.value.trim() || "⭐",
        zh,
        en,
        ja: zh
      };
      state.customCards.push(newCard);
      saveJson(STORAGE_CUSTOM_CARDS, state.customCards);
      state.activeCategory = newCard.category;
      el.customZh.value = "";
      el.customEn.value = "";
      el.customCardModal.hidden = true;
      renderAll();
      showToast(`已新增自訂詞卡「${newCard.emoji} ${newCard.zh}」`);
    });

    el.btnResetCustom.addEventListener("click", () => {
      state.customCards = [];
      saveJson(STORAGE_CUSTOM_CARDS, []);
      el.customCardModal.hidden = true;
      renderAll();
      showToast("已清除所有自訂詞卡");
    });

    // AI Settings Modal
    el.btnOpenAiSettings.addEventListener("click", () => {
      el.geminiApiKeyInput.value = state.geminiApiKey || "";
      el.aiSettingsModal.hidden = false;
    });

    el.aiSettingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.geminiApiKey = el.geminiApiKeyInput.value.trim();
      try {
        if (state.geminiApiKey) localStorage.setItem(STORAGE_API_KEY, state.geminiApiKey);
        else localStorage.removeItem(STORAGE_API_KEY);
      } catch {
        // Ignore storage error
      }
      el.aiSettingsModal.hidden = true;
      renderAiModePill();
      showToast(state.geminiApiKey ? "已啟用 Gemini 2.5 Flash 雲端潤飾" : "已切換為離線情境潤飾引擎");
    });

    el.btnClearApiKey.addEventListener("click", () => {
      state.geminiApiKey = "";
      el.geminiApiKeyInput.value = "";
      try {
        localStorage.removeItem(STORAGE_API_KEY);
      } catch {
        // Ignore
      }
      renderAiModePill();
      showToast("已清除 API Key，改用離線情境引擎");
    });

    // Keyboard Escape closes open modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        el.fullscreenModal.hidden = true;
        el.customCardModal.hidden = true;
        el.aiSettingsModal.hidden = true;
      }
    });
  }

  // Deterministic Demo Query/Hash Mode for Verification & Screenshots
  function applyDemoModeFromUrl() {
    const searchDemo = new URLSearchParams(window.location.search).get("demo");
    const hashDemo = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("demo");
    const demo = hashDemo || searchDemo;
    if (!demo) return;

    el.fullscreenModal.hidden = true;
    state.selectedPartnerReply = null;
    state.quickPhrase = null;
    state.polishedResult = null;

    if (demo === "overview") {
      state.activeCategory = "daily";
      state.slots = { subject: "d_s1", state: "d_st1", need: ["d_n1"] };
      state.recentHistory = [
        { zh: "我目前失聲無法說話，喉嚨劇烈疼痛，疼痛程度約 7～8 分。", en: "I currently lost my voice and cannot speak, I have severe throat pain, the pain level is around 7-8 out of 10.", ja: "今、声が出なくて話せません、喉がひどく痛みます、痛みのレベルは10段階中7〜8です。", tag: "🏥" },
        { zh: "老闆您好，我要點餐，一份招牌主餐，不要加香菜與蔥花。", en: "Hello, I would like to order, one signature main dish, no cilantro or green onions.", ja: "すみません、注文をお願いします、おすすめのメイン料理を一つ、パクチーとネギ抜きで。", tag: "🍜" }
      ];
    } else if (demo === "medical") {
      state.activeCategory = "medical";
      state.slots = { subject: "m_s1", state: "m_st1", need: ["m_n1"] };
    } else if (demo === "polish") {
      state.activeCategory = "medical";
      state.slots = { subject: "m_s1", state: "m_st1", need: ["m_n1"] };
      state.polishedResult = buildOfflinePolitePolish(assembleRawSentence());
    } else if (demo === "fullscreen") {
      state.activeCategory = "medical";
      state.slots = { subject: "m_s1", state: "m_st1", need: ["m_n1"] };
      state.polishedResult = buildOfflinePolitePolish(assembleRawSentence());
      state.selectedPartnerReply = "pr1";
      renderAll();
      openFullscreenModal();
      return;
    } else if (demo === "dining") {
      state.activeCategory = "dining";
      state.slots = { subject: "f_s1", state: "f_st1", need: ["f_n1", "f_n3"] };
    }
    renderAll();
  }

  // Initialize
  document.addEventListener("DOMContentLoaded", () => {
    refreshVoices();
    if ("speechSynthesis" in window && "onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
    bindEvents();
    renderAll();
    applyDemoModeFromUrl();
    window.addEventListener("hashchange", applyDemoModeFromUrl);
  });
})();
