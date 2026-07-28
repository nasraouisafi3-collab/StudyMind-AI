import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Brain } from "lucide-react";

function parseQuiz(text) {
  if (!text) return [];

  const blocks = text.split("## Question").slice(1);

  return blocks.map((block) => {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const question = lines
      .find((l) => l.startsWith("Question:"))
      ?.replace("Question:", "")
      .trim();

    const options = lines.filter(
      (l) =>
        l.startsWith("A)") ||
        l.startsWith("B)") ||
        l.startsWith("C)") ||
        l.startsWith("D)")
    );

    const answer = lines
      .find((l) => l.startsWith("Correct answer:"))
      ?.replace("Correct answer:", "")
      .trim();

    const correct = options.findIndex((o) => o.startsWith(answer));

    return {
      question,
      options,
      correct,
    };
  });
}

export default function Quiz() {
  const { id } = useParams();

  const [documents, setDocuments] = useState([]);
  const [document, setDocument] = useState(null);
  const [questions, setQuestions] = useState([]);

  const [screen, setScreen] = useState("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        if (!id) {
          const res = await fetch("http://127.0.0.1:8000/library");
          const docs = await res.json();
          setDocuments(docs);
          return;
        }

        const res = await fetch(`http://127.0.0.1:8000/library/${id}`);
        const data = await res.json();

        setDocument(data);

        let parsed = [];

        if (typeof data.quiz === "string") {
          parsed = parseQuiz(data.quiz);
        } else if (Array.isArray(data.quiz)) {
          parsed = data.quiz;
        }

        setQuestions(parsed);
      } catch (err) {
        console.error(err);
      }
    }

    load();
  }, [id]);

  const resultMessage = useMemo(() => {
    if (!questions.length) return "";

    const percent = Math.round((score / questions.length) * 100);

    if (percent >= 80)
      return "Excellent work! You're mastering this topic.";

    if (percent >= 50)
      return "Good effort! Review the missed questions and try again.";

    return "Keep going — practice makes perfect.";
  }, [score, questions]);

  // -----------------------------
  // SIDEBAR PAGE
  // -----------------------------

  if (!id) {
    return (
      <div>
        <div className="page-title">
          <h1>Choose a Quiz</h1>
          <p>Select a document to start its quiz.</p>
        </div>

        <div className="quiz-layout">
          {documents.map((doc) => (
            <div key={doc.id} className="card">
              <h2>{doc.filename}</h2>

              <p className="muted">
                {doc.quiz ? "Quiz Available" : "No Quiz"}
              </p>

              <Link
                className="primary-btn"
                to={`/quiz/${doc.id}`}
              >
                Open Quiz
              </Link>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="empty-state">
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="empty-state">
        <h2>No quiz found.</h2>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  const progress =
    ((currentIndex + (screen === "results" ? 1 : 0)) /
      questions.length) *
    100;

  function startQuiz() {
    setScreen("playing");
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
  }

  function submitAnswer() {
    if (selected === null) return;

    if (selected === currentQuestion.correct) {
      setScore((s) => s + 1);
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
    } else {
      setScreen("results");
    }
  }

  if (screen === "intro") {
    return (
      <div>
        <div className="page-title">
          <h1>AI Quiz Generator 🧠</h1>
        </div>

        <div className="quiz-intro card">
          <Brain size={42} />

          <h2>{document.filename}</h2>

          <p>{questions.length} Questions</p>

          <button
            className="primary-btn"
            onClick={startQuiz}
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (screen === "results") {
    return (
      <div>
        <div className="quiz-results card">
          <div className="score-circle">
            <strong>{score}</strong>
            <span>/ {questions.length}</span>
          </div>

          <h2>{Math.round((score / questions.length) * 100)}%</h2>

          <p>{resultMessage}</p>

          <button
            className="primary-btn"
            onClick={startQuiz}
          >
            Retry
          </button>

          <Link
            className="secondary-btn"
            to="/quiz"
          >
            Back
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-title">
        <h1>{document.filename}</h1>
      </div>

      <div className="quiz-layout">
        <div className="card">
          <p>
            Question {currentIndex + 1} / {questions.length}
          </p>

          <h2>{currentQuestion.question}</h2>

          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`option ${
                selected === index ? "selected" : ""
              }`}
              onClick={() => setSelected(index)}
            >
              {option}
            </button>
          ))}

          <button
            className="primary-btn"
            disabled={selected === null}
            onClick={submitAnswer}
          >
            {currentIndex === questions.length - 1
              ? "Finish Quiz"
              : "Next"}
          </button>
        </div>

        <div className="card">
          <h3>Progress</h3>

          <div className="progress">
            <div style={{ width: `${progress}%` }} />
          </div>

          <p>Score: {score}</p>
        </div>
      </div>
    </div>
  );
}