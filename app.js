const COUNTRY_LABEL = {
  KR: "한국",
  JP: "일본",
  CN: "중국",
  TW: "대만",
  TH: "태국"
};

const QUESTIONS = [
  {
    id: "country",
    title: "어느 나라 드라마가 끌리나요?",
    subtitle: "하나만 고르거나, 상관없다면 전체를 선택하세요.",
    options: [
      ["any", "상관없어요", "아시아 전반"],
      ["KR", "한국", "K-드라마"],
      ["JP", "일본", "일드"],
      ["CN", "중국", "중드·선협"],
      ["TW", "대만", "대만 드라마"],
      ["TH", "태국", "태국 드라마"]
    ]
  },
  {
    id: "genre",
    title: "지금 가장 보고 싶은 장르는?",
    subtitle: "취향의 중심이 되는 장르를 골라 주세요.",
    options: [
      ["romance", "로맨스", "설렘 · 케미"],
      ["thriller", "스릴러", "긴장 · 반전"],
      ["comedy", "코미디", "유쾌 · 힐링"],
      ["fantasy", "판타지", "이세계 · 능력"],
      ["historical", "사극·시대", "역사 · 장엄"],
      ["slice", "일상·휴먼", "잔잔 · 공감"],
      ["crime", "범죄·미스터리", "추적 · 수수께끼"]
    ]
  },
  {
    id: "mood",
    title: "선호하는 분위기는?",
    subtitle: "시청 후 남기고 싶은 기분에 가까운 쪽을 고르세요.",
    options: [
      ["warm", "따뜻함", "정 · 위로"],
      ["light", "가벼움", "밝고 산뜻"],
      ["emotional", "진한 감동", "울림 · 여운"],
      ["tense", "긴장감", "손에 땀"],
      ["dark", "어두운 톤", "무게감 · 리얼"]
    ]
  },
  {
    id: "pace",
    title: "전개 속도는 어느 쪽이 좋나요?",
    subtitle: "몰아보기인지, 천천히 감상할지에 맞춰 보세요.",
    options: [
      ["slow", "느긋하게", "분위기 · 여백"],
      ["medium", "적당하게", "균형 잡힌 호흡"],
      ["fast", "빠르게", "매회 사건 · 몰입"]
    ]
  },
  {
    id: "focus",
    title: "무엇에 더 끌리나요?",
    subtitle: "드라마를 볼 때 가장 중요한 재미를 고르세요.",
    options: [
      ["romance", "연애·케미", "두 사람의 관계"],
      ["plot", "스토리·구성", "탄탄한 플롯"],
      ["character", "인물·연기", "캐릭터 몰입"],
      ["mystery", "미스터리", "수수께끼 풀기"],
      ["emotion", "감정·메시지", "여운과 울림"]
    ]
  },
  {
    id: "length",
    title: "선호하는 분량은?",
    subtitle: "시간 여유에 맞는 회차를 골라 주세요.",
    options: [
      ["short", "짧게 (16회 이하)", "주말 정주행"],
      ["medium", "보통 (17–30회)", "여유 있게"],
      ["long", "길게 (30회 이상)", "세계관에 푹"]
    ]
  },
  {
    id: "era",
    title: "어느 시기의 작품을 보고 싶나요?",
    subtitle: "작품이 공개된 시기를 복수로 골라도 됩니다.",
    options: [
      ["latest", "최신작", "2020년 이후"],
      ["modern", "2010년대 명작", "검증된 인기작"],
      ["classic", "고전 작품", "2009년 이전"]
    ]
  },
  {
    id: "world",
    title: "어떤 배경에 빠져들고 싶나요?",
    subtitle: "서로 다른 세계관을 함께 선택할 수 있어요.",
    options: [
      ["reality", "현실적인 일상", "공감 · 생활"],
      ["fantasy", "판타지 세계", "초능력 · 이세계"],
      ["period", "역사와 시대극", "궁중 · 격동기"],
      ["youth", "학교와 청춘", "성장 · 우정"]
    ]
  },
  {
    id: "romanceLevel",
    title: "로맨스 비중은 어느 정도가 좋나요?",
    subtitle: "두 가지 이상을 고르면 폭넓게 추천해 드려요.",
    options: [
      ["high", "로맨스 중심", "설렘이 가장 중요"],
      ["balanced", "적당히 섞이게", "이야기와 균형"],
      ["low", "로맨스 없이도 좋아요", "사건과 인물 중심"]
    ]
  },
  {
    id: "watchStyle",
    title: "어떻게 시청할 계획인가요?",
    subtitle: "지금의 시청 상황과 맞는 항목을 골라 주세요.",
    options: [
      ["binge", "주말에 몰아보기", "짧고 빠르게"],
      ["daily", "하루 한 편씩", "균형 있는 호흡"],
      ["immerse", "오래 푹 빠지기", "긴 호흡과 세계관"]
    ]
  }
];

const DRAMAS = [
  drama("응답하라 1988", "KR", 2015, 20, "쌍문동 골목의 따뜻한 이웃과 가족 이야기. 유머와 진한 정이 오래 남습니다.", ["slice", "comedy", "romance"], ["warm", "emotional"], "slow", ["character", "emotion"], "medium"),
  drama("눈물의 여왕", "KR", 2024, 16, "재벌가 부부의 위기와 재회. 로맨스와 코미디가 빠른 호흡으로 이어집니다.", ["romance", "comedy"], ["emotional", "light"], "fast", ["romance", "emotion"], "short"),
  drama("폭싹 속았수다", "KR", 2025, 16, "제주를 배경으로 한 생애 서사. 시대감이 살아 있는 진한 가족 드라마입니다.", ["slice", "romance"], ["warm", "emotional"], "slow", ["character", "emotion"], "short"),
  drama("시그널", "KR", 2016, 16, "과거와 현재를 잇는 무전으로 미제를 추적하는 긴장감 높은 형사물입니다.", ["thriller", "crime"], ["tense", "dark"], "medium", ["plot", "mystery"], "short"),
  drama("도깨비", "KR", 2016, 16, "불멸의 도깨비와 인간 신부의 판타지 로맨스. 영상미와 감정선이 돋보입니다.", ["fantasy", "romance"], ["emotional", "warm"], "medium", ["romance", "emotion"], "short"),
  drama("나의 아저씨", "KR", 2018, 16, "상처 입은 두 사람의 조용한 연대. 느리지만 깊이 있는 인물 드라마입니다.", ["slice"], ["emotional", "dark"], "slow", ["character", "emotion"], "short"),
  drama("심야식당", "JP", 2009, 10, "골목 식당을 찾는 손님들의 짧은 인생 이야기. 느긋하고 따뜻합니다.", ["slice"], ["warm", "light"], "slow", ["character", "emotion"], "short"),
  drama("경계의 아리스", "JP", 2020, 8, "생존 게임이 펼쳐지는 도쿄. 스피디한 전개와 강한 스릴이 매력입니다.", ["thriller", "fantasy"], ["tense", "dark"], "fast", ["plot", "mystery"], "short"),
  drama("First Love 初恋", "JP", 2022, 9, "청춘과 성인의 사랑을 교차하는 로맨스. 잔잔한 음악과 감성이 인상적입니다.", ["romance", "slice"], ["emotional", "warm"], "slow", ["romance", "emotion"], "short"),
  drama("진정령", "CN", 2019, 50, "선협 세계관의 우정과 정의. 화려한 액션과 깊은 관계가 긴 호흡으로 이어집니다.", ["fantasy", "historical"], ["warm", "tense"], "medium", ["character", "plot"], "long"),
  drama("숨겨진 사랑", "CN", 2023, 25, "성장과 함께 피어나는 청춘 로맨스. 달달한 케미와 밝은 분위기가 매력입니다.", ["romance", "comedy"], ["light", "warm"], "medium", ["romance", "emotion"], "medium"),
  drama("낭야방", "CN", 2015, 54, "정치 모략과 복수가 얽힌 고전 명작. 치밀한 플롯을 좋아한다면 추천합니다.", ["historical", "thriller"], ["tense", "dark"], "medium", ["plot", "mystery"], "long"),
  drama("상견니", "TW", 2019, 13, "시간과 운명을 오가는 대만 판타지 로맨스. 반전과 여운이 강합니다.", ["romance", "fantasy", "thriller"], ["emotional", "tense"], "medium", ["plot", "romance"], "short"),
  drama("유성화원", "TW", 2001, 19, "클래식 학원 로맨스의 원조 감성. 가볍고 달달한 케미가 돋보입니다.", ["romance", "comedy"], ["light", "warm"], "fast", ["romance", "emotion"], "medium"),
  drama("The Gifted", "TH", 2018, 13, "특수 능력을 둘러싼 학교와 음모. 미스터리와 성장이 맞물립니다.", ["fantasy", "thriller"], ["tense", "dark"], "fast", ["plot", "mystery"], "short"),
  drama("Hormones", "TH", 2013, 13, "십대의 우정과 사랑, 갈등을 솔직하게 그린 청춘 드라마입니다.", ["slice", "romance"], ["emotional", "light"], "medium", ["character", "emotion"], "short"),
  drama("F4 Thailand", "TH", 2021, 16, "화려한 학원 로맨스. 달달하고 가벼운 시청감을 원할 때 잘 맞습니다.", ["romance", "comedy"], ["light", "warm"], "fast", ["romance", "emotion"], "short")
];

function drama(title, country, year, episodes, blurb, genres, moods, pace, focus, length) {
  return { title, country, year, episodes, blurb, genres, moods, pace, focus, length };
}

const state = {
  view: "home",
  questionIndex: 0,
  answers: {},
  results: []
};

const app = document.querySelector("#app");
const screen = document.querySelector("#screen");
const navProgress = document.querySelector("#nav-progress");
const restartButton = document.querySelector("#restart-button");

function render() {
  app.className = `app view-${state.view}`;
  navProgress.hidden = state.view !== "quiz";
  restartButton.hidden = state.view !== "result";

  if (state.view === "home") renderHome();
  if (state.view === "quiz") renderQuiz(true);
  if (state.view === "result") renderResult();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  screen.innerHTML = `
    <section class="hero">
      <div class="hero-media" aria-hidden="true">
        <img src="https://cms.boardmix.com/images/kr/articles/2022/skills/what-is-a-storyboard1.png" alt="스토리보드와 연필이 놓인 작업 테이블" referrerpolicy="no-referrer">
        <div class="hero-veil"></div>
      </div>
      <div class="hero-copy">
        <p class="brand-mark">드라마로그</p>
        <h1>열 가지 질문으로, 당신 취향의 아시아 드라마</h1>
        <p class="lede">설문하고, 취향에 맞는 작품을 골라드립니다.</p>
        <div class="hero-actions">
          <button type="button" class="btn-primary" data-action="restart">취향 설문 시작</button>
        </div>
      </div>
    </section>`;
}

function renderQuiz(animate = true) {
  const question = QUESTIONS[state.questionIndex];
  const selected = state.answers[question.id] || [];
  const progress = ((state.questionIndex + 1) / QUESTIONS.length) * 100;
  navProgress.textContent = `${state.questionIndex + 1} / ${QUESTIONS.length}`;

  const options = question.options.map(([value, label, hint]) => `
    <button
      type="button"
      class="option${selected.includes(value) ? " active" : ""}"
      data-option="${value}"
      aria-pressed="${selected.includes(value)}"
    >
      <span class="option-label">${label}</span>
      <span class="option-hint">${hint}</span>
    </button>`).join("");

  screen.innerHTML = `
    <main class="quiz-main">
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <section class="quiz-panel${animate ? " animate-in" : ""}" aria-labelledby="quiz-title">
        <p class="quiz-step">질문 ${state.questionIndex + 1}</p>
        <h1 id="quiz-title">${question.title}</h1>
        <p class="quiz-sub">${question.subtitle}</p>
        <p class="multi-guide">복수 선택 가능 · 선택한 항목을 다시 누르면 해제됩니다.</p>
        <div class="option-grid" aria-label="${question.title}">
          ${options}
        </div>
        <div class="quiz-nav">
          <button type="button" class="btn-text" data-action="back">
            ${state.questionIndex === 0 ? "홈으로" : "이전"}
          </button>
          <button type="button" class="btn-primary" data-action="next" ${selected.length ? "" : "disabled"}>
            ${state.questionIndex === QUESTIONS.length - 1 ? "추천 받기" : "다음"}
          </button>
        </div>
      </section>
    </main>`;
}

function updateQuizSelection() {
  const question = QUESTIONS[state.questionIndex];
  const selected = state.answers[question.id] || [];

  document.querySelectorAll("[data-option]").forEach((button) => {
    const isSelected = selected.includes(button.dataset.option);
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  const nextButton = document.querySelector('[data-action="next"]');
  if (nextButton) nextButton.disabled = selected.length === 0;
}

function renderResult() {
  const [top, ...rest] = state.results;
  const answerChips = QUESTIONS.flatMap((question) => {
    const values = state.answers[question.id] || [];
    return question.options
      .filter(([value]) => values.includes(value))
      .map(([, label]) => `<li>${label}</li>`);
  }).join("");

  const reasons = top.reasons.map((reason) => `<li>${reason}</li>`).join("");
  const morePicks = rest.map((item, index) => `
    <li class="pick-item">
      <span class="pick-rank">${index + 2}</span>
      ${poster(item)}
      <div class="pick-body">
        <h4>${item.title}</h4>
        ${meta(item)}
        <p class="drama-blurb">${item.blurb}</p>
      </div>
    </li>`).join("");

  screen.innerHTML = `
    <main class="result-main reveal">
      <section class="result-intro">
        <p class="eyebrow">추천 결과</p>
        <h1>당신 취향에 맞는 아시아 드라마</h1>
        <p class="lede-result">설문 답변을 바탕으로 점수가 높은 작품부터 골랐습니다.</p>
        <ul class="answer-chips" aria-label="선택한 취향">${answerChips}</ul>
      </section>
      <section class="top-pick" aria-label="1순위 추천">
        <div class="top-poster-wrap">
          <span class="top-rank">1</span>
          ${poster(top)}
        </div>
        <div class="top-pick-body">
          <p class="rank-label">Best Match</p>
          <h2>${top.title}</h2>
          ${meta(top)}
          <p class="drama-blurb">${top.blurb}</p>
          <ul class="reason-list">${reasons}</ul>
        </div>
      </section>
      <section class="more-picks" aria-label="추가 추천">
        <h3>함께 보면 좋은 작품</h3>
        <ol class="pick-list">${morePicks}</ol>
      </section>
      <div class="result-actions">
        <button type="button" class="btn-primary" data-action="restart">설문 다시 하기</button>
        <button type="button" class="btn-secondary" data-action="home">홈으로</button>
      </div>
    </main>`;

  loadPosters();
}

function meta(item) {
  return `<p class="drama-meta">
    <span>${COUNTRY_LABEL[item.country]}</span><span aria-hidden="true">·</span>
    <span>${item.year}</span><span aria-hidden="true">·</span>
    <span>${item.episodes}화</span>
  </p>`;
}

function poster(item) {
  return `
    <div class="poster-shell">
      <img data-poster="${item.title}" alt="${item.title} 포스터" loading="lazy">
      <span aria-hidden="true">${item.title}</span>
    </div>`;
}

const POSTER_QUERY = {
  "응답하라 1988": "Reply 1988",
  "눈물의 여왕": "Queen of Tears",
  "폭싹 속았수다": "When Life Gives You Tangerines",
  "시그널": "Signal Korean",
  "도깨비": "Goblin Korean",
  "나의 아저씨": "My Mister",
  "심야식당": "Midnight Diner",
  "경계의 아리스": "Alice in Borderland",
  "First Love 初恋": "First Love Hatsukoi",
  "진정령": "The Untamed",
  "숨겨진 사랑": "Hidden Love Chinese",
  "낭야방": "Nirvana in Fire",
  "상견니": "Someday or One Day",
  "유성화원": "Meteor Garden 2001",
  "The Gifted": "The Gifted Thailand",
  "Hormones": "Hormones The Series",
  "F4 Thailand": "F4 Thailand Boys Over Flowers"
};

async function loadPosters() {
  const images = [...document.querySelectorAll("[data-poster]")];
  await Promise.all(images.map(async (image) => {
    const title = image.dataset.poster;
    const query = POSTER_QUERY[title] || title;

    try {
      const response = await fetch(
        `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(query)}`
      );
      if (!response.ok) return;
      const show = await response.json();
      const source = show.image && (show.image.original || show.image.medium);
      if (!source || state.view !== "result") return;
      image.addEventListener("load", () => image.classList.add("loaded"), { once: true });
      image.src = source;
    } catch {
      // 네트워크가 없으면 제목이 표시된 포스터 대체 화면을 유지합니다.
    }
  }));
}

function recommend() {
  state.results = DRAMAS.map((item) => {
    let score = 0;
    const reasons = [];
    const answers = state.answers;
    const overlap = (values, tags) =>
      (values || []).filter((value) => tags.includes(value)).length;
    const addReason = (reason) => {
      if (!reasons.includes(reason)) reasons.push(reason);
    };

    if (!answers.country.includes("any")) {
      if (answers.country.includes(item.country)) {
        score += 4;
        addReason(`${COUNTRY_LABEL[item.country]} 작품`);
      } else {
        score -= 2;
      }
    }

    const genreMatches = overlap(answers.genre, item.genres);
    if (genreMatches) {
      score += genreMatches * 4;
      addReason("선호 장르 일치");
    }

    const moodMatches = overlap(answers.mood, item.moods);
    if (moodMatches) {
      score += moodMatches * 3;
      addReason("분위기 맞음");
    }

    if (answers.pace.includes(item.pace)) {
      score += 3;
      addReason("전개 속도 맞음");
    }

    const focusMatches = overlap(answers.focus, item.focus);
    if (focusMatches) {
      score += focusMatches * 3;
      addReason("재미 포인트 일치");
    }

    if (answers.length.includes(item.length)) {
      score += 2;
      addReason("분량 취향 맞음");
    }

    const itemEra = item.year >= 2020
      ? "latest"
      : item.year >= 2010
        ? "modern"
        : "classic";
    if (answers.era.includes(itemEra)) {
      score += 2;
      addReason("선호 시기 일치");
    }

    const youthTitles = ["응답하라 1988", "유성화원", "The Gifted", "Hormones", "F4 Thailand"];
    const worlds = [];
    if (item.genres.some((genre) => ["slice", "crime"].includes(genre))) worlds.push("reality");
    if (item.genres.includes("fantasy")) worlds.push("fantasy");
    if (item.genres.includes("historical")) worlds.push("period");
    if (youthTitles.includes(item.title)) worlds.push("youth");
    if (overlap(answers.world, worlds)) {
      score += 3;
      addReason("선호 세계관 일치");
    }

    const hasRomance = item.genres.includes("romance");
    if (answers.romanceLevel.includes("high") && hasRomance) {
      score += 3;
      addReason("로맨스 취향 맞음");
    }
    if (answers.romanceLevel.includes("low") && !hasRomance) {
      score += 3;
      addReason("비로맨스 취향 맞음");
    }
    if (answers.romanceLevel.includes("balanced")) {
      score += hasRomance && item.genres.length > 1 ? 2 : 1;
    }

    if (
      (answers.watchStyle.includes("binge") && item.length === "short" && item.pace === "fast") ||
      (answers.watchStyle.includes("daily") && item.pace === "medium") ||
      (answers.watchStyle.includes("immerse") && item.length === "long")
    ) {
      score += 3;
      addReason("시청 방식과 잘 맞음");
    }

    return { ...item, score, reasons };
  }).sort((a, b) => b.score - a.score || b.year - a.year).slice(0, 5);
}

function startQuiz() {
  state.view = "quiz";
  state.questionIndex = 0;
  state.answers = {};
  state.results = [];
  render();
}

document.addEventListener("click", (event) => {
  const optionButton = event.target.closest("[data-option]");
  if (optionButton && state.view === "quiz") {
    const question = QUESTIONS[state.questionIndex];
    const value = optionButton.dataset.option;
    const selected = state.answers[question.id] || [];

    if (question.id === "country" && value === "any") {
      state.answers[question.id] = selected.includes("any") ? [] : ["any"];
    } else {
      const withoutAny = selected.filter((item) => item !== "any");
      state.answers[question.id] = withoutAny.includes(value)
        ? withoutAny.filter((item) => item !== value)
        : [...withoutAny, value];
    }
    updateQuizSelection();
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const action = actionButton.dataset.action;
  if (action === "restart") startQuiz();
  if (action === "home") {
    state.view = "home";
    render();
  }
  if (action === "back") {
    if (state.questionIndex === 0) {
      state.view = "home";
      render();
    } else {
      state.questionIndex -= 1;
      renderQuiz(false);
    }
  }
  if (action === "next") {
    const question = QUESTIONS[state.questionIndex];
    if (!state.answers[question.id] || !state.answers[question.id].length) return;
    if (state.questionIndex < QUESTIONS.length - 1) {
      state.questionIndex += 1;
    } else {
      recommend();
      state.view = "result";
    }
    render();
  }
});

render();
