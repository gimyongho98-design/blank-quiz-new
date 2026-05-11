import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [questionText, setQuestionText] = useState("");
  const [answerText, setAnswerText] = useState("");
  const [questions, setQuestions] = useState(() => {
    const saved = localStorage.getItem("blankQuizQuestions");
    return saved ? JSON.parse(saved) : [];
  });
  const [userAnswers, setUserAnswers] = useState({});
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    localStorage.setItem("blankQuizQuestions", JSON.stringify(questions));
  }, [questions]);

  const addQuestion = () => {
    if (questionText.trim() === "" || answerText.trim() === "") {
      alert("문제와 정답을 모두 입력하세요.");
      return;
    }

    const newQuestion = {
      id: Date.now(),
      question: questionText,
      answers: answerText
        .split(",")
        .map((answer) => answer.trim())
        .filter((answer) => answer !== ""),
    };

    setQuestions([...questions, newQuestion]);
    setQuestionText("");
    setAnswerText("");
  };

  const deleteQuestion = (id) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const deleteAllQuestions = () => {
    if (window.confirm("저장된 모든 문제를 삭제할까요?")) {
      setQuestions([]);
      setUserAnswers({});
    }
  };

  const changeUserAnswer = (questionId, index, value) => {
    setUserAnswers({
      ...userAnswers,
      [`${questionId}-${index}`]: value,
    });
  };

  const resetSolve = () => {
    setUserAnswers({});
    setShowAnswers(false);
  };

  let total = 0;
  let correct = 0;

  questions.forEach((q) => {
    q.answers.forEach((answer, index) => {
      total++;
      const userAnswer = userAnswers[`${q.id}-${index}`] || "";

      if (userAnswer.trim() === answer) {
        correct++;
      }
    });
  });

  return (
    <div className="container">
      <h1>빈칸문제 저장형 앱</h1>

      <div className="box">
        <h2>1. 문제 만들기</h2>

        <label>문제</label>
        <textarea
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          placeholder="예: 보간법에는 ____보간법, ____보간법, ____보간법이 있다."
        />

        <label>정답</label>
        <input
          value={answerText}
          onChange={(e) => setAnswerText(e.target.value)}
          placeholder="예: 선형, 곡선, 곡면"
        />

        <button onClick={addQuestion}>문제 저장하기</button>
      </div>

      <div className="score">
        저장된 문제: {questions.length}개 / 채점 결과: {correct} / {total}
      </div>

      <button onClick={() => setShowAnswers(!showAnswers)}>
        {showAnswers ? "정답 숨기기" : "정답 보기"}
      </button>

      <button className="gray-button" onClick={resetSolve}>
        다시 풀기
      </button>

      <button className="delete-button" onClick={deleteAllQuestions}>
        전체 문제 삭제
      </button>

      <div className="box">
        <h2>2. 저장된 문제 풀기</h2>

        {questions.length === 0 && (
          <p className="empty">아직 저장된 문제가 없습니다.</p>
        )}

        {questions.map((q, qIndex) => (
          <div className="question" key={q.id}>
            <h3>문제 {qIndex + 1}</h3>

            <p className="quiz">{q.question}</p>

            {q.answers.map((answer, aIndex) => {
              const key = `${q.id}-${aIndex}`;
              const userValue = userAnswers[key] || "";
              const isCorrect = userValue.trim() === answer;

              return (
                <div className="answer-row" key={key}>
                  <label>빈칸 {aIndex + 1}</label>

                  <input
                    value={userValue}
                    onChange={(e) =>
                      changeUserAnswer(q.id, aIndex, e.target.value)
                    }
                    placeholder="정답 입력"
                  />

                  {userValue !== "" && (
                    <span className={isCorrect ? "correct" : "wrong"}>
                      {isCorrect ? "정답" : "오답"}
                    </span>
                  )}

                  {showAnswers && <p className="answer">정답: {answer}</p>}
                </div>
              );
            })}

            <button
              className="delete-button"
              onClick={() => deleteQuestion(q.id)}
            >
              문제 삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;