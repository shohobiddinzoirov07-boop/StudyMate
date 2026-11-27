(function () {
  "use strict";

  const HISTORY_KEY = "studymate_history_v1";
  const MAX_HISTORY = 5;

  let selectedTopicId = TOPICS[0].id;
  let quizState = null;

  const $ = (id) => document.getElementById(id);

  function getTopic(id) {
    return TOPICS.find((t) => t.id === id) || TOPICS[0];
  }

  function loadHistory() {
    try {
      const entries = JSON.parse(localStorage.getItem(HISTORY_KEY));
      return Array.isArray(entries) ? entries.filter((entry) => entry && Number.isFinite(entry.ts)).slice(0, MAX_HISTORY) : [];
    } catch {
      return [];
    }
  }

  function saveHistory(entry) {
    const list = loadHistory();
    list.unshift(entry);
    if (list.length > MAX_HISTORY) list.length = MAX_HISTORY;
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
      $("history-warning").hidden = true;
    } catch {
      $("history-warning").hidden = false;
    }
  }

  function formatTime(ts) {
    const d = new Date(ts);
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    const isYest = d.toDateString() === yest.toDateString();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const label = sameDay ? "Bugun" : isYest ? "Kecha" : d.toLocaleDateString("uz");
    return label + ", " + hh + ":" + mm;
  }

  function show(viewId) {
    ["view-home", "view-quiz", "view-result", "view-results"].forEach((v) => {
      $(v).hidden = v !== viewId;
    });
    $("nav-home").classList.toggle("active", viewId === "view-home" || viewId === "view-quiz" || viewId === "view-result");
    $("nav-results").classList.toggle("active", viewId === "view-results");
    window.scrollTo(0, 0);
  }

  function renderHome() {
    $("stat-topics").textContent = TOPICS.length;

    const grid = $("topic-grid");
    grid.innerHTML = "";
    TOPICS.forEach((t) => {
      const isSel = t.id === selectedTopicId;
      const iconClass = t.subject === "Ingliz tili" ? "purple" : t.subject === "Dasturlash" ? "blue" : "";
      const art = document.createElement("article");
      art.className = "topic" + (isSel ? " selected" : " selectable");
      art.innerHTML =
        '<div class="topic-top"><span class="subject">' + t.subject + '</span>' +
        '<span class="topic-icon ' + iconClass + '">' + t.icon + "</span></div>" +
        "<h2>" + t.title + "</h2>" +
        "<p>" + t.summary.slice(0, 70) + "…</p>" +
        '<div class="topic-bottom"><span class="tiny">5 savol · 4 ta variant</span>' +
        (isSel
          ? '<span class="chosen"><i class="radio-dot"></i>Tanlangan</span>'
          : '<button class="light-button" data-topic="' + t.id + '">Tanlash</button>') +
        "</div>";
      if (!isSel) {
        art.addEventListener("click", () => {
          selectedTopicId = t.id;
          renderHome();
          $("lesson-title").focus({ preventScroll: true });
          $("lesson-title").closest("article").scrollIntoView({ block: "nearest" });
        });
      }
      grid.appendChild(art);
    });

    const t = getTopic(selectedTopicId);
    $("lesson-subject").textContent = "Tanlangan mavzu: " + t.title;
    $("lesson-title").textContent = t.title;
    $("lesson-summary").textContent = t.summary;
    $("lesson-example").textContent = t.example;

    const hist = loadHistory();
    const hl = $("history-list");
    hl.innerHTML = "";
    if (hist.length === 0) {
      hl.innerHTML = '<div class="history-row"><div><strong>Hali natija yo‘q</strong><p>Birinchi mashqni boshlang.</p></div></div>';
    } else {
      hist.forEach((entry) => hl.appendChild(historyRow(entry)));
    }
  }

  function startQuiz() {
    const t = getTopic(selectedTopicId);
    quizState = {
      topic: t,
      index: 0,
      answers: [],
      current: -1
    };
    $("quiz-topic-title").textContent = t.title;
    $("quiz-subject").textContent = t.subject.toUpperCase();
    $("quiz-title").textContent = t.title;
    renderProgress();
    renderQuestion();
    show("view-quiz");
    $("question-text").focus();
  }

  function renderProgress() {
    const p = $("quiz-progress");
    p.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const dot = document.createElement("i");
      if (i < quizState.index) dot.className = "done";
      else if (i === quizState.index) dot.className = "now";
      p.appendChild(dot);
    }
  }

  function renderQuestion() {
    const q = quizState.topic.questions[quizState.index];
    $("quiz-counter").textContent = "Savol " + (quizState.index + 1) + " / 5";
    $("question-meta").textContent = String(quizState.index + 1).padStart(2, "0") + " · " + quizState.topic.subject.toUpperCase();
    $("question-text").textContent = q.question;

    const opts = $("options");
    opts.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((opt, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.setAttribute("aria-pressed", "false");
      button.innerHTML =
        '<span class="letter">' + letters[i] + "</span>" +
        '<span class="answer"></span>' +
        '<span class="select"></span>';
      button.querySelector(".answer").textContent = opt;
      button.addEventListener("click", () => selectOption(i));
      opts.appendChild(button);
    });

    quizState.current = -1;
    $("quiz-footer-text").textContent = "Variantlardan bittasini tanlang.";
    const nb = $("next-btn");
    nb.disabled = true;
    nb.textContent = quizState.index === 4 ? "Natijani ko‘rish" : "Keyingi savol";
  }

  function selectOption(i) {
    quizState.current = i;
    document.querySelectorAll("#options .option").forEach((el, idx) => {
      el.classList.toggle("selected", idx === i);
      el.setAttribute("aria-pressed", String(idx === i));
    });
    $("quiz-footer-text").textContent = "Javobingiz tanlandi.";
    $("next-btn").disabled = false;
  }

  function nextQuestion() {
    if (!quizState || quizState.current < 0 || $("view-quiz").hidden) return;
    quizState.answers.push(quizState.current);
    quizState.index++;
    if (quizState.index >= 5) {
      finishQuiz();
      return;
    }
    renderProgress();
    renderQuestion();
    $("question-text").focus();
  }

  function finishQuiz() {
    const t = quizState.topic;
    let correct = 0;
    t.questions.forEach((q, i) => {
      if (quizState.answers[i] === q.correctIndex) correct++;
    });
    const percent = correct * 20;

    saveHistory({
      topicId: t.id,
      title: t.title,
      correct: correct,
      total: 5,
      percent: percent,
      ts: Date.now()
    });

    $("result-tag").textContent = t.title + " · 5 savol";
    $("score-value").innerHTML = percent + '<span>%</span>';
    $("score-correct").textContent = correct + " / 5 ta to‘g‘ri javob";
    $("count-right").textContent = correct;
    $("count-wrong").textContent = 5 - correct;
    $("review-count").textContent = "5 ta savol";

    const circ = 2 * Math.PI * 68;
    const filled = (percent / 100) * circ;
    $("score-arc").setAttribute("stroke-dasharray", filled.toFixed(2) + " " + circ.toFixed(2));

    const rl = $("review-list");
    rl.innerHTML = "";
    t.questions.forEach((q, i) => {
      const userAns = quizState.answers[i];
      const isRight = userAns === q.correctIndex;
      const card = document.createElement("article");
      card.className = "review-card";
      card.innerHTML =
        '<div class="review-num">' + String(i + 1).padStart(2, "0") + "</div>" +
        '<div class="review-body">' +
        '<div class="review-title"><h3></h3>' +
        '<span class="status' + (isRight ? "" : " wrong") + '">' + (isRight ? "To‘g‘ri" : "Xato") + "</span></div>" +
        '<p>Javobingiz: <strong class="user-answer"></strong></p>' +
        '<p>To‘g‘ri javob: <strong class="correct-answer"></strong></p>' +
        '<p><b>Izoh:</b> <span class="explanation"></span></p></div>';
      card.querySelector("h3").textContent = q.question;
      card.querySelector(".user-answer").textContent = q.options[userAns];
      card.querySelector(".user-answer").classList.toggle("answer-wrong", !isRight);
      card.querySelector(".correct-answer").textContent = q.options[q.correctIndex];
      card.querySelector(".explanation").textContent = q.explanation;
      rl.appendChild(card);
    });

    show("view-result");
    $("view-result").querySelector("h1").focus();
  }

  function historyRow(entry) {
    const row = document.createElement("div");
    row.className = "history-row";
    row.innerHTML = '<div class="score-mini"></div><div><strong></strong><p></p></div>';
    const score = row.querySelector(".score-mini");
    if (entry.percent < 60) score.classList.add("warn");
    else if (entry.percent < 80) score.classList.add("teal");
    score.textContent = entry.percent + "%";
    row.querySelector("strong").textContent = entry.title;
    row.querySelector("p").textContent = formatTime(entry.ts) + " · " + entry.correct + " / 5 ta to‘g‘ri";
    return row;
  }

  function renderResultsFull() {
    const hist = loadHistory();
    const el = $("results-full-list");
    if (hist.length === 0) {
      el.innerHTML = '<p style="padding:18px">Hozircha natija yo‘q. Birinchi mashqni bosh sahifadan boshlang.</p>';
      return;
    }
    el.innerHTML = "";
    hist.forEach((entry) => el.appendChild(historyRow(entry)));
  }

  $("start-btn").addEventListener("click", startQuiz);
  $("next-btn").addEventListener("click", nextQuestion);
  $("retry-btn").addEventListener("click", startQuiz);
  $("home-btn").addEventListener("click", () => { renderHome(); show("view-home"); });
  $("quiz-back").addEventListener("click", () => { renderHome(); show("view-home"); });
  $("results-home-btn").addEventListener("click", () => { renderHome(); show("view-home"); });
  $("nav-home").addEventListener("click", () => { renderHome(); show("view-home"); });
  $("nav-results").addEventListener("click", () => { renderResultsFull(); show("view-results"); });

  renderHome();
  show("view-home");
})();
