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
                className="card"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Layers size={40} />

                <h3>{doc.filename}</h3>

                <p>
                  {doc.flashcards?.length || 0} Flashcards
                </p>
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
    return (
      <div>
        <div className="page-title">
          <h1>Session Complete 🎉</h1>
        </div>

        <div className="card">
          <h2>You reviewed {cards.length} cards</h2>

          <p>You knew {known} cards.</p>

          <button className="primary-btn" onClick={restart}>
            Study Again
          </button>
        </div>
      </div>
    );
  }

  const card = cards[index];

  return (
    <div>
      <div className="page-title">
        <div>
          <h1>AI Flashcards 🗂️</h1>
          <p>{document.filename}</p>
        </div>

        <span className="status-badge">
          Card {index + 1} / {cards.length}
        </span>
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