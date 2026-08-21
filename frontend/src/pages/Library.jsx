import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Brain,
  Layers,
  MessageSquare,
  Search,
  UploadCloud,
  ArrowUpRight,
} from "lucide-react";

import "../styles/Library.css";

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

        if (!response.ok) {
          throw new Error("Failed to load library");
        }

        const data = await response.json();

        setDocuments(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Library error:", error);
        setDocuments([]);
      }
    }

    loadDocuments();
  }, []);

  const filteredDocuments = documents.filter((doc) => {
    const title = doc.title || "";
    const filename = doc.filename || "";

    const searchText = search.toLowerCase();

    return (
      title.toLowerCase().includes(searchText) ||
      filename.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="library-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="library-header">

        <div className="library-heading">

          <div className="library-title-row">

            <span className="library-title-accent"></span>

            <div>

              <h1 className="library-title">
                Your Library
              </h1>

              <p className="library-subtitle">
                Your personal collection of AI-powered study documents.
              </p>

            </div>

          </div>

        </div>

        <button
          className="library-upload-btn"
          onClick={() => navigate("/upload")}
        >
          <UploadCloud size={18} />
          Upload PDF
        </button>

      </header>


      {/* =====================================================
          SEARCH
      ===================================================== */}

      <section className="library-tools">

        <div className="library-search-box">

          <Search size={20} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your documents..."
            aria-label="Search documents"
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}

        </div>

        <span className="document-count">
          {filteredDocuments.length}{" "}
          {filteredDocuments.length === 1
            ? "document"
            : "documents"}
        </span>

      </section>


      {/* =====================================================
          DOCUMENT GRID
      ===================================================== */}

      {filteredDocuments.length > 0 && (

        <div className="library-grid">

          {filteredDocuments.map((doc) => {

            const documentTitle =
              doc.title ||
              (
                doc.filename
                  ? doc.filename.replace(/\.pdf$/i, "")
                  : "Untitled Document"
              );

            return (

              <article
                key={doc.id}
                className="document-card"
              >

                <div className="document-glow"></div>


                {/* TOP */}

                <div className="document-top">

                  <div className="document-icon">
                    <FileText
                      size={30}
                      strokeWidth={2}
                    />
                  </div>

                  <span className="pdf-badge">
                    PDF
                  </span>

                </div>


                {/* TITLE */}

                <div className="document-info">

                  <span className="document-kicker">
                    YOUR DOCUMENT
                  </span>

                  <h2
                    className="document-title"
                    title={documentTitle}
                  >
                    {documentTitle}
                  </h2>

                  <div className="document-status">

                    <span className="status-dot"></span>

                    AI-ready study document

                  </div>

                </div>


                {/* ACTIONS */}

                <div className="document-actions">

                  <button
                    className="library-btn open-btn"
                    onClick={() =>
                      navigate(`/document/${doc.id}`)
                    }
                  >
                    Open
                    <ArrowUpRight size={16} />
                  </button>


                  <button
                    className="library-btn tool-btn"
                    title="Generate Quiz"
                    aria-label="Generate Quiz"
                    onClick={() =>
                      navigate(`/quiz/${doc.id}`)
                    }
                  >
                    <Brain size={19} />
                  </button>


                  <button
                    className="library-btn tool-btn"
                    title="Open Flashcards"
                    aria-label="Open Flashcards"
                    onClick={() =>
                      navigate(`/flashcards/${doc.id}`)
                    }
                  >
                    <Layers size={19} />
                  </button>


                  <button
                    className="library-btn tool-btn"
                    title="Open AI Tutor"
                    aria-label="Open AI Tutor"
                    onClick={() =>
                      navigate(`/ai-tutor/${doc.id}`)
                    }
                  >
                    <MessageSquare size={19} />
                  </button>

                </div>

              </article>

            );
          })}

        </div>

      )}


      {/* =====================================================
          EMPTY / NO SEARCH RESULTS
      ===================================================== */}

      {filteredDocuments.length === 0 && (

        <div className="empty-library">

          <div className="empty-library-icon">
            <FileText size={36} />
          </div>

          <h2>
            {search
              ? "No matching documents"
              : "Your library is empty"}
          </h2>

          <p>
            {search
              ? "Try another search term."
              : "Upload your first PDF and turn it into an interactive learning experience with StudyMind AI."}
          </p>

          {!search && (
            <button
              className="empty-upload-btn"
              onClick={() => navigate("/upload")}
            >
              <UploadCloud size={17} />
              Upload your first PDF
            </button>
          )}

        </div>

      )}

    </div>
  );
}