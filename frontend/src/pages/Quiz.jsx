import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Brain, Trash2 } from "lucide-react";

/* =========================================================
   QUIZ PARSER
========================================================= */

function parseQuiz(text) {
  if (!text || typeof text !== "string") {
    return [];
  }

  const blocks = text
    .split("## Question")
    .slice(1);

  const parsedQuestions = blocks
    .map((block) => {
      const lines = block
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      const question = lines
        .find((line) =>
          line.startsWith("Question:")
        )
        ?.replace("Question:", "")
        .trim();

      const options = ["A)", "B)", "C)", "D)"]
        .map((prefix) =>
          lines.find((line) =>
            line.startsWith(prefix)
          )
        )
        .filter(Boolean);

      const answer = lines
        .find((line) =>
          line.startsWith("Correct answer:")
        )
        ?.replace("Correct answer:", "")
        .trim()
        .toUpperCase();

      const correctLetter = answer?.charAt(0);

      const correct = [
        "A",
        "B",
        "C",
        "D",
      ].indexOf(correctLetter);

      if (!question) {
        return null;
      }

      if (options.length !== 4) {
        return null;
      }

      if (correct < 0 || correct > 3) {
        return null;
      }

      return {
        question,
        options,
        correct,
      };
    })
    .filter(Boolean);

  return parsedQuestions;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [document, setDocument] = useState(null);
  const [questions, setQuestions] = useState([]);

  const [screen, setScreen] = useState("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  /* =======================================================
     DELETE DOCUMENT
  ======================================================= */

  async function deleteDocument(documentId) {
    const confirmed = window.confirm(
      "Delete this document?\n\nThis will also remove its quiz and flashcards."
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/library/${documentId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => null);

        throw new Error(
          errorData?.detail ||
            "Failed to delete document"
        );
      }

      setDocuments((currentDocuments) =>
        currentDocuments.filter(
          (doc) => doc.id !== documentId
        )
      );

      if (id === documentId) {
        navigate("/quiz");
      }
    } catch (error) {
      console.error("Delete error:", error);

      window.alert(
        error.message ||
          "Failed to delete the document."
      );
    }
  }

  /* =======================================================
     LOAD QUIZ / DOCUMENTS
  ======================================================= */

  useEffect(() => {
    async function load() {
      try {
        if (!id) {
          const res = await fetch(
            "http://127.0.0.1:8000/library"
          );

          const docs = await res.json();

          setDocuments(
            Array.isArray(docs) ? docs : []
          );

          return;
        }

        const res = await fetch(
          `http://127.0.0.1:8000/library/${id}`
        );

        const data = await res.json();

        if (data?.error) {
          navigate("/quiz");
          return;
        }

        setDocument(data);

        let parsed = [];

        if (typeof data.quiz === "string") {
          parsed = parseQuiz(data.quiz);
        } else if (Array.isArray(data.quiz)) {
          parsed = data.quiz.filter(
            (question) =>
              question &&
              question.question &&
              Array.isArray(question.options) &&
              question.options.length === 4 &&
              typeof question.correct === "number"
          );
        }

        setQuestions(parsed);
      } catch (err) {
        console.error(
          "Quiz loading error:",
          err
        );
      }
    }

    load();
  }, [id, navigate]);

  /* =======================================================
     RESULT MESSAGE
  ======================================================= */

  const resultMessage = useMemo(() => {
    if (!questions.length) {
      return "";
    }

    const percent = Math.round(
      (score / questions.length) * 100
    );

    if (percent >= 80) {
      return "Excellent work! You're mastering this topic.";
    }

    if (percent >= 50) {
      return "Good effort! Review the missed questions and try again.";
    }

    return "Keep going — practice makes perfect.";
  }, [score, questions]);

  /* =======================================================
     QUIZ TITLE
  ======================================================= */

  function getDocumentTitle(doc) {
    if (!doc) {
      return "Untitled Document";
    }

    return (
      doc.title ||
      doc.filename?.replace(
        /\.pdf$/i,
        ""
      ) ||
      "Untitled Document"
    );
  }

  /* =======================================================
     QUIZ SELECTION
  ======================================================= */

  if (!id) {
    return (
      <div>
        <div className="page-title">
          <h1>Choose a Quiz</h1>

          <p>
            Select a document to test your knowledge.
          </p>
        </div>

        <div className="quiz-layout">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="quiz-document-card"
            >
              <h2>
                {getDocumentTitle(doc)}
              </h2>

              <p className="quiz-card-status">
                {doc.quiz
                  ? "Ready to test your knowledge"
                  : "Quiz not available"}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <Link
                  className="primary-btn"
                  to={`/quiz/${doc.id}`}
                >
                  Open Quiz
                </Link>

                <button
                  type="button"
                  className="quiz-delete-btn"
                  title="Delete document"
                  aria-label="Delete document"
                  onClick={() =>
                    deleteDocument(doc.id)
                  }
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* =======================================================
     LOADING
  ======================================================= */

  if (!document) {
    return (
      <div className="empty-state">
        <h2>Loading...</h2>
      </div>
    );
  }

  /* =======================================================
     EMPTY / INVALID QUIZ
  ======================================================= */

  if (!questions.length) {
    return (
      <div className="empty-state">
        <h2>No valid quiz found.</h2>

        <p>
          This document does not contain a valid quiz yet.
        </p>

        <Link
          className="primary-btn"
          to="/quiz"
        >
          Back to Quizzes
        </Link>
      </div>
    );
  }

  const currentQuestion =
    questions[currentIndex];

  const progress =
    (
      (currentIndex +
        (screen === "results" ? 1 : 0)) /
      questions.length
    ) * 100;

  /* =======================================================
     START QUIZ
  ======================================================= */

  function startQuiz() {
    setScreen("playing");
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
  }

  /* =======================================================
     SUBMIT ANSWER
  ======================================================= */

  function submitAnswer() {
    if (selected === null) {
      return;
    }

    if (
      selected ===
      currentQuestion.correct
    ) {
      setScore(
        (currentScore) =>
          currentScore + 1
      );
    }

    if (
      currentIndex <
      questions.length - 1
    ) {
      setCurrentIndex(
        (index) => index + 1
      );

      setSelected(null);
    } else {
      setScreen("results");
    }
  }

  /* =======================================================
     INTRO
  ======================================================= */

  if (screen === "intro") {
    return (
      <div>
        <div className="page-title">
          <h1>
            AI Quiz Generator 🧠
          </h1>
        </div>

        <div className="quiz-intro card">
          <Brain size={42} />

          <span className="quiz-ai-badge">
            ✦ AI GENERATED
          </span>

          <h2>
            {getDocumentTitle(document)}
          </h2>

          <p>
            {questions.length} Questions
          </p>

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

  /* =======================================================
     RESULTS
  ======================================================= */

  if (screen === "results") {
    return (
      <div>
        <div className="quiz-results card">
          <div className="score-circle">
            <strong>{score}</strong>

            <span>
              / {questions.length}
            </span>
          </div>

          <h2>
            {Math.round(
              (score / questions.length) *
                100
            )}
            %
          </h2>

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

  /* =======================================================
     PLAYING
  ======================================================= */

  return (
    <div>
      <div className="page-title">
        <h1>
          {getDocumentTitle(document)}
        </h1>
      </div>

      <div className="quiz-layout">

        <div className="card quiz-question-card">

          <div className="quiz-question-top">
            <span className="quiz-question-number">
              Question {currentIndex + 1}
            </span>

            <span className="quiz-question-total">
              {questions.length} Questions
            </span>
          </div>

          <div className="quiz-question-progress">
            <div
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <h2 className="quiz-question-title">
            {currentQuestion.question}
          </h2>

          <div className="quiz-options">
            {currentQuestion.options.map(
              (option, index) => (
                <button
                  key={index}
                  className={`option ${
                    selected === index
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    setSelected(index)
                  }
                >
                  {option}
                </button>
              )
            )}
          </div>

          <button
            className="primary-btn"
            disabled={selected === null}
            onClick={submitAnswer}
          >
            {currentIndex ===
            questions.length - 1
              ? "Finish Quiz"
              : "Next"}
          </button>
        </div>

        <div className="card quiz-progress-card">
          <h3>Progress</h3>

          <div className="progress">
            <div
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <p>
            Question {currentIndex + 1} of{" "}
            {questions.length}
          </p>

          <p>
            Score: {score}
          </p>
        </div>

      </div>
    </div>
  );
}