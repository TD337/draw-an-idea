(() => {
  "use strict";

  const CATEGORY_ORDER = ["form", "spark", "constraint", "time"];
  const SUPPORTED_LANGS = ["zh", "en", "fr", "ru", "es"];
  const FAVORITES_KEY = "chouge-linggan:favorites:v2";
  const LANGUAGE_KEY = "chouge-linggan:language:v1";
  const LOCALE_BY_LANG = {
    zh: "zh-CN",
    en: "en-US",
    fr: "fr-FR",
    ru: "ru-RU",
    es: "es-ES",
  };
  const WEEKDAYS_ZH = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const deck = window.CREATIVE_DECK;
  const TEXT = window.CREATIVE_TEXT;

  const ICONS = {
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.7"/><path d="M20 5v6h-6"/></svg>',
  };

  const els = {
    cards: document.getElementById("cards"),
    taskText: document.getElementById("task-text"),
    taskPanel: document.querySelector(".task-panel"),
    todayDate: document.getElementById("today-date"),
    brandTitle: document.getElementById("brand-title"),
    favoriteBtn: document.getElementById("favorite-btn"),
    favoriteBtnLabel: document.getElementById("favorite-btn-label"),
    copyBtn: document.getElementById("copy-btn"),
    linkBtn: document.getElementById("link-btn"),
    shareBtn: document.getElementById("share-btn"),
    drawBtn: document.getElementById("draw-btn"),
    dailyBtn: document.getElementById("daily-btn"),
    unlockBtn: document.getElementById("unlock-btn"),
    timerPanel: document.getElementById("timer-panel"),
    timerSub: document.getElementById("timer-sub"),
    timerClock: document.getElementById("timer-clock"),
    timerToggle: document.getElementById("timer-toggle"),
    timerReset: document.getElementById("timer-reset"),
    timerStatus: document.getElementById("timer-status"),
    favoritesSection: document.getElementById("favorites-section"),
    favoritesList: document.getElementById("favorites-list"),
    favoritesCount: document.getElementById("favorites-count"),
    toast: document.getElementById("toast"),
    langSwitch: document.getElementById("lang-switch"),
    metaDescription: document.querySelector('meta[name="description"]'),
  };

  const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const pad2 = (value) => String(value).padStart(2, "0");
  let toastTimer = null;

  function getInitialLanguage() {
    try {
      const stored = window.localStorage.getItem(LANGUAGE_KEY);
      if (SUPPORTED_LANGS.includes(stored)) return stored;
    } catch (error) {
      // Ignore storage failures and fall back to the browser language.
    }
    const browserLanguage = String(
      (navigator.languages && navigator.languages[0]) || navigator.language || ""
    ).toLowerCase();
    const shortCode = browserLanguage.slice(0, 2);
    return SUPPORTED_LANGS.includes(shortCode) ? shortCode : "en";
  }

  let lang = getInitialLanguage();

  function currentText() {
    return (TEXT && TEXT[lang]) || (TEXT && TEXT.en) || {};
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[character]));
  }

  function todayKey() {
    const date = new Date();
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function formatDisplayDate() {
    const date = new Date();
    if (lang === "zh") {
      return `${date.getMonth() + 1} 月 ${date.getDate()} 日 · ${WEEKDAYS_ZH[date.getDay()]}`;
    }
    try {
      return new Intl.DateTimeFormat(LOCALE_BY_LANG[lang] || "en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(date);
    } catch (error) {
      return todayKey();
    }
  }

  function formatImageDate() {
    const date = new Date();
    if (lang === "zh") {
      return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`;
    }
    try {
      return new Intl.DateTimeFormat(LOCALE_BY_LANG[lang] || "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(date);
    } catch (error) {
      return todayKey();
    }
  }

  const pools = {};
  if (deck && deck.cards) {
    CATEGORY_ORDER.forEach((key) => {
      pools[key] = Array.isArray(deck.cards[key]) ? deck.cards[key] : [];
    });
  } else {
    CATEGORY_ORDER.forEach((key) => {
      pools[key] = [];
    });
  }

  function deckIsUsable() {
    if (!deck || !TEXT || !deck.categories || !deck.cards) return false;
    if (!SUPPORTED_LANGS.every((language) => Boolean(TEXT[language]))) return false;
    return CATEGORY_ORDER.every((key) => {
      const labels = deck.categories[key];
      if (!labels || !SUPPORTED_LANGS.every((language) => typeof labels[language] === "string")) {
        return false;
      }
      const cards = deck.cards[key];
      if (!Array.isArray(cards) || cards.length === 0) return false;
      return cards.every((card) => {
        if (!card || typeof card.id !== "string" || !card.id) return false;
        return SUPPORTED_LANGS.every((language) => {
          const value = card[language];
          if (key === "time") {
            return Boolean(value && typeof value === "object" && typeof value.text === "string");
          }
          return typeof value === "string" && value.length > 0;
        });
      });
    });
  }

  function categoryLabel(key) {
    const labels = deck && deck.categories ? deck.categories[key] : null;
    if (!labels) return key;
    return labels[lang] || labels.en || labels.zh || key;
  }

  function localizeCard(key, source) {
    if (!source) return null;
    const value = source[lang] !== undefined ? source[lang] : (source.en !== undefined ? source.en : source.zh);
    if (key === "time") {
      const data = value && typeof value === "object" ? value : {};
      return {
        id: source.id,
        text: String(data.text || ""),
        note: String(data.note || ""),
        minutes: Number.isFinite(source.minutes) ? source.minutes : null,
      };
    }
    return { id: source.id, text: String(value || "") };
  }

  function findSourceCard(key, id) {
    if (!pools[key]) return null;
    return pools[key].find((card) => card.id === id) || null;
  }

  function localizedCardsFromIds(ids) {
    if (!ids) return null;
    const cards = {};
    for (const key of CATEGORY_ORDER) {
      const source = findSourceCard(key, ids[key]);
      if (!source) return null;
      cards[key] = localizeCard(key, source);
    }
    return cards;
  }

  function refreshLocalizedCards() {
    CATEGORY_ORDER.forEach((key) => {
      const current = state.cards[key];
      if (!current) return;
      const source = findSourceCard(key, current.id);
      if (source) state.cards[key] = localizeCard(key, source);
    });
  }

  function comboKey(cards) {
    return CATEGORY_ORDER.map((key) => cards[key].id).join("§");
  }

  function timeSentence(time) {
    const tr = currentText();
    if (time.minutes == null) return tr.timeUnlimited;
    return String(tr.timeLimitTemplate || "{time}").replace("{time}", time.text);
  }

  function sparkQuoted(text) {
    const tr = currentText();
    return `${tr.sparkOpen || ""}${text}${tr.sparkClose || ""}`;
  }

  function plainSentence(cards) {
    const tr = currentText();
    const sentence = tr.sentence || {};
    return [
      cards.form.text,
      sentence.formToSpark || "",
      sparkQuoted(cards.spark.text),
      sentence.sparkToConstraint || "",
      cards.constraint.text,
      sentence.constraintToTime || "",
      timeSentence(cards.time),
      sentence.end || "",
    ].join("");
  }

  function splitLeadingPunctuation(value) {
    const text = String(value || "");
    const match = text.match(/^[.,!?;:，。！？；：、]+/);
    if (!match) return { punctuation: "", rest: text };
    return { punctuation: match[0], rest: text.slice(match[0].length) };
  }

  function taskHtml(cards) {
    const tr = currentText();
    const sentence = tr.sentence || {};
    const formJoin = splitLeadingPunctuation(sentence.formToSpark);
    const sparkJoin = splitLeadingPunctuation(sentence.sparkToConstraint);
    const constraintJoin = splitLeadingPunctuation(sentence.constraintToTime);
    const end = String(sentence.end || "");
    const joiner = (text) => (text ? `<span class="joiner">${escapeHtml(text)}</span>` : "");
    return [
      `<span class="hl hl--form">${escapeHtml(cards.form.text + formJoin.punctuation)}</span>`,
      joiner(formJoin.rest),
      `<span class="hl hl--spark">${escapeHtml(sparkQuoted(cards.spark.text) + sparkJoin.punctuation)}</span>`,
      joiner(sparkJoin.rest),
      `<span class="hl hl--constraint">${escapeHtml(cards.constraint.text + constraintJoin.punctuation)}</span>`,
      joiner(constraintJoin.rest),
      `<span class="hl hl--time">${escapeHtml(timeSentence(cards.time) + end)}</span>`,
    ].join("");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ---------- Favorites storage ---------- */

  function normalizeFavorite(item) {
    if (!item || !item.ids || typeof item.ids !== "object") return null;
    const ids = {};
    for (const key of CATEGORY_ORDER) {
      const id = item.ids[key];
      if (typeof id !== "string" || !findSourceCard(key, id)) return null;
      ids[key] = id;
    }
    return {
      key: CATEGORY_ORDER.map((key) => ids[key]).join("§"),
      ids,
      savedAt: Number(item.savedAt) || 0,
    };
  }

  function loadFavorites() {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeFavorite).filter(Boolean);
    } catch (error) {
      return [];
    }
  }

  function persistFavorites() {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
      return true;
    } catch (error) {
      return false;
    }
  }

  /* ---------- State ---------- */

  const state = {
    cards: {},
    locked: { form: false, spark: false, constraint: false, time: false },
    favorites: loadFavorites(),
    timer: {
      totalSeconds: 0,
      remainingSeconds: 0,
      endAt: 0,
      intervalId: null,
      running: false,
      unlimited: false,
    },
  };

  /* ---------- Card drawing ---------- */

  function pickRandomCard(key, current) {
    const pool = pools[key] || [];
    if (pool.length === 0) return null;
    const choices = pool.filter((card) => !current || card.id !== current.id);
    const source = (choices.length > 0 ? choices : pool)[Math.floor(Math.random() * (choices.length > 0 ? choices.length : pool.length))];
    return localizeCard(key, source);
  }

  function hashString(input) {
    let hash = 2166136261;
    for (let index = 0; index < input.length; index += 1) {
      hash ^= input.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value + 0x6d2b79f5) | 0;
      let mixed = Math.imul(value ^ (value >>> 15), 1 | value);
      mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
      return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
  }

  function dailyCombo() {
    const random = mulberry32(hashString(`chouge-linggan|${todayKey()}`));
    const combo = {};
    CATEGORY_ORDER.forEach((key) => {
      const pool = pools[key];
      const source = pool[Math.floor(random() * pool.length)];
      combo[key] = localizeCard(key, source);
    });
    return combo;
  }

  function updateTask() {
    if (!state.cards.form) return;
    els.taskText.innerHTML = taskHtml(state.cards);
    els.taskText.classList.remove("is-updating");
    void els.taskText.offsetWidth;
    els.taskText.classList.add("is-updating");
  }

  function updateUnlockButton() {
    const anyLocked = CATEGORY_ORDER.some((key) => state.locked[key]);
    els.unlockBtn.hidden = !anyLocked;
  }

  function isFavorited(cards) {
    const key = comboKey(cards);
    return state.favorites.some((favorite) => favorite.key === key);
  }

  function updateFavoriteButton() {
    if (!state.cards.form) return;
    const tr = currentText();
    const active = isFavorited(state.cards);
    els.favoriteBtn.classList.toggle("is-active", active);
    els.favoriteBtn.setAttribute("aria-pressed", String(active));
    els.favoriteBtnLabel.textContent = active ? tr.favoriteAdded : tr.favoriteAdd;
  }

  function updateLockedCard(key) {
    const cardEl = els.cards.querySelector(`.card[data-key="${key}"]`);
    if (!cardEl) return;
    const tr = currentText();
    const locked = state.locked[key];
    cardEl.classList.toggle("is-locked", locked);

    const lockBtn = cardEl.querySelector(".lock-btn");
    if (lockBtn) {
      lockBtn.setAttribute("aria-pressed", String(locked));
      lockBtn.setAttribute("aria-label", locked ? tr.unlockAria : tr.lockAria);
      lockBtn.innerHTML = `${locked ? ICONS.lock : ICONS.unlock}<span>${escapeHtml(locked ? tr.locked : tr.lock)}</span>`;
    }

    const rerollBtn = cardEl.querySelector(".reroll-btn");
    if (rerollBtn) rerollBtn.disabled = locked;
  }

  function renderCards(changedKeys, options = {}) {
    const animate = options.animate !== false;
    const changed = new Set(changedKeys || CATEGORY_ORDER);
    const tr = currentText();

    els.cards.innerHTML = CATEGORY_ORDER.map((key, index) => {
      const card = state.cards[key];
      if (!card) return "";
      const locked = state.locked[key];
      const isNew = animate && changed.has(key);
      const note = key === "time" && card.note
        ? `<span class="card__note">${escapeHtml(card.note)}</span>`
        : "";
      const classes = [
        "card",
        `card--${key}`,
        locked ? "is-locked" : "",
        isNew ? "is-entering" : "",
      ].filter(Boolean).join(" ");

      return `
        <article class="${classes}" data-key="${key}" style="--enter-delay:${Math.min(index * 60, 180)}ms">
          <div class="card__head">
            <span class="card__label">${escapeHtml(categoryLabel(key))}</span>
            <button class="lock-btn" type="button" data-action="lock" aria-pressed="${locked}" aria-label="${escapeHtml(locked ? tr.unlockAria : tr.lockAria)}">
              ${locked ? ICONS.lock : ICONS.unlock}<span>${escapeHtml(locked ? tr.locked : tr.lock)}</span>
            </button>
          </div>
          <p class="card__text">${escapeHtml(card.text)}${note}</p>
          <div class="card__foot">
            <button class="reroll-btn" type="button" data-action="reroll" aria-label="${escapeHtml(`${tr.rerollAriaPrefix}${card.text}`)}" ${locked ? "disabled" : ""}>
              ${ICONS.refresh}<span>${escapeHtml(tr.reroll)}</span>
            </button>
          </div>
        </article>`;
    }).join("");

    updateTask();
    updateFavoriteButton();
    updateUnlockButton();
    updatePermalink();
  }

  function rerollCard(key) {
    if (state.locked[key]) return;
    state.cards[key] = pickRandomCard(key, state.cards[key]);
    renderCards([key]);
    if (key === "time") resetTimerForCurrentTime();
  }

  function drawUnlocked() {
    const tr = currentText();
    const unlockedKeys = CATEGORY_ORDER.filter((key) => !state.locked[key]);
    if (unlockedKeys.length === 0) {
      showToast(tr.toastAllLocked);
      return;
    }
    unlockedKeys.forEach((key) => {
      state.cards[key] = pickRandomCard(key, state.cards[key]);
    });
    renderCards(unlockedKeys);
    if (unlockedKeys.includes("time")) resetTimerForCurrentTime();
  }

  function drawDaily() {
    const tr = currentText();
    const combo = dailyCombo();
    const alreadyDaily = CATEGORY_ORDER.every(
      (key) => state.cards[key] && state.cards[key].id === combo[key].id
    );
    if (alreadyDaily) {
      showToast(tr.toastAlreadyDaily);
      return;
    }
    CATEGORY_ORDER.forEach((key) => {
      state.cards[key] = combo[key];
      state.locked[key] = false;
    });
    renderCards(CATEGORY_ORDER);
    resetTimerForCurrentTime();
    showToast(tr.toastDailyReady);
  }

  /* ---------- Favorites UI ---------- */

  function renderFavorites() {
    const tr = currentText();
    const count = state.favorites.length;
    els.favoritesCount.textContent = String(count);
    els.favoritesSection.hidden = count === 0;
    els.favoritesList.innerHTML = state.favorites.map((favorite, index) => {
      const cards = localizedCardsFromIds(favorite.ids);
      if (!cards) return "";
      return `
        <li class="fav-item" data-index="${index}">
          <p class="fav-item__text">${escapeHtml(plainSentence(cards))}</p>
          <div class="fav-item__actions">
            <button class="fav-btn fav-btn--load" type="button" data-fav-action="load">${escapeHtml(tr.favoriteLoad)}</button>
            <button class="fav-btn" type="button" data-fav-action="copy">${escapeHtml(tr.favoriteCopy)}</button>
            <button class="fav-btn fav-btn--delete" type="button" data-fav-action="delete">${escapeHtml(tr.favoriteDelete)}</button>
          </div>
        </li>`;
    }).join("");
  }

  function toggleFavorite() {
    const tr = currentText();
    const key = comboKey(state.cards);
    const existingIndex = state.favorites.findIndex((favorite) => favorite.key === key);

    if (existingIndex >= 0) {
      state.favorites.splice(existingIndex, 1);
      const saved = persistFavorites();
      renderFavorites();
      updateFavoriteButton();
      showToast(saved ? tr.toastFavoriteRemoved : tr.toastFavoriteRemovedNoPersist);
      return;
    }

    const ids = {};
    CATEGORY_ORDER.forEach((category) => {
      ids[category] = state.cards[category].id;
    });
    state.favorites.unshift({ key, ids, savedAt: Date.now() });
    const saved = persistFavorites();
    renderFavorites();
    updateFavoriteButton();
    showToast(saved ? tr.toastFavoriteAdded : tr.toastFavoriteAddedNoPersist);
  }

  function loadFavorite(favorite) {
    const tr = currentText();
    const localized = localizedCardsFromIds(favorite.ids);
    if (!localized) {
      showToast(tr.toastFavoriteUnavailable);
      return;
    }
    CATEGORY_ORDER.forEach((key) => {
      state.cards[key] = localized[key];
      state.locked[key] = false;
    });
    renderCards(CATEGORY_ORDER);
    resetTimerForCurrentTime();
    if (els.taskPanel && typeof els.taskPanel.scrollIntoView === "function") {
      els.taskPanel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
    showToast(tr.toastFavoriteLoaded);
  }

  /* ---------- Copy ---------- */

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      // Fall through to the textarea method below.
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "0";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      const copied = document.execCommand("copy");
      textarea.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  async function copyCurrentTask() {
    const tr = currentText();
    const text = `${plainSentence(state.cards)}\n${tr.attribution}`;
    const copied = await copyText(text);
    showToast(copied ? tr.toastTaskCopied : tr.toastCopyFailed);
  }

  function updatePermalink() {
    if (!state.cards.form) return false;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("idea", CATEGORY_ORDER.map((key) => state.cards[key].id).join("."));
      window.history.replaceState(null, "", url.toString());
      return true;
    } catch (error) {
      return false;
    }
  }

  function cardsFromPermalink() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("idea");
      if (!raw) return null;
      const ids = raw.split(".");
      if (ids.length !== CATEGORY_ORDER.length) return null;
      const cards = {};
      for (let index = 0; index < CATEGORY_ORDER.length; index += 1) {
        const key = CATEGORY_ORDER[index];
        const source = findSourceCard(key, ids[index]);
        if (!source) return null;
        cards[key] = localizeCard(key, source);
      }
      return cards;
    } catch (error) {
      return null;
    }
  }

  async function copyShareLink() {
    const tr = currentText();
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      showToast(tr.toastLinkOffline);
      return;
    }
    const updated = updatePermalink();
    const copied = updated && await copyText(window.location.href);
    showToast(copied ? tr.toastLinkCopied : tr.toastLinkCopyFailed);
  }

  /* ---------- Timer ---------- */

  function formatTime(totalSeconds) {
    const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${pad2(minutes)}:${pad2(seconds)}`;
  }

  function stopTimerInterval() {
    if (state.timer.intervalId !== null) {
      window.clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
  }

  function syncTimerTexts() {
    const tr = currentText();
    const timer = state.timer;
    const timeCard = state.cards.time;
    if (!timeCard) return;

    if (timer.unlimited) {
      els.timerPanel.classList.add("is-unlimited");
      els.timerSub.textContent = tr.timerUnlimitedSub;
      els.timerClock.textContent = "∞";
      els.timerStatus.textContent = tr.timerUnlimitedStatus;
      els.timerToggle.disabled = true;
      els.timerReset.disabled = true;
      els.timerToggle.textContent = tr.timerStart;
      return;
    }

    els.timerPanel.classList.remove("is-unlimited");
    els.timerSub.textContent = `${timeCard.text}${timeCard.note ? ` · ${timeCard.note}` : ""}`;
    els.timerToggle.disabled = false;
    els.timerReset.disabled = false;

    const isDone = els.timerPanel.classList.contains("is-done") || (timer.remainingSeconds <= 0 && timer.totalSeconds > 0);
    if (timer.running) {
      els.timerToggle.textContent = tr.timerPause;
      els.timerStatus.textContent = tr.timerRunning;
    } else if (isDone) {
      els.timerClock.textContent = formatTime(0);
      els.timerToggle.textContent = tr.timerAgain;
      els.timerStatus.textContent = tr.timerFinished;
    } else if (timer.remainingSeconds < timer.totalSeconds) {
      els.timerToggle.textContent = tr.timerResume;
      els.timerStatus.textContent = tr.timerPaused;
    } else {
      els.timerToggle.textContent = tr.timerStart;
      els.timerStatus.textContent = tr.timerInitial;
    }
  }

  function resetTimerForCurrentTime() {
    stopTimerInterval();
    const timeCard = state.cards.time;
    if (!timeCard) return;

    els.timerPanel.classList.remove("is-done");

    if (timeCard.minutes == null) {
      state.timer = {
        totalSeconds: 0,
        remainingSeconds: 0,
        endAt: 0,
        intervalId: null,
        running: false,
        unlimited: true,
      };
      els.timerClock.textContent = "∞";
    } else {
      const totalSeconds = Math.round(timeCard.minutes * 60);
      state.timer = {
        totalSeconds,
        remainingSeconds: totalSeconds,
        endAt: 0,
        intervalId: null,
        running: false,
        unlimited: false,
      };
      els.timerClock.textContent = formatTime(totalSeconds);
    }
    syncTimerTexts();
  }

  function tickTimer() {
    const timer = state.timer;
    if (!timer.running || timer.unlimited) return;

    const remainingMs = timer.endAt - Date.now();
    if (remainingMs <= 0) {
      timer.remainingSeconds = 0;
      timer.running = false;
      stopTimerInterval();
      els.timerPanel.classList.add("is-done");
      els.timerClock.textContent = formatTime(0);
      syncTimerTexts();
      return;
    }

    const remainingSeconds = Math.ceil(remainingMs / 1000);
    if (remainingSeconds !== timer.remainingSeconds) {
      timer.remainingSeconds = remainingSeconds;
      els.timerClock.textContent = formatTime(remainingSeconds);
    }
  }

  function toggleTimer() {
    const timer = state.timer;
    if (timer.unlimited) return;

    if (timer.running) {
      timer.remainingSeconds = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
      timer.running = false;
      stopTimerInterval();
      els.timerClock.textContent = formatTime(timer.remainingSeconds);
      syncTimerTexts();
      return;
    }

    if (timer.remainingSeconds <= 0) {
      timer.remainingSeconds = timer.totalSeconds;
    }
    timer.running = true;
    timer.endAt = Date.now() + timer.remainingSeconds * 1000;
    els.timerPanel.classList.remove("is-done");
    els.timerClock.textContent = formatTime(timer.remainingSeconds);
    timer.intervalId = window.setInterval(tickTimer, 200);
    syncTimerTexts();
  }

  /* ---------- Share image ---------- */

  const IMAGE_THEME = {
    form: { color: "#c26a4a" },
    spark: { color: "#b58a35" },
    constraint: { color: "#5f7fa8" },
    time: { color: "#6e8c71" },
  };

  function imageRowText(key, card) {
    const tr = currentText();
    if (key === "spark") return sparkQuoted(card.text);
    if (key === "time") {
      const note = card.note || (card.minutes == null ? tr.imageUnlimitedNote || "" : "");
      return note && note !== card.text ? `${card.text} · ${note}` : card.text;
    }
    return card.text;
  }

  function roundedRectPath(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    const lines = [];
    const paragraphs = String(text).split("\n");
    const wordCharacter = /[A-Za-z0-9\u00C0-\u024F\u0400-\u04FF]/;

    paragraphs.forEach((paragraph) => {
      let current = "";
      for (const character of paragraph) {
        const candidate = current + character;
        if (!current || ctx.measureText(candidate).width <= maxWidth) {
          current = candidate;
          continue;
        }

        if (character === " ") {
          lines.push(current.trimEnd());
          current = "";
          continue;
        }

        const lastSpace = current.lastIndexOf(" ");
        if (lastSpace > 0 && wordCharacter.test(character)) {
          lines.push(current.slice(0, lastSpace).trimEnd());
          current = current.slice(lastSpace + 1) + character;
        } else {
          lines.push(current.trimEnd());
          current = character;
        }
      }
      lines.push(current.trimEnd());
    });

    return lines.length > 0 ? lines : [""];
  }

  function buildShareCanvas() {
    const width = 1080;
    const height = 1440;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not supported");

    const tr = currentText();
    const ink = "#1f1e1a";
    const inkSoft = "#5f594f";
    const inkFaint = "#7a7367";
    const line = "#e6e0d5";
    const paper = "#faf8f3";
    const surface = "#ffffff";
    const sans = '"Noto Sans SC", "Noto Sans", "PingFang SC", "Microsoft YaHei", "Segoe UI", Arial, sans-serif';
    const margin = 72;
    const contentWidth = width - margin * 2;
    const dateText = formatImageDate();
    const uppercaseLocale = LOCALE_BY_LANG[lang] || "en-US";

    // Background
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);

    // Kicker (top left)
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = inkSoft;
    const kicker = tr.imageKicker || "";
    const dotGap = 24;
    const dotRadius = 7;
    const lastDotCenter = width - margin - dotRadius;
    const firstDotCenter = lastDotCenter - (CATEGORY_ORDER.length - 1) * dotGap;
    const kickerMaxWidth = firstDotCenter - dotRadius - 32 - margin;
    let kickerSize = 24;
    ctx.font = `600 ${kickerSize}px ${sans}`;
    while (kickerSize > 14 && ctx.measureText(kicker).width > kickerMaxWidth) {
      kickerSize -= 1;
      ctx.font = `600 ${kickerSize}px ${sans}`;
    }
    ctx.fillText(kicker, margin, 108);

    // Four small category dots (top right)
    CATEGORY_ORDER.forEach((key, index) => {
      const x = firstDotCenter + index * dotGap;
      const y = 101;
      ctx.beginPath();
      ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
      ctx.fillStyle = IMAGE_THEME[key].color;
      ctx.fill();
    });

    // Title (plain typographic wordmark)
    const titlePrefix = tr.brandPrefix || "";
    const titleHighlight = tr.brandHighlight || "";
    const title = `${titlePrefix}${titleHighlight}`;
    const titleBaseline = 246;
    let titleSize = 84;
    ctx.font = `700 ${titleSize}px ${sans}`;
    while (titleSize > 54 && ctx.measureText(title).width > contentWidth) {
      titleSize -= 2;
      ctx.font = `700 ${titleSize}px ${sans}`;
    }
    ctx.fillStyle = ink;
    ctx.fillText(title, margin, titleBaseline);

    // Divider
    ctx.strokeStyle = line;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(margin, 292);
    ctx.lineTo(width - margin, 292);
    ctx.stroke();

    // Sub-header
    ctx.fillStyle = ink;
    ctx.font = `600 27px ${sans}`;
    ctx.fillText(tr.imageTaskTitle || "", margin, 350);
    ctx.fillStyle = inkFaint;
    ctx.font = `500 21px ${sans}`;
    ctx.textAlign = "right";
    ctx.fillText(dateText, width - margin, 350);
    ctx.textAlign = "left";

    // Rows
    const rowsTop = 384;
    const rowsMaxBottom = 1300;
    const availableHeight = rowsMaxBottom - rowsTop;
    const padX = 32;
    const padTop = 26;
    const labelBlock = 28;
    const labelGap = 12;
    const padBottom = 26;
    const rowGap = 20;

    const measureLayout = (fontSize) => {
      const lineHeight = Math.round(fontSize * 1.4);
      ctx.font = `600 ${fontSize}px ${sans}`;
      const rows = CATEGORY_ORDER.map((key) => ({
        key,
        lines: wrapLines(ctx, imageRowText(key, state.cards[key]), contentWidth - padX * 2),
      }));
      const heights = rows.map(
        (row) => padTop + labelBlock + labelGap + row.lines.length * lineHeight + padBottom
      );
      const total = heights.reduce((sum, value) => sum + value, 0) + rowGap * (rows.length - 1);
      return { fontSize, lineHeight, rows, heights, total };
    };

    let layout = null;
    for (let fontSize = 38; fontSize >= 20; fontSize -= 2) {
      const candidate = measureLayout(fontSize);
      if (candidate.total <= availableHeight) {
        layout = candidate;
        break;
      }
    }
    if (!layout) layout = measureLayout(20);

    let y = rowsTop;
    layout.rows.forEach((row, index) => {
      const theme = IMAGE_THEME[row.key];
      const rowHeight = layout.heights[index];

      roundedRectPath(ctx, margin, y, contentWidth, rowHeight, 18);
      ctx.fillStyle = surface;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = line;
      ctx.stroke();

      const labelCenterY = y + padTop + labelBlock / 2;
      const dotCenterX = margin + padX + 6;
      ctx.beginPath();
      ctx.arc(dotCenterX, labelCenterY, 6, 0, Math.PI * 2);
      ctx.fillStyle = theme.color;
      ctx.fill();

      ctx.font = `600 21px ${sans}`;
      ctx.fillStyle = inkSoft;
      ctx.textBaseline = "middle";
      ctx.fillText(categoryLabel(row.key).toLocaleUpperCase(uppercaseLocale), margin + padX + 22, labelCenterY + 1);

      ctx.font = `600 ${layout.fontSize}px ${sans}`;
      ctx.textBaseline = "top";
      ctx.fillStyle = ink;
      const textTop = y + padTop + labelBlock + labelGap;
      row.lines.forEach((textLine, lineIndex) => {
        ctx.fillText(textLine, margin + padX, textTop + lineIndex * layout.lineHeight);
      });

      y += rowHeight + rowGap;
    });

    // Footer
    ctx.strokeStyle = line;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(margin, 1326);
    ctx.lineTo(width - margin, 1326);
    ctx.stroke();
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = inkFaint;
    const footerText = tr.imageFooter || "";
    let footerSize = 21;
    const measureFooter = (size) => {
      ctx.font = `500 ${size}px ${sans}`;
      return ctx.measureText(footerText).width + 32 + ctx.measureText(dateText).width;
    };
    while (footerSize > 15 && measureFooter(footerSize) > contentWidth) footerSize -= 1;
    ctx.font = `500 ${footerSize}px ${sans}`;
    ctx.textAlign = "left";
    ctx.fillText(footerText, margin, 1372);
    ctx.textAlign = "right";
    ctx.fillText(dateText, width - margin, 1372);
    ctx.textAlign = "left";

    return canvas;
  }

  function exportShareImage() {
    if (!state.cards.form) return;
    const tr = currentText();
    try {
      const canvas = buildShareCanvas();
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `${tr.imageFileNamePrefix || "draw-an-idea"}-${todayKey()}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(tr.toastImageDone);
    } catch (error) {
      showToast(tr.toastImageFailed);
    }
  }

  /* ---------- Static text & language switching ---------- */

  function applyStaticText() {
    const tr = currentText();
    if (!tr || !tr.htmlLang) return;

    document.documentElement.lang = tr.htmlLang;
    document.title = tr.title;
    if (els.metaDescription) els.metaDescription.setAttribute("content", tr.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof tr[key] === "string") el.textContent = tr[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (typeof tr[key] === "string") el.setAttribute("aria-label", tr[key]);
    });

    if (els.brandTitle) {
      els.brandTitle.innerHTML = `${escapeHtml(tr.brandPrefix || "")}<span class="highlight">${escapeHtml(tr.brandHighlight || "")}</span><span class="hero__spark" aria-hidden="true">✦</span>`;
    }
    if (els.langSwitch) els.langSwitch.setAttribute("aria-label", tr.languageGroup);
    document.querySelectorAll(".lang-btn").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    if (els.todayDate) els.todayDate.textContent = formatDisplayDate();
  }

  function setLanguage(nextLanguage) {
    if (!SUPPORTED_LANGS.includes(nextLanguage) || nextLanguage === lang) return;
    lang = nextLanguage;
    try {
      window.localStorage.setItem(LANGUAGE_KEY, lang);
    } catch (error) {
      // The page still works for this session even if storage is unavailable.
    }
    if (!state.cards.form) {
      applyStaticText();
      els.taskText.textContent = currentText().deckError || "Cards failed to load.";
      return;
    }
    refreshLocalizedCards();
    applyStaticText();
    renderCards(CATEGORY_ORDER, { animate: false });
    renderFavorites();
    syncTimerTexts();
  }

  /* ---------- Events ---------- */

  els.cards.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const cardEl = button.closest(".card");
    if (!cardEl) return;
    const key = cardEl.dataset.key;

    if (button.dataset.action === "lock") {
      state.locked[key] = !state.locked[key];
      updateLockedCard(key);
      updateUnlockButton();
    } else if (button.dataset.action === "reroll") {
      rerollCard(key);
    }
  });

  els.drawBtn.addEventListener("click", drawUnlocked);
  els.dailyBtn.addEventListener("click", drawDaily);

  els.unlockBtn.addEventListener("click", () => {
    CATEGORY_ORDER.forEach((key) => {
      if (state.locked[key]) {
        state.locked[key] = false;
        updateLockedCard(key);
      }
    });
    updateUnlockButton();
    showToast(currentText().toastAllUnlocked);
  });

  els.favoriteBtn.addEventListener("click", toggleFavorite);
  els.copyBtn.addEventListener("click", copyCurrentTask);
  els.linkBtn.addEventListener("click", copyShareLink);
  els.shareBtn.addEventListener("click", exportShareImage);

  els.favoritesList.addEventListener("click", async (event) => {
    const tr = currentText();
    const button = event.target.closest("button[data-fav-action]");
    if (!button) return;
    const itemEl = button.closest(".fav-item");
    if (!itemEl) return;
    const index = Number(itemEl.dataset.index);
    const favorite = state.favorites[index];
    if (!favorite) return;

    const action = button.dataset.favAction;
    if (action === "delete") {
      state.favorites.splice(index, 1);
      persistFavorites();
      renderFavorites();
      updateFavoriteButton();
      showToast(tr.toastFavoriteDeleted);
    } else if (action === "load") {
      loadFavorite(favorite);
    } else if (action === "copy") {
      const cards = localizedCardsFromIds(favorite.ids);
      if (!cards) {
        showToast(tr.toastFavoriteUnavailable);
        return;
      }
      const copied = await copyText(`${plainSentence(cards)}\n${tr.attribution}`);
      showToast(copied ? tr.toastFavoriteCopied : tr.toastFavoriteCopyFailed);
    }
  });

  if (els.langSwitch) {
    els.langSwitch.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-lang]");
      if (!button) return;
      setLanguage(button.dataset.lang);
    });
  }

  els.timerToggle.addEventListener("click", toggleTimer);
  els.timerReset.addEventListener("click", resetTimerForCurrentTime);

  document.addEventListener("visibilitychange", () => {
    if (state.timer.running) tickTimer();
  });

  /* ---------- Init ---------- */

  function init() {
    applyStaticText();

    if (!deckIsUsable()) {
      els.taskText.textContent = currentText().deckError || "Cards failed to load.";
      return;
    }

    const permalinkCards = cardsFromPermalink();
    CATEGORY_ORDER.forEach((key) => {
      state.cards[key] = permalinkCards ? permalinkCards[key] : pickRandomCard(key, null);
    });

    renderCards(CATEGORY_ORDER);
    resetTimerForCurrentTime();
    renderFavorites();
  }

  init();
})();
