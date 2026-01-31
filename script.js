// Fun-first "Language Logic" game layer (no HTML/CSS changes)
// You decode commands in a target language under time pressure.
// The *learning* happens naturally because patterns repeat — but the *game* is: survive, streak, score, powerups.

const LANGS = [
  { key: "en", name: "English" },
  { key: "ru", name: "Русский" },
  { key: "uk", name: "Українська" },
  { key: "ja", name: "日本語" },
  { key: "zh", name: "中文" },
  { key: "de", name: "Deutsch" }
];

// UI copy (minimal; you can expand later)
const UI = {
  en: {
    title: "Language Logic",
    subtitle: "Decode patterns. Survive the signal.",
    examples: "Examples",
    examplesHint: "Study outcomes. Then pick the right transmission.",
    test: "Mission",
    testHint: "Choose the sentence that makes the mission happen.",
    goalBadge: "Your mission",
    choiceBadge: "Pick a transmission",
    help: "Help",
    restart: "Restart",
    howTo: "How to play (fun + learning)",
    tip: "Tip: Streaks give more points. Use HINT or REROLL when you're stuck.",
    uiLabel: "UI",
    targetLabel: "Target",
    pick: "Choose a transmission.",
    correct: "✅ Nice. Signal matched.",
    wrong: "❌ Wrong signal. Compare patterns in the examples.",
    timeout: "⏳ Too slow! The signal drifted.",
    gameOver: "💀 Mission failed. Restart to try again.",
    boss: "⚠️ BOSS ROUND: Get 3 correct before you run out of lives."
  },
  ru: {
    title: "Языковая Логика",
    subtitle: "Декодируй шаблоны. Выживи в сигнале.",
    examples: "Примеры",
    examplesHint: "Смотри результат. Потом выбирай передачу.",
    test: "Задание",
    testHint: "Выбери фразу, чтобы выполнить задание.",
    goalBadge: "Твоя цель",
    choiceBadge: "Выбери передачу",
    help: "Помощь",
    restart: "Сначала",
    howTo: "Как играть (весело + полезно)",
    tip: "Подсказка: серия даёт больше очков. Используй ПОДСКАЗКУ или ПЕРЕБРОС.",
    uiLabel: "UI",
    targetLabel: "Язык",
    pick: "Выбери передачу.",
    correct: "✅ Отлично. Сигнал совпал.",
    wrong: "❌ Неверно. Сравни шаблоны в примерах.",
    timeout: "⏳ Слишком медленно! Сигнал уплыл.",
    gameOver: "💀 Провал. Перезапусти и попробуй снова.",
    boss: "⚠️ БОСС: 3 правильных до потери всех жизней."
  },
  uk: {
    title: "Мовна Логіка",
    subtitle: "Декодуй шаблони. Виживи в сигналі.",
    examples: "Приклади",
    examplesHint: "Дивись на результат. Потім обирай передачу.",
    test: "Місія",
    testHint: "Обери фразу, щоб виконати місію.",
    goalBadge: "Твоя ціль",
    choiceBadge: "Обери передачу",
    help: "Довідка",
    restart: "Спочатку",
    howTo: "Як грати (весело + корисно)",
    tip: "Порада: серія дає більше балів. Використовуй ПІДКАЗКУ або ПЕРЕКИД.",
    uiLabel: "UI",
    targetLabel: "Мова",
    pick: "Обери передачу.",
    correct: "✅ Клас. Сигнал збігся.",
    wrong: "❌ Ні. Порівняй шаблони в прикладах.",
    timeout: "⏳ Запізно! Сигнал зник.",
    gameOver: "💀 Місія провалена. Перезапусти.",
    boss: "⚠️ БОСС: 3 правильні до втрати всіх життів."
  },
  ja: {
    title: "ことばロジック",
    subtitle: "パターンを解読。信号を生き残れ。",
    examples: "例",
    examplesHint: "結果を見て、正しい送信を選ぶ。",
    test: "ミッション",
    testHint: "ミッションに合う文を選ぶ。",
    goalBadge: "ミッション",
    choiceBadge: "送信を選ぶ",
    help: "ヘルプ",
    restart: "リスタート",
    howTo: "遊び方（楽しい＋学べる）",
    tip: "ヒント：連続正解で高得点。ヒント/リロールを使おう。",
    uiLabel: "UI",
    targetLabel: "言語",
    pick: "送信を選んでね。",
    correct: "✅ いいね。信号一致。",
    wrong: "❌ ちがう。例のパターンと比べよう。",
    timeout: "⏳ 遅い！信号がずれた。",
    gameOver: "💀 失敗。リスタートして再挑戦。",
    boss: "⚠️ ボス：3回正解するまで生き残れ。"
  },
  zh: {
    title: "语言逻辑",
    subtitle: "解码模式。活过信号风暴。",
    examples: "示例",
    examplesHint: "看结果，再选正确的传输。",
    test: "任务",
    testHint: "选择能完成任务的句子。",
    goalBadge: "你的任务",
    choiceBadge: "选择传输",
    help: "帮助",
    restart: "重开",
    howTo: "怎么玩（好玩+能学）",
    tip: "提示：连对分更高。卡住就用提示/重抽。",
    uiLabel: "界面",
    targetLabel: "语言",
    pick: "选一句试试。",
    correct: "✅ 很好。信号匹配。",
    wrong: "❌ 不对。对比示例的模式。",
    timeout: "⏳ 超时！信号漂移了。",
    gameOver: "💀 失败。重开再来。",
    boss: "⚠️ BOSS：在耗尽生命前连过3题。"
  },
  de: {
    title: "Sprachlogik",
    subtitle: "Muster entschlüsseln. Überlebe das Signal.",
    examples: "Beispiele",
    examplesHint: "Sieh dir die Ergebnisse an. Dann wähle die richtige Übertragung.",
    test: "Mission",
    testHint: "Wähle den Satz, der die Mission ausführt.",
    goalBadge: "Deine Mission",
    choiceBadge: "Wähle eine Übertragung",
    help: "Hilfe",
    restart: "Neu",
    howTo: "So spielst du (Spaß + Lernen)",
    tip: "Tipp: Streaks bringen mehr Punkte. Nutze HINWEIS oder NEU WÜRFELN.",
    uiLabel: "UI",
    targetLabel: "Sprache",
    pick: "Wähle eine Übertragung.",
    correct: "✅ Stark. Signal passt.",
    wrong: "❌ Nope. Vergleiche Muster in den Beispielen.",
    timeout: "⏳ Zu langsam! Das Signal driftete.",
    gameOver: "💀 Mission gescheitert. Neustart.",
    boss: "⚠️ BOSS: 3 richtige bevor die Leben weg sind."
  }
};

// UI-language meaning phrases (simple + consistent)
const GLOSS = {
  en: {
    "A gives X to B": "A gives X to B",
    "A gives Y to B": "A gives Y to B",
    "B gives X to A": "B gives X to A",
    "A sees B": "A sees B",
    "B sees A": "B sees A",
    "A takes X from B": "A takes X from B",
    "A does NOT see B": "A does NOT see B",
    "A asks if B sees A": "A asks if B sees A"
  },
  ru: {
    "A gives X to B": "A даёт X B",
    "A gives Y to B": "A даёт Y B",
    "B gives X to A": "B даёт X A",
    "A sees B": "A видит B",
    "B sees A": "B видит A",
    "A takes X from B": "A берёт X у B",
    "A does NOT see B": "A НЕ видит B",
    "A asks if B sees A": "A спрашивает: B видит A?"
  },
  uk: {
    "A gives X to B": "A дає X B",
    "A gives Y to B": "A дає Y B",
    "B gives X to A": "B дає X A",
    "A sees B": "A бачить B",
    "B sees A": "B бачить A",
    "A takes X from B": "A бере X у B",
    "A does NOT see B": "A НЕ бачить B",
    "A asks if B sees A": "A питає: B бачить A?"
  },
  ja: {
    "A gives X to B": "AがBにXをあげる",
    "A gives Y to B": "AがBにYをあげる",
    "B gives X to A": "BがAにXをあげる",
    "A sees B": "AがBを見る",
    "B sees A": "BがAを見る",
    "A takes X from B": "AがBからXを取る",
    "A does NOT see B": "AはBを見ない",
    "A asks if B sees A": "Aは「BがAを見る？」と聞く"
  },
  zh: {
    "A gives X to B": "A把X给B",
    "A gives Y to B": "A把Y给B",
    "B gives X to A": "B把X给A",
    "A sees B": "A看见B",
    "B sees A": "B看见A",
    "A takes X from B": "A从B拿走X",
    "A does NOT see B": "A没看见B",
    "A asks if B sees A": "A问：B看见A吗？"
  },
  de: {
    "A gives X to B": "A gibt B X",
    "A gives Y to B": "A gibt B Y",
    "B gives X to A": "B gibt A X",
    "A sees B": "A sieht B",
    "B sees A": "B sieht A",
    "A takes X from B": "A nimmt X von B",
    "A does NOT see B": "A sieht B NICHT",
    "A asks if B sees A": "A fragt: Sieht B A?"
  }
};

// Target-language templates (real scripts, but still pattern-solvable with A/B/X/Y anchors)
const TARGET = {
  ja: {
    give_AX_to_B: "AがBにXをあげる",
    give_AY_to_B: "AがBにYをあげる",
    give_BX_to_A: "BがAにXをあげる",
    see_A_B: "AがBを見る",
    see_B_A: "BがAを見る",
    take_X_from_B: "AがBからXを取る",
    not_see_A_B: "AはBを見ない",
    ask_if_B_sees_A: "Aは「BがAを見る？」と聞く"
  },
  zh: {
    give_AX_to_B: "A把X给B",
    give_AY_to_B: "A把Y给B",
    give_BX_to_A: "B把X给A",
    see_A_B: "A看见B",
    see_B_A: "B看见A",
    take_X_from_B: "A从B拿走X",
    not_see_A_B: "A没看见B",
    ask_if_B_sees_A: "A问：B看见A吗？"
  },
  ru: {
    give_AX_to_B: "A даёт X B",
    give_AY_to_B: "A даёт Y B",
    give_BX_to_A: "B даёт X A",
    see_A_B: "A видит B",
    see_B_A: "B видит A",
    take_X_from_B: "A берёт X у B",
    not_see_A_B: "A не видит B",
    ask_if_B_sees_A: "A спрашивает: B видит A?"
  },
  uk: {
    give_AX_to_B: "A дає X B",
    give_AY_to_B: "A дає Y B",
    give_BX_to_A: "B дає X A",
    see_A_B: "A бачить B",
    see_B_A: "B бачить A",
    take_X_from_B: "A бере X у B",
    not_see_A_B: "A не бачить B",
    ask_if_B_sees_A: "A питає: B бачить A?"
  },
  de: {
    give_AX_to_B: "A gibt B X",
    give_AY_to_B: "A gibt B Y",
    give_BX_to_A: "B gibt A X",
    see_A_B: "A sieht B",
    see_B_A: "B sieht A",
    take_X_from_B: "A nimmt X von B",
    not_see_A_B: "A sieht B nicht",
    ask_if_B_sees_A: "A fragt: Sieht B A?"
  }
};

// Meaning catalog (ties UI gloss to target IDs)
const MEANINGS = [
  { id: "give_AX_to_B", uiKey: "A gives X to B" },
  { id: "give_AY_to_B", uiKey: "A gives Y to B" },
  { id: "give_BX_to_A", uiKey: "B gives X to A" },
  { id: "see_A_B", uiKey: "A sees B" },
  { id: "see_B_A", uiKey: "B sees A" },
  { id: "take_X_from_B", uiKey: "A takes X from B" },
  { id: "not_see_A_B", uiKey: "A does NOT see B" },
  { id: "ask_if_B_sees_A", uiKey: "A asks if B sees A" }
];

function fmt(uiLang, uiKey) {
  const dict = GLOSS[uiLang] || GLOSS.en;
  return dict[uiKey] || uiKey;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

// ----- GAME STATE -----
const GAME = {
  uiLang: "en",
  targetLang: "ja",

  level: 1,
  score: 0,
  streak: 0,
  bestStreak: 0,

  lives: 3,
  energy: 2, // powerup resource

  locked: false,
  current: null,

  // timer
  timerSec: 18,
  timerId: null,
  timeLeft: 18,

  // boss round tracking
  bossActive: false,
  bossNeed: 0,

  // dynamic UI nodes we inject
  injected: {
    bar: null,
    hintBtn: null,
    rerollBtn: null
  }
};

function uiText() {
  return UI[GAME.uiLang] || UI.en;
}

// ----- INJECT FUN UI (no HTML edits; we create nodes) -----
function ensureInjectedUI() {
  if (GAME.injected.bar) return;

  const panel = document.querySelectorAll(".panel.glass")[1]; // the right panel
  if (!panel) return;

  const head = panel.querySelector(".panelHead");
  if (!head) return;

  // Status bar under the panel header
  const bar = document.createElement("div");
  bar.className = "glass";
  bar.style.margin = "10px 0 12px";
  bar.style.padding = "10px 12px";
  bar.style.borderRadius = "20px";
  bar.style.display = "flex";
  bar.style.alignItems = "center";
  bar.style.justifyContent = "space-between";
  bar.style.gap = "12px";

  const left = document.createElement("div");
  left.style.display = "flex";
  left.style.gap = "10px";
  left.style.flexWrap = "wrap";
  left.style.alignItems = "center";

  const right = document.createElement("div");
  right.style.display = "flex";
  right.style.gap = "10px";
  right.style.flexWrap = "wrap";
  right.style.alignItems = "center";
  right.style.justifyContent = "flex-end";

  const lives = document.createElement("div");
  lives.id = "statusLives";
  lives.style.fontFamily = "var(--mono)";
  lives.style.fontSize = "12px";

  const streak = document.createElement("div");
  streak.id = "statusStreak";
  streak.style.fontFamily = "var(--mono)";
  streak.style.fontSize = "12px";

  const timer = document.createElement("div");
  timer.id = "statusTimer";
  timer.style.fontFamily = "var(--mono)";
  timer.style.fontSize = "12px";

  const energy = document.createElement("div");
  energy.id = "statusEnergy";
  energy.style.fontFamily = "var(--mono)";
  energy.style.fontSize = "12px";

  left.append(lives, streak, energy);
  right.append(timer);

  bar.append(left, right);

  // Put bar after header
  head.insertAdjacentElement("afterend", bar);

  // Add power buttons next to Next by injecting into feedbackRow
  const feedbackRow = panel.querySelector(".feedbackRow");
  if (feedbackRow) {
    const hintBtn = document.createElement("button");
    hintBtn.type = "button";
    hintBtn.className = "btn ghost";
    hintBtn.id = "hintBtn";
    hintBtn.textContent = "Hint (-1⚡)";
    hintBtn.addEventListener("click", onHint);

    const rerollBtn = document.createElement("button");
    rerollBtn.type = "button";
    rerollBtn.className = "btn ghost";
    rerollBtn.id = "rerollBtn";
    rerollBtn.textContent = "Reroll (-1⚡)";
    rerollBtn.addEventListener("click", onReroll);

    // Insert before Next button
    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn) {
      feedbackRow.insertBefore(rerollBtn, nextBtn);
      feedbackRow.insertBefore(hintBtn, rerollBtn);
    } else {
      feedbackRow.append(hintBtn, rerollBtn);
    }

    GAME.injected.hintBtn = hintBtn;
    GAME.injected.rerollBtn = rerollBtn;
  }

  GAME.injected.bar = bar;
}

function updateInjectedUI() {
  ensureInjectedUI();

  const livesEl = document.getElementById("statusLives");
  const streakEl = document.getElementById("statusStreak");
  const timerEl = document.getElementById("statusTimer");
  const energyEl = document.getElementById("statusEnergy");

  const hearts = "❤".repeat(GAME.lives) + "·".repeat(Math.max(0, 3 - GAME.lives));
  if (livesEl) livesEl.textContent = `Lives: ${hearts}`;
  if (streakEl) streakEl.textContent = `Streak: ${GAME.streak} (Best ${GAME.bestStreak})`;
  if (energyEl) energyEl.textContent = `Energy: ${"⚡".repeat(GAME.energy)}${"·".repeat(Math.max(0, 5 - GAME.energy))}`;

  if (timerEl) {
    const warn = GAME.timeLeft <= 5 ? " ⏳" : "";
    timerEl.textContent = `Time: ${GAME.timeLeft}s${warn}`;
    timerEl.style.opacity = GAME.timeLeft <= 5 ? "1" : "0.9";
  }

  // button enable/disable
  if (GAME.injected.hintBtn) {
    GAME.injected.hintBtn.disabled = GAME.locked || GAME.energy <= 0;
    GAME.injected.hintBtn.textContent = (GAME.uiLang === "en" ? "Hint" : "Hint") + " (-1⚡)";
  }
  if (GAME.injected.rerollBtn) {
    GAME.injected.rerollBtn.disabled = GAME.locked || GAME.energy <= 0;
    GAME.injected.rerollBtn.textContent = (GAME.uiLang === "en" ? "Reroll" : "Reroll") + " (-1⚡)";
  }
}

// ----- EXISTING UI ELEMENTS (from your HTML) -----
function applyUIStaticText() {
  const t = uiText();

  const set = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };

  set("uiTitle", t.title);
  set("uiSubtitle", t.subtitle);
  set("uiExamplesHead", t.examples);
  set("uiExamplesHint", t.examplesHint);
  set("uiTestHead", t.test);
  set("uiTestHint", t.testHint);
  set("uiGoalBadge", t.goalBadge);
  set("uiChoiceBadge", t.choiceBadge);
  set("toggleHelpBtn", t.help);
  set("restartBtn", t.restart);
  set("uiHowToSummary", t.howTo);
  set("uiFooterTip", t.tip);
  set("uiLabelUILang", t.uiLabel);
  set("uiLabelTargetLang", t.targetLabel);
}

function setFeedback(text, kind = "neutral") {
  const el = document.getElementById("feedback");
  if (!el) return;
  el.textContent = text;
  el.style.borderColor =
    kind === "good" ? "rgba(61,255,176,.55)"
    : kind === "bad" ? "rgba(255,77,125,.55)"
    : kind === "warn" ? "rgba(255,211,106,.55)"
    : "rgba(255,255,255,.14)";
}

// ----- ROUND GENERATION (make it "game-y") -----
function poolForLevel(level) {
  // Gradual unlocks (keeps it fair)
  if (level <= 2) return ["see_A_B", "see_B_A", "give_AX_to_B"];
  if (level <= 4) return ["see_A_B", "see_B_A", "give_AX_to_B", "give_BX_to_A"];
  if (level <= 6) return ["see_A_B", "see_B_A", "give_AX_to_B", "give_BX_to_A", "give_AY_to_B"];
  if (level <= 8) return ["see_A_B", "see_B_A", "give_AX_to_B", "give_BX_to_A", "give_AY_to_B", "take_X_from_B"];
  return ["see_A_B", "see_B_A", "give_AX_to_B", "give_BX_to_A", "give_AY_to_B", "take_X_from_B", "not_see_A_B", "ask_if_B_sees_A"];
}

function buildRound() {
  const pool = poolForLevel(GAME.level);

  const getMeaning = (id) => MEANINGS.find(m => m.id === id);

  // Examples: make sure they help solve *this* round (always include at least one sentence with same verb-pattern)
  const targetId = pick(pool);
  const targetMeaning = getMeaning(targetId);

  const candidates = shuffle(pool.filter(x => x !== targetId));
  const exampleIds = new Set();
  exampleIds.add(targetId); // include the target pattern in examples (fun, fair)

  // Add 3 more examples: prefer similar-ish ones (same family: give/see/take/not/question)
  const family = familyOf(targetId);
  for (const id of candidates) {
    if (exampleIds.size >= 4) break;
    if (familyOf(id) === family) exampleIds.add(id);
  }
  for (const id of candidates) {
    if (exampleIds.size >= 4) break;
    exampleIds.add(id);
  }

  const examples = [...exampleIds].map((id) => {
    const m = getMeaning(id);
    return {
      meaningText: fmt(GAME.uiLang, m.uiKey),
      sentence: TARGET[GAME.targetLang][id]
    };
  });

  // Choices: 1 correct + 2 tricky distractors
  // "Tricky" = same family if possible, so the player must notice the tiny pattern difference.
  const distractors = [];
  for (const id of candidates) {
    if (distractors.length >= 2) break;
    if (familyOf(id) === family) distractors.push(id);
  }
  for (const id of candidates) {
    if (distractors.length >= 2) break;
    if (!distractors.includes(id)) distractors.push(id);
  }

  const choices = shuffle([
    { id: targetId, sentence: TARGET[GAME.targetLang][targetId], correct: true },
    { id: distractors[0], sentence: TARGET[GAME.targetLang][distractors[0]], correct: false },
    { id: distractors[1], sentence: TARGET[GAME.targetLang][distractors[1]], correct: false }
  ]);

  return {
    target: {
      id: targetId,
      meaningText: fmt(GAME.uiLang, targetMeaning.uiKey)
    },
    examples,
    choices,
    hint: buildHint(targetId, pool)
  };
}

function familyOf(id) {
  if (id.startsWith("give_")) return "give";
  if (id.startsWith("see_")) return "see";
  if (id.startsWith("take_")) return "take";
  if (id.startsWith("not_")) return "not";
  if (id.startsWith("ask_")) return "ask";
  return "misc";
}

function buildHint(targetId, pool) {
  // Hint is not “translation”. It's a nudge: point to an example that shares a key chunk.
  // We'll do it by telling the player: "Compare with example #N" after we render.
  // We also compute a pattern label (family) so it feels like "signal analysis".
  return {
    family: familyOf(targetId),
    // in render(), we'll locate which example index matches the same family
  };
}

// ----- TIMER (adds tension = fun) -----
function stopTimer() {
  if (GAME.timerId) clearInterval(GAME.timerId);
  GAME.timerId = null;
}

function startTimer() {
  stopTimer();

  // Difficulty curve: faster later, but never too brutal
  const base = 18;
  const speedup = Math.min(7, Math.floor((GAME.level - 1) / 2)); // up to -7s
  const bossPenalty = GAME.bossActive ? 2 : 0;
  GAME.timerSec = Math.max(8, base - speedup - bossPenalty);

  GAME.timeLeft = GAME.timerSec;
  updateInjectedUI();

  GAME.timerId = setInterval(() => {
    if (GAME.locked) return;
    GAME.timeLeft -= 1;
    updateInjectedUI();

    if (GAME.timeLeft <= 0) {
      stopTimer();
      onTimeout();
    }
  }, 1000);
}

function onTimeout() {
  if (GAME.locked) return;
  GAME.locked = true;

  const t = uiText();
  setFeedback(t.timeout, "warn");

  // treat as wrong
  applyWrongPenalty();

  // disable choices + reveal correct
  const all = [...document.querySelectorAll(".choiceBtn")];
  all.forEach(b => (b.disabled = true));

  const correctBtn = all.find(b => b.dataset.correct === "1");
  if (correctBtn) correctBtn.classList.add("correct");

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) nextBtn.disabled = false;

  updateTopHUD();
  updateInjectedUI();
}

// ----- RENDER -----
function render() {
  applyUIStaticText();
  ensureInjectedUI();

  updateTopHUD();

  // Render examples
  const exEl = document.getElementById("examples");
  exEl.innerHTML = "";
  GAME.current.examples.forEach((ex, idx) => {
    const card = document.createElement("div");
    card.className = "card";

    const meaning = document.createElement("div");
    meaning.className = "meaning";
    meaning.textContent = ex.meaningText;

    const sentence = document.createElement("div");
    sentence.className = "sentence";
    sentence.textContent = ex.sentence;

    const tagRow = document.createElement("div");
    tagRow.className = "tagRow";

    const tag1 = document.createElement("div");
    tag1.className = "tag";
    tag1.textContent = `EX ${idx + 1}`;

    const tag2 = document.createElement("div");
    tag2.className = "tag";
    tag2.textContent = GAME.targetLang.toUpperCase();

    tagRow.append(tag1, tag2);
    card.append(meaning, sentence, tagRow);
    exEl.appendChild(card);
  });

  // Render goal
  document.getElementById("goalMeaning").textContent = GAME.current.target.meaningText;

  // Render choices
  const choicesEl = document.getElementById("choices");
  choicesEl.innerHTML = "";
  GAME.locked = false;

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) nextBtn.disabled = true;

  GAME.current.choices.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = "choiceBtn";
    btn.type = "button";
    btn.dataset.correct = c.correct ? "1" : "0";

    const line1 = document.createElement("div");
    line1.className = "line1";

    // A little “signal noise” later in the game (cosmetic difficulty)
    line1.textContent = (GAME.level >= 7) ? maybeGlitch(c.sentence) : c.sentence;

    btn.appendChild(line1);
    btn.addEventListener("click", () => onPick(btn, c));
    choicesEl.appendChild(btn);
  });

  // feedback
  setFeedback(uiText().pick, "neutral");

  // (re)start timer
  startTimer();
  updateInjectedUI();
}

function maybeGlitch(text) {
  // Cosmetic “static” that still keeps it solvable
  // Replace a small % of non-ASCII characters with "·" but never replace A/B/X/Y
  const chance = 0.18;
  let out = "";
  for (const ch of text) {
    if ("ABXY".includes(ch)) { out += ch; continue; }
    const isAscii = ch.charCodeAt(0) <= 127;
    if (!isAscii && Math.random() < chance) out += "·";
    else out += ch;
  }
  return out;
}

function updateTopHUD() {
  const levelPill = document.getElementById("levelPill");
  if (levelPill) {
    if (GAME.bossActive) levelPill.textContent = `BOSS • Level ${GAME.level}`;
    else levelPill.textContent = `Level ${GAME.level}`;
  }

  const goalMini = document.getElementById("goalMini");
  if (goalMini) {
    const mult = 1 + Math.min(4, Math.floor(GAME.streak / 3)); // up to x5
    const boss = GAME.bossActive ? ` • Need ${GAME.bossNeed}` : "";
    goalMini.textContent = `Score ${GAME.score} • x${mult}${boss}`;
  }

  const choiceMini = document.getElementById("choiceMini");
  if (choiceMini) {
    const fam = GAME.current?.hint?.family ? GAME.current.hint.family : "signal";
    choiceMini.textContent = `${GAME.targetLang.toUpperCase()} • ${fam.toUpperCase()} PATTERN`;
  }
}

// ----- INPUT HANDLING -----
function onPick(btn, choice) {
  if (GAME.locked) return;

  stopTimer();
  GAME.locked = true;

  const all = [...document.querySelectorAll(".choiceBtn")];
  all.forEach(b => (b.disabled = true));

  if (choice.correct) {
    btn.classList.add("correct");
    onCorrect();
  } else {
    btn.classList.add("wrong");
    const correctBtn = all.find(b => b.dataset.correct === "1");
    if (correctBtn) correctBtn.classList.add("correct");
    onWrong();
  }

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) nextBtn.disabled = false;

  updateTopHUD();
  updateInjectedUI();
}

function onCorrect() {
  const t = uiText();
  setFeedback(t.correct, "good");

  GAME.streak += 1;
  GAME.bestStreak = Math.max(GAME.bestStreak, GAME.streak);

  // score: base + timer bonus + streak multiplier
  const mult = 1 + Math.min(4, Math.floor(GAME.streak / 3)); // x1..x5
  const timeBonus = Math.max(0, GAME.timeLeft); // 0..timer
  const gained = (2 + Math.floor(timeBonus / 4)) * mult;

  GAME.score += gained;

  // small energy regen on streak milestones
  if (GAME.streak % 4 === 0) {
    GAME.energy = Math.min(5, GAME.energy + 1);
    setFeedback(`${t.correct} +⚡`, "good");
  }

  // boss tracking
  if (GAME.bossActive) {
    GAME.bossNeed -= 1;
    if (GAME.bossNeed <= 0) {
      // boss cleared: reward
      GAME.bossActive = false;
      GAME.energy = Math.min(5, GAME.energy + 2);
      GAME.lives = Math.min(3, GAME.lives + 1);
      setFeedback("🏆 Boss cleared! +2⚡ +1❤", "good");
    }
  }
}

function onWrong() {
  const t = uiText();
  setFeedback(t.wrong, "bad");
  applyWrongPenalty();
}

function applyWrongPenalty() {
  GAME.streak = 0;
  GAME.lives -= 1;

  if (GAME.lives <= 0) {
    endGame();
  }
}

function endGame() {
  stopTimer();
  GAME.locked = true;

  // disable choices & next
  const all = [...document.querySelectorAll(".choiceBtn")];
  all.forEach(b => (b.disabled = true));
  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) nextBtn.disabled = true;

  setFeedback(uiText().gameOver, "bad");
  updateInjectedUI();
}

// ----- POWERUPS -----
function onHint() {
  if (GAME.locked || GAME.energy <= 0) return;
  GAME.energy -= 1;

  // Point to the best matching example by "family"
  const fam = GAME.current.hint.family;
  const idx = GAME.current.examples.findIndex(ex => familyOf(extractIdFromSentence(ex.sentence)) === fam);

  // If we can't infer by sentence, just pick first example (still helpful)
  const hintIndex = idx >= 0 ? idx + 1 : 1;

  setFeedback(`🛰️ Hint: Compare with EX ${hintIndex}. Focus on the chunk that changes.`, "warn");
  updateInjectedUI();
}

function onReroll() {
  if (GAME.locked || GAME.energy <= 0) return;
  GAME.energy -= 1;

  // Keep same target, reroll distractors
  const pool = poolForLevel(GAME.level).filter(x => x !== GAME.current.target.id);
  const family = familyOf(GAME.current.target.id);

  const sameFam = shuffle(pool.filter(id => familyOf(id) === family));
  const other = shuffle(pool.filter(id => familyOf(id) !== family));

  const d1 = sameFam[0] || other[0];
  const d2 = other.find(x => x !== d1) || sameFam.find(x => x !== d1);

  const newChoices = shuffle([
    { id: GAME.current.target.id, sentence: TARGET[GAME.targetLang][GAME.current.target.id], correct: true },
    { id: d1, sentence: TARGET[GAME.targetLang][d1], correct: false },
    { id: d2, sentence: TARGET[GAME.targetLang][d2], correct: false }
  ]);

  GAME.current.choices = newChoices;

  // re-render only choices
  const choicesEl = document.getElementById("choices");
  choicesEl.innerHTML = "";
  GAME.current.choices.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = "choiceBtn";
    btn.type = "button";
    btn.dataset.correct = c.correct ? "1" : "0";

    const line1 = document.createElement("div");
    line1.className = "line1";
    line1.textContent = (GAME.level >= 7) ? maybeGlitch(c.sentence) : c.sentence;

    btn.appendChild(line1);
    btn.addEventListener("click", () => onPick(btn, c));
    choicesEl.appendChild(btn);
  });

  setFeedback("🔁 Rerolled transmissions.", "warn");
  updateInjectedUI();
}

// We try to map sentence -> meaning id by reverse lookup (for hint family match)
function extractIdFromSentence(sentence) {
  const map = TARGET[GAME.targetLang];
  for (const [id, sent] of Object.entries(map)) {
    if (sent === sentence) return id;
  }
  return "see_A_B";
}

// ----- FLOW -----
function startLevel() {
  if (GAME.lives <= 0) return;

  // Boss every 5 levels (fun spike)
  if (GAME.level > 1 && GAME.level % 5 === 0) {
    GAME.bossActive = true;
    GAME.bossNeed = 3;
    setFeedback(uiText().boss, "warn");
  }

  GAME.current = buildRound();
  render();
}

function nextLevel() {
  if (GAME.lives <= 0) return;

  GAME.level += 1;

  // small reward for survival
  if (!GAME.bossActive && GAME.level % 3 === 0) {
    GAME.energy = Math.min(5, GAME.energy + 1);
  }

  startLevel();
}

function restart() {
  stopTimer();

  GAME.level = 1;
  GAME.score = 0;
  GAME.streak = 0;
  GAME.bestStreak = 0;

  GAME.lives = 3;
  GAME.energy = 2;

  GAME.locked = false;
  GAME.current = null;

  GAME.bossActive = false;
  GAME.bossNeed = 0;

  startLevel();
}

// ----- SELECTS & UI WIRING -----
function populateSelects() {
  const uiSel = document.getElementById("uiLangSelect");
  const targetSel = document.getElementById("targetLangSelect");

  uiSel.innerHTML = "";
  targetSel.innerHTML = "";

  LANGS.forEach(l => {
    const o = document.createElement("option");
    o.value = l.key;
    o.textContent = l.name;
    uiSel.appendChild(o);
  });

  const targetKeys = Object.keys(TARGET);
  LANGS.filter(l => targetKeys.includes(l.key)).forEach(l => {
    const o = document.createElement("option");
    o.value = l.key;
    o.textContent = l.name;
    targetSel.appendChild(o);
  });

  uiSel.value = GAME.uiLang;
  targetSel.value = GAME.targetLang;

  uiSel.addEventListener("change", () => {
    GAME.uiLang = uiSel.value;
    applyUIStaticText();
    // keep current round, just rerender gloss
    if (GAME.current) {
      // rebuild example meaning seen in UI language
      // (we only store meaningText currently; easiest is to rebuild whole round with same target id)
      startLevel();
    }
  });

  targetSel.addEventListener("change", () => {
    GAME.targetLang = targetSel.value;
    restart();
  });
}

// ----- BUTTON WIRING -----
document.getElementById("nextBtn").addEventListener("click", () => {
  if (GAME.lives <= 0) return;
  nextLevel();
});

document.getElementById("restartBtn").addEventListener("click", restart);

document.getElementById("toggleHelpBtn").addEventListener("click", () => {
  const help = document.getElementById("helpBox");
  help.open = !help.open;
});

// ----- BOOT -----
populateSelects();
applyUIStaticText();
restart();
