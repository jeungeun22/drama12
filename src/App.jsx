import { useEffect, useMemo, useState } from "react";
import {
  COUNTRY_LABEL,
  QUESTIONS,
  recommendDramas
} from "./dramas";

const STEPS = {
  home: "home",
  quiz: "quiz",
  result: "result"
};

export default function App() {
  const [step, setStep] = useState(STEPS.home);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState([]);
  const [reveal, setReveal] = useState(false);

  const question = QUESTIONS[questionIndex];
  const progress = ((questionIndex + 1) / QUESTIONS.length) * 100;
  const selected = answers[question?.id];

  const topMatch = results[0];
  const rest = results.slice(1);

  const answerSummary = useMemo(() => {
    return QUESTIONS.map((q) => {
      const value = answers[q.id];
      const option = q.options.find((o) => o.value === value);
      return { id: q.id, label: option?.label ?? "" };
    }).filter((item) => item.label);
  }, [answers]);

  useEffect(() => {
    if (step !== STEPS.result) return;
    const id = requestAnimationFrame(() => setReveal(true));
    return () => cancelAnimationFrame(id);
  }, [step]);

  const startQuiz = () => {
    setAnswers({});
    setQuestionIndex(0);
    setResults([]);
    setReveal(false);
    setStep(STEPS.quiz);
  };

  const selectOption = (value) => {
    if (!question) return;
    setAnswers((current) => ({ ...current, [question.id]: value }));
  };

  const goNext = () => {
    if (!selected) return;

    if (questionIndex < QUESTIONS.length - 1) {
      setQuestionIndex((i) => i + 1);
      return;
    }

    const matched = recommendDramas({ ...answers, [question.id]: selected });
    setResults(matched);
    setReveal(false);
    setStep(STEPS.result);
  };

  const goBack = () => {
    if (questionIndex === 0) {
      setStep(STEPS.home);
      return;
    }
    setQuestionIndex((i) => i - 1);
  };

  return (
    <div className={`app view-${step}`}>
      <header className="nav">
        <div className="nav-inner">
          <button
            type="button"
            className="nav-brand"
            onClick={() => setStep(STEPS.home)}
          >
            드라마로그
          </button>
          {step === STEPS.quiz && (
            <p className="nav-progress">
              {questionIndex + 1} / {QUESTIONS.length}
            </p>
          )}
          {step === STEPS.result && (
            <button type="button" className="nav-link-btn" onClick={startQuiz}>
              다시 하기
            </button>
          )}
        </div>
      </header>

      {step === STEPS.home && (
        <section className="hero" id="top">
          <div className="hero-media" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=80"
              alt=""
            />
            <div className="hero-veil" />
          </div>
          <div className="hero-copy">
            <p className="brand-mark">드라마로그</p>
            <h1>여섯 가지 질문으로, 당신 취향의 아시아 드라마</h1>
            <p className="lede">
              국가·장르·분위기·호흡을 고르면 맞는 작품을 골라 드립니다.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-primary" onClick={startQuiz}>
                취향 설문 시작
              </button>
            </div>
          </div>
        </section>
      )}

      {step === STEPS.quiz && question && (
        <main className="quiz-main">
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <section
            className="quiz-panel"
            key={question.id}
            aria-labelledby="quiz-title"
          >
            <p className="quiz-step">질문 {questionIndex + 1}</p>
            <h1 id="quiz-title">{question.title}</h1>
            <p className="quiz-sub">{question.subtitle}</p>

            <div className="option-grid" role="radiogroup" aria-label={question.title}>
              {question.options.map((option) => {
                const isActive = selected === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    className={`option${isActive ? " active" : ""}`}
                    onClick={() => selectOption(option.value)}
                  >
                    <span className="option-label">{option.label}</span>
                    <span className="option-hint">{option.hint}</span>
                  </button>
                );
              })}
            </div>

            <div className="quiz-nav">
              <button type="button" className="btn-text" onClick={goBack}>
                {questionIndex === 0 ? "홈으로" : "이전"}
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={!selected}
                onClick={goNext}
              >
                {questionIndex === QUESTIONS.length - 1 ? "추천 받기" : "다음"}
              </button>
            </div>
          </section>
        </main>
      )}

      {step === STEPS.result && (
        <main className={`result-main${reveal ? " reveal" : ""}`}>
          <section className="result-intro">
            <p className="eyebrow">추천 결과</p>
            <h1>
              {results.length > 0
                ? "당신 취향에 맞는 아시아 드라마"
                : "조건에 맞는 작품이 부족해요"}
            </h1>
            <p className="lede-result">
              {results.length > 0
                ? "설문 답변을 바탕으로 점수가 높은 작품부터 골랐습니다."
                : "다른 조합으로 다시 설문을 진행해 보세요."}
            </p>

            {answerSummary.length > 0 && (
              <ul className="answer-chips" aria-label="선택한 취향">
                {answerSummary.map((item) => (
                  <li key={item.id}>{item.label}</li>
                ))}
              </ul>
            )}
          </section>

          {topMatch && (
            <section className="top-pick" aria-label="1순위 추천">
              <p className="rank-label">Best Match</p>
              <h2>{topMatch.title}</h2>
              <p className="drama-meta">
                <span>{COUNTRY_LABEL[topMatch.country]}</span>
                <span aria-hidden="true">·</span>
                <span>{topMatch.year}</span>
                <span aria-hidden="true">·</span>
                <span>{topMatch.episodes}화</span>
              </p>
              <p className="drama-blurb">{topMatch.blurb}</p>
              {topMatch.matchReasons.length > 0 && (
                <ul className="reason-list">
                  {topMatch.matchReasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {rest.length > 0 && (
            <section className="more-picks" aria-label="추가 추천">
              <h3>함께 보면 좋은 작품</h3>
              <ol className="pick-list">
                {rest.map((drama, index) => (
                  <li key={drama.id} className="pick-item">
                    <span className="pick-rank">{index + 2}</span>
                    <div className="pick-body">
                      <h4>{drama.title}</h4>
                      <p className="drama-meta">
                        <span>{COUNTRY_LABEL[drama.country]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{drama.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{drama.episodes}화</span>
                      </p>
                      <p className="drama-blurb">{drama.blurb}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <div className="result-actions">
            <button type="button" className="btn-primary" onClick={startQuiz}>
              설문 다시 하기
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setStep(STEPS.home)}
            >
              홈으로
            </button>
          </div>
        </main>
      )}

      <footer className="site-footer">
        <p>드라마로그 — 설문으로 찾는 아시아 드라마 추천</p>
      </footer>
    </div>
  );
}
