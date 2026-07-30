export const COUNTRY_LABEL = {
  KR: "한국",
  JP: "일본",
  CN: "중국",
  TW: "대만",
  TH: "태국"
};

/** @type {Array<{
 *  id: string
 *  title: string
 *  country: keyof typeof COUNTRY_LABEL
 *  year: number
 *  episodes: number
 *  blurb: string
 *  tags: {
 *    genres: string[]
 *    moods: string[]
 *    pace: string
 *    focus: string[]
 *    length: string
 *  }
 * }>} */
export const DRAMAS = [
  {
    id: "reply-1988",
    title: "응답하라 1988",
    country: "KR",
    year: 2015,
    episodes: 20,
    blurb:
      "쌍문동 골목의 따뜻한 이웃과 가족 이야기. 일상 속 유머와 진한 정이 오래 남습니다.",
    tags: {
      genres: ["slice", "comedy", "romance"],
      moods: ["warm", "emotional"],
      pace: "slow",
      focus: ["character", "emotion"],
      length: "medium"
    }
  },
  {
    id: "queen-of-tears",
    title: "눈물의 여왕",
    country: "KR",
    year: 2024,
    episodes: 16,
    blurb:
      "재벌가 부부의 위기와 재회. 로맨스와 코미디가 빠른 호흡으로 이어집니다.",
    tags: {
      genres: ["romance", "comedy"],
      moods: ["emotional", "light"],
      pace: "fast",
      focus: ["romance", "emotion"],
      length: "short"
    }
  },
  {
    id: "when-life-gives-you-tangerines",
    title: "폭싹 속았수다",
    country: "KR",
    year: 2025,
    episodes: 16,
    blurb:
      "제주를 배경으로 한 생애 서사. 사투리와 시대감이 살아 있는 진한 가족 드라마.",
    tags: {
      genres: ["slice", "romance"],
      moods: ["warm", "emotional"],
      pace: "slow",
      focus: ["character", "emotion"],
      length: "short"
    }
  },
  {
    id: "signal",
    title: "시그널",
    country: "KR",
    year: 2016,
    episodes: 16,
    blurb:
      "과거와 현재를 잇는 무전으로 미제를 추적하는 형사물. 긴장감과 메시지가 강렬합니다.",
    tags: {
      genres: ["thriller", "crime"],
      moods: ["tense", "dark"],
      pace: "medium",
      focus: ["plot", "mystery"],
      length: "short"
    }
  },
  {
    id: "goblin",
    title: "쓸쓸하고 찬란하神 — 도깨비",
    country: "KR",
    year: 2016,
    episodes: 16,
    blurb:
      "불멸의 도깨비와 인간 신부의 판타지 로맨스. 영상미와 감정선이 돋보입니다.",
    tags: {
      genres: ["fantasy", "romance"],
      moods: ["emotional", "warm"],
      pace: "medium",
      focus: ["romance", "emotion"],
      length: "short"
    }
  },
  {
    id: "my-mister",
    title: "나의 아저씨",
    country: "KR",
    year: 2018,
    episodes: 16,
    blurb:
      "상처 입은 두 사람의 조용한 연대. 느리지만 깊이 있는 인물 드라마의 정석.",
    tags: {
      genres: ["slice"],
      moods: ["emotional", "dark"],
      pace: "slow",
      focus: ["character", "emotion"],
      length: "short"
    }
  },
  {
    id: "flower-of-evil",
    title: "악의 꽃",
    country: "KR",
    year: 2020,
    episodes: 16,
    blurb:
      "완벽한 남편의 비밀이 드러나는 서스펜스. 반전과 감정선이 동시에 달려갑니다.",
    tags: {
      genres: ["thriller", "romance", "crime"],
      moods: ["tense", "dark"],
      pace: "fast",
      focus: ["plot", "mystery"],
      length: "short"
    }
  },
  {
    id: "mr-sunshine",
    title: "미스터 션샤인",
    country: "KR",
    year: 2018,
    episodes: 24,
    blurb:
      "구한말 배경의 대하드라마. 애국·로맨스·운명의 교차가 장대한 스케일로 펼쳐집니다.",
    tags: {
      genres: ["historical", "romance"],
      moods: ["emotional", "tense"],
      pace: "medium",
      focus: ["plot", "romance"],
      length: "medium"
    }
  },
  {
    id: "midnight-diner",
    title: "심야식당",
    country: "JP",
    year: 2009,
    episodes: 10,
    blurb:
      "골목 식당을 찾는 손님들의 짧은 인생 이야기. 느긋하고 따뜻한 힐링 드라마.",
    tags: {
      genres: ["slice"],
      moods: ["warm", "light"],
      pace: "slow",
      focus: ["character", "emotion"],
      length: "short"
    }
  },
  {
    id: "quiet-don",
    title: "조용한 돈 · Quiet Don",
    country: "JP",
    year: 2023,
    episodes: 8,
    blurb:
      "섬세한 감정선과 여운 있는 전개. 빠른 자극보다 인물의 내면을 따라가는 작품.",
    tags: {
      genres: ["slice", "romance"],
      moods: ["emotional", "warm"],
      pace: "slow",
      focus: ["character", "emotion"],
      length: "short"
    }
  },
  {
    id: "alice-in-borderland",
    title: "경계의 아리스",
    country: "JP",
    year: 2020,
    episodes: 8,
    blurb:
      "생존 게임이 펼쳐지는 도쿄. 스피디한 전개와 스릴이 압도적입니다.",
    tags: {
      genres: ["thriller", "fantasy"],
      moods: ["tense", "dark"],
      pace: "fast",
      focus: ["plot", "mystery"],
      length: "short"
    }
  },
  {
    id: "first-love",
    title: "First Love 初恋",
    country: "JP",
    year: 2022,
    episodes: 9,
    blurb:
      "청춘과 성인의 사랑을 교차하는 로맨스. 잔잔한 음악과 감성이 인상적입니다.",
    tags: {
      genres: ["romance", "slice"],
      moods: ["emotional", "warm"],
      pace: "slow",
      focus: ["romance", "emotion"],
      length: "short"
    }
  },
  {
    id: "the-untamed",
    title: "진情령 · The Untamed",
    country: "CN",
    year: 2019,
    episodes: 50,
    blurb:
      "선협 세계관의 우정과 정의. 화려한 액션과 깊은 케미가 긴 호흡으로 이어집니다.",
    tags: {
      genres: ["fantasy", "historical"],
      moods: ["warm", "tense"],
      pace: "medium",
      focus: ["character", "plot"],
      length: "long"
    }
  },
  {
    id: "hidden-love",
    title: "숨겨진 사랑",
    country: "CN",
    year: 2023,
    episodes: 25,
    blurb:
      "성장과 함께 피어나는 청춘 로맨스. 달달한 케미와 밝은 분위기가 매력입니다.",
    tags: {
      genres: ["romance", "comedy"],
      moods: ["light", "warm"],
      pace: "medium",
      focus: ["romance", "emotion"],
      length: "medium"
    }
  },
  {
    id: "nirvana-in-fire",
    title: "낭야방",
    country: "CN",
    year: 2015,
    episodes: 54,
    blurb:
      "정치 모략과 복수가 얽힌 고전 명작. 치밀한 플롯을 좋아한다면 필수 시청.",
    tags: {
      genres: ["historical", "thriller"],
      moods: ["tense", "dark"],
      pace: "medium",
      focus: ["plot", "mystery"],
      length: "long"
    }
  },
  {
    id: "love-between-fairy",
    title: "창란전 · 사선인연",
    country: "CN",
    year: 2022,
    episodes: 36,
    blurb:
      "선계 판타지 로맨스. 비주얼과 감정선이 풍성하고 회차가 넉넉합니다.",
    tags: {
      genres: ["fantasy", "romance"],
      moods: ["emotional", "light"],
      pace: "medium",
      focus: ["romance", "emotion"],
      length: "long"
    }
  },
  {
    id: "someday-or-one-day",
    title: "상견니",
    country: "TW",
    year: 2019,
    episodes: 13,
    blurb:
      "시간과 운명을 오가는 대만 판타지 로맨스. 반전과 여운이 강한 작품.",
    tags: {
      genres: ["romance", "fantasy", "thriller"],
      moods: ["emotional", "tense"],
      pace: "medium",
      focus: ["plot", "romance"],
      length: "short"
    }
  },
  {
    id: "meteor-garden",
    title: "유성화원",
    country: "TW",
    year: 2001,
    episodes: 19,
    blurb:
      "클래식 학원 로맨스의 원조 감성. 가볍고 달달한 케미를 원할 때.",
    tags: {
      genres: ["romance", "comedy"],
      moods: ["light", "warm"],
      pace: "fast",
      focus: ["romance", "emotion"],
      length: "medium"
    }
  },
  {
    id: "the-world-between-us",
    title: "우리와 악의 거리",
    country: "TW",
    year: 2019,
    episodes: 10,
    blurb:
      "사건 이후의 사회와 인간을 다룬 리얼 드라마. 묵직하고 생각할 거리가 많습니다.",
    tags: {
      genres: ["crime", "slice"],
      moods: ["dark", "tense"],
      pace: "medium",
      focus: ["character", "plot"],
      length: "short"
    }
  },
  {
    id: "i-told-sunset",
    title: "너는 아직 사랑을 모른다",
    country: "TW",
    year: 2018,
    episodes: 1,
    blurb:
      "여름 바다와 청춘의 흔들림. 영화에 가까운 짧은 호흡의 감성작.",
    tags: {
      genres: ["romance", "slice"],
      moods: ["emotional", "warm"],
      pace: "slow",
      focus: ["character", "emotion"],
      length: "short"
    }
  },
  {
    id: "the-gifted",
    title: "The Gifted",
    country: "TH",
    year: 2018,
    episodes: 13,
    blurb:
      "특수 능력을 둘러싼 학교와 음모. 미스터리와 성장이 맞물린 태국 드라마.",
    tags: {
      genres: ["fantasy", "thriller"],
      moods: ["tense", "dark"],
      pace: "fast",
      focus: ["plot", "mystery"],
      length: "short"
    }
  },
  {
    id: "hormones",
    title: "Hormones",
    country: "TH",
    year: 2013,
    episodes: 13,
    blurb:
      "십대의 우정·사랑·갈등을 솔직하게 그린 청춘물. 리얼한 감정선이 강점.",
    tags: {
      genres: ["slice", "romance"],
      moods: ["emotional", "light"],
      pace: "medium",
      focus: ["character", "emotion"],
      length: "short"
    }
  },
  {
    id: "f4-thailand",
    title: "F4 Thailand: Boys Over Flowers",
    country: "TH",
    year: 2021,
    episodes: 16,
    blurb:
      "화려한 학원 로맨스 리메이크. 달달하고 가벼운 시청감을 원한다면.",
    tags: {
      genres: ["romance", "comedy"],
      moods: ["light", "warm"],
      pace: "fast",
      focus: ["romance", "emotion"],
      length: "short"
    }
  },
  {
    id: "not-me",
    title: "Not Me",
    country: "TH",
    year: 2021,
    episodes: 14,
    blurb:
      "쌍둥이·사회 정의·액션이 섞인 스릴러. 빠른 전개와 케미가 돋보입니다.",
    tags: {
      genres: ["thriller", "crime"],
      moods: ["tense", "dark"],
      pace: "fast",
      focus: ["plot", "character"],
      length: "short"
    }
  }
];

export const QUESTIONS = [
  {
    id: "country",
    title: "어느 나라 드라마가 끌리나요?",
    subtitle: "하나만 고르거나, 상관없다면 전체를 선택하세요.",
    options: [
      { value: "any", label: "상관없어요", hint: "아시아 전반" },
      { value: "KR", label: "한국", hint: "K-드라마" },
      { value: "JP", label: "일본", hint: "일드" },
      { value: "CN", label: "중국", hint: "중드·선협" },
      { value: "TW", label: "대만", hint: "대만 드라마" },
      { value: "TH", label: "태국", hint: "태국 드라마" }
    ]
  },
  {
    id: "genre",
    title: "지금 가장 보고 싶은 장르는?",
    subtitle: "취향의 중심이 되는 장르를 골라 주세요.",
    options: [
      { value: "romance", label: "로맨스", hint: "설렘 · 케미" },
      { value: "thriller", label: "스릴러", hint: "긴장 · 반전" },
      { value: "comedy", label: "코미디", hint: "유쾌 · 힐링" },
      { value: "fantasy", label: "판타지", hint: "이세계 · 능력" },
      { value: "historical", label: "사극·시대", hint: "역사 · 장엄" },
      { value: "slice", label: "일상·휴먼", hint: "잔잔 · 공감" },
      { value: "crime", label: "범죄·미스터리", hint: "추적 · 수수께끼" }
    ]
  },
  {
    id: "mood",
    title: "선호하는 분위기는?",
    subtitle: "시청 후 남기고 싶은 기분에 가까운 쪽을 고르세요.",
    options: [
      { value: "warm", label: "따뜻함", hint: "정 · 위로" },
      { value: "light", label: "가벼움", hint: "밝고 산뜻" },
      { value: "emotional", label: "진한 감동", hint: "울림 · 여운" },
      { value: "tense", label: "긴장감", hint: "손에 땀" },
      { value: "dark", label: "어두운 톤", hint: "무게감 · 리얼" }
    ]
  },
  {
    id: "pace",
    title: "전개 속도는 어느 쪽이 좋나요?",
    subtitle: "주말 몰아보기인지, 천천히 여유인지에 맞춰 보세요.",
    options: [
      { value: "slow", label: "느긋하게", hint: "분위기 · 여백" },
      { value: "medium", label: "적당하게", hint: "균형 잡힌 호흡" },
      { value: "fast", label: "빠르게", hint: "매회 사건 · 훅" }
    ]
  },
  {
    id: "focus",
    title: "무엇에 더 끌리나요?",
    subtitle: "드라마를 볼 때 가장 중요한 재미 포인트를 고르세요.",
    options: [
      { value: "romance", label: "연애·케미", hint: "두 사람의 관계" },
      { value: "plot", label: "스토리·구성", hint: "탄탄한 플롯" },
      { value: "character", label: "인물·연기", hint: "캐릭터 몰입" },
      { value: "mystery", label: "미스터리", hint: "수수께끼 풀기" },
      { value: "emotion", label: "감정·메시지", hint: "여운과 울림" }
    ]
  },
  {
    id: "length",
    title: "선호하는 분량은?",
    subtitle: "시간 여유에 맞는 회차 감을 골라 주세요.",
    options: [
      { value: "short", label: "짧게 (≈16회 이하)", hint: "주말 정주행" },
      { value: "medium", label: "보통 (17–30회)", hint: "여유 있게" },
      { value: "long", label: "길게 (30회+)", hint: "세계관에 푹" }
    ]
  }
];

/**
 * @param {Record<string, string>} answers
 * @returns {Array<typeof DRAMAS[number] & { score: number; matchReasons: string[] }>}
 */
export function recommendDramas(answers) {
  const scored = DRAMAS.map((drama) => {
    let score = 0;
    const matchReasons = [];

    if (answers.country && answers.country !== "any") {
      if (drama.country === answers.country) {
        score += 4;
        matchReasons.push(`${COUNTRY_LABEL[drama.country]} 작품`);
      } else {
        score -= 2;
      }
    }

    if (answers.genre && drama.tags.genres.includes(answers.genre)) {
      score += 5;
      matchReasons.push("장르 일치");
    }

    if (answers.mood && drama.tags.moods.includes(answers.mood)) {
      score += 3;
      matchReasons.push("분위기 맞음");
    }

    if (answers.pace) {
      if (drama.tags.pace === answers.pace) {
        score += 3;
        matchReasons.push("전개 속도 맞음");
      } else if (
        (answers.pace === "medium" && drama.tags.pace !== "medium") ||
        (drama.tags.pace === "medium" && answers.pace !== "medium")
      ) {
        score += 1;
      }
    }

    if (answers.focus && drama.tags.focus.includes(answers.focus)) {
      score += 3;
      matchReasons.push("재미 포인트 일치");
    }

    if (answers.length) {
      if (drama.tags.length === answers.length) {
        score += 2;
        matchReasons.push("분량 취향 맞음");
      } else if (
        Math.abs(
          ["short", "medium", "long"].indexOf(drama.tags.length) -
            ["short", "medium", "long"].indexOf(answers.length)
        ) === 1
      ) {
        score += 1;
      }
    }

    return { ...drama, score, matchReasons };
  });

  return scored
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score - a.score || b.year - a.year)
    .slice(0, 5);
}
