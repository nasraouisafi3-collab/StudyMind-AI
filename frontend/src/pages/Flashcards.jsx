import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Layers } from "lucide-react";

export default function Flashcards() {
  const { id } = useParams();

  const [documents, setDocuments] = useState([]);
  const [document, setDocument] = useState(null);
  const [cards, setCards] = useState([]);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        // Opened from sidebar
        if (!id) {
          const res = await fetch("http://127.0.0.1:8000/library");
          const docs = await res.json();

          setDocuments(docs);
          setLoading(false);
          return;
        }

        // Opened from a document
        const res = await fetch(`http://127.0.0.1:8000/library/${id}`);
        const data = await res.json();

        setDocument(data);
        setCards(data.flashcards || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  function nextCard(knew) {
    if (knew) {
      setKnown((v) => v + 1);
    }

    if (index < cards.length - 1) {
      setIndex((v) => v + 1);
      setFlipped(false);
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    setFinished(false);
  }

  // Loading
  if (loading) {
    return (
      <div className="page-title">
        <h1>🤖 Loading Flashcards...</h1>
      </div>
    );
  }

  // Sidebar page
  if (!id) {
    return (
      <div>
        <div className="page-title">
          <div>
            <h1>AI Flashcards 🗂️</h1>
            <p>Select a document to study.</p>
          </div>
        </div>

        {documents.length === 0 ? (
          <div className="empty-state">
            <h2>No documents uploaded yet.</h2>
          </div>
        ) : (
          <div className="library-grid">
            {documents.map((doc) => (
              <Link
  key={doc.id}
  to={`/flashcards/${doc.id}`}
  className="flashcard-document-card"
>

  <div className="flashcard-document-glow"></div>

  <div className="flashcard-document-icon">
    <Layers size={30} />
  </div>

  <span className="flashcard-document-kicker">
    AI FLASHCARDS
  </span>

  <h3>
    {doc.title ||
      doc.filename?.replace(/\.pdf$/i, "") ||
      "Untitled Document"}
  </h3>

  <p>
    {doc.flashcards?.length || 0} cards ready to study
  </p>

  <span className="flashcard-document-action">
    Start studying →
  </span>

</Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  // No flashcards
  if (cards.length === 0) {
    return (
      <div className="empty-state">
        <h2>No flashcards generated.</h2>

        <Link to="/library" className="primary-btn">
          Go to Library
        </Link>
      </div>
    );
  }

  // Session finished
 if (finished) {
  const recallPercent = cards.length
    ? Math.round((known / cards.length) * 100)
    : 0;

  let completionTitle = "";
  let completionMessage = "";
  let completionEmoji = "";

  if (recallPercent === 100) {
    completionTitle = "Perfect recall!";
    completionMessage =
      "You remembered every card. That's an excellent study session.";
    completionEmoji = "🏆";
  } else if (recallPercent >= 80) {
    completionTitle = "Excellent work!";
    completionMessage =
      "You're building a strong memory of this material.";
    completionEmoji = "🎉";
  } else if (recallPercent >= 60) {
    completionTitle = "Nice progress!";
    completionMessage =
      "You have a solid foundation. Review the cards you missed and keep going.";
    completionEmoji = "💪";
  } else if (recallPercent >= 40) {
    completionTitle = "Keep practicing!";
    completionMessage =
      "You're getting there. Another review will help strengthen your memory.";
    completionEmoji = "📚";
  } else if (recallPercent > 0) {
    completionTitle = "Keep going!";
    completionMessage =
      "Every review helps. Focus on the cards you found difficult and try again.";
    completionEmoji = "🌱";
  } else {
    completionTitle = "Let's try again";
    completionMessage =
      "This was a tough round, but that's exactly what practice is for.";
    completionEmoji = "🔄";
  }

  return (
    <div className="flashcard-complete-page">

      <div className="flashcard-complete">

        <div className="completion-glow"></div>

        <div className="flashcard-complete-icon">
          {completionEmoji}
        </div>

        <span className="flashcard-complete-kicker">
          SESSION COMPLETE
        </span>

        <h1 className="completion-title">
          {completionTitle}
        </h1>

        <p className="flashcard-complete-message">
          {completionMessage}
        </p>

        <div className="completion-score">

          <div
            className="completion-score-ring"
            style={{
              "--score": `${recallPercent}%`
            }}
          >
            <strong>
              {recallPercent}%
            </strong>

            <span>
              recall
            </span>
          </div>

        </div>

        <div className="flashcard-complete-stats">

          <div className="flashcard-stat">
            <strong>{cards.length}</strong>
            <span>Cards reviewed</span>
          </div>

          <div className="flashcard-stat">
            <strong>{known}</strong>
            <span>Cards remembered</span>
          </div>

          <div className="flashcard-stat">
            <strong>
              {cards.length - known}
            </strong>
            <span>Need review</span>
          </div>

        </div>

        <div className="flashcard-complete-actions">

          <button
            className="primary-btn"
            onClick={restart}
          >
            Study Again
          </button>

          <Link
            to="/library"
            className="secondary-btn"
          >
            Back to Library
          </Link>

        </div>

      </div>

    </div>
  );
}

  const card = cards[index];

  return (
    <div>
      <div className="flashcard-progress">

  <div className="flashcard-progress-top">
    <span>Study progress</span>

    <strong>
      {index + 1} / {cards.length}
    </strong>
  </div>

  <div
  className="flashcard-progress-track"
  style={{
    "--card-count": cards.length,
  }}
>

    {cards.map((_, cardIndex) => (
      <span
        key={cardIndex}
        className={
          cardIndex < index
            ? "progress-segment completed"
            : cardIndex === index
              ? "progress-segment current"
              : "progress-segment"
        }
      />
    ))}

  </div>

</div>
      <div className="flashcard-header">

  <div className="flashcard-heading">

    <div className="flashcard-title-row">

      <span className="flashcard-title-icon">
        <Layers size={21} />
      </span>

      <div>

        <span className="flashcard-kicker">
          AI FLASHCARDS
        </span>

        <h1>
          {document.title ||
            document.filename?.replace(/\.pdf$/i, "") ||
            "Untitled Document"}
        </h1>

      </div>

    </div>

    <p>
      Review, flip, and test your memory.
    </p>

  </div>

  <div className="flashcard-progress-info">

    <span>
      Card {index + 1}
    </span>

    <strong>
      / {cards.length}
    </strong>

  </div>

</div>

      <button
        className={`flashcard-scene ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
      >
        <div className="flashcard-inner">
          <div className="flashcard-face flashcard-front">
            <Layers size={35} />

            <h2>{card.front}</h2>

            <p>Click to reveal answer</p>
          </div>

          <div className="flashcard-face flashcard-back">
            <h2>{card.back}</h2>

            <p>Click to flip back</p>
          </div>
        </div>
      </button>

      <div className="flash-actions">
        <button
          className="dont-know"
          onClick={() => nextCard(false)}
        >
          ✕ Don't know
        </button>

        <button
          className="know-btn"
          onClick={() => nextCard(true)}
        >
          ✓ I know
        </button>
      </div>
    </div>
  );
}