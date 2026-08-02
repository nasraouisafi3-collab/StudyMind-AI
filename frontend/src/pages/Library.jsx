import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Brain,
  Layers,
  MessageSquare,
  Search
} from "lucide-react";

import "../styles/library.css";

export default function Library() {

  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    async function loadDocuments() {

      try {

        const response = await fetch(
          "http://127.0.0.1:8000/library"
        );

        const data = await response.json();

        setDocuments(data);

      } catch (error) {

        console.log(
          "Library error:",
          error
        );

      }

    }

    loadDocuments();

  }, []);

  const filteredDocuments = documents.filter(doc =>
    (doc.filename || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <div className="library-page">

      <h1 className="library-title">
        📚 Library
      </h1>

      <p className="library-subtitle">
        Your AI-powered study documents.
      </p>

      <div className="library-search-box">

        <Search size={22} />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search documents..."
        />

      </div>

      <div className="library-grid">

        {filteredDocuments.map((doc) => (

          <div
            key={doc.id}
            className="document-card"
          >

            <div className="document-top">

              <div className="document-icon">
                <FileText size={38} />
              </div>

              <span className="pdf-badge">
                PDF
              </span>

            </div>

            <h2 className="document-title">
              {doc.filename
                ? doc.filename.replace(".pdf", "")
                : "Untitled Document"}
            </h2>

            <p className="document-description">
              AI analyzed learning document
            </p>

            <div className="document-actions">

              <button
                className="library-btn open-btn"
                onClick={() =>
                  navigate(`/document/${doc.id}`)
                }
              >
                Open
              </button>

              <button
                className="library-btn ai-btn"
                onClick={() =>
                  navigate(`/quiz/${doc.id}`)
                }
              >
                <Brain size={20} />
              </button>

              <button
                className="library-btn ai-btn"
                onClick={() =>
                  navigate(`/flashcards/${doc.id}`)
                }
              >
                <Layers size={20} />
              </button>

              <button
                className="library-btn ai-btn"
                onClick={() =>
                  navigate(`/ai-tutor/${doc.id}`)
                }
              >
                <MessageSquare size={20} />
              </button>

            </div>

          </div>

        ))}

      </div>

      {filteredDocuments.length === 0 && (

        <div className="empty-library">

          <FileText size={60} />

          <h2>
            No documents found
          </h2>

          <p>
            Upload your first PDF to start studying with StudyMind AI.
          </p>

        </div>

      )}

    </div>

  );

}