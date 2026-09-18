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
  Trash2,
  Check,
  X,
} from "lucide-react";

import "../styles/Library.css";

export default function Library() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");

  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedDocuments, setSelectedDocuments] = useState([]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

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

        setDocuments(
          Array.isArray(data) ? data : []
        );
      } catch (error) {
        console.error("Library error:", error);
        setDocuments([]);
      }
    }

    loadDocuments();
  }, []);

  function enterSelectionMode() {
    setSelectionMode(true);
    setSelectedDocuments([]);
  }

  function exitSelectionMode() {
    setSelectionMode(false);
    setSelectedDocuments([]);
    setShowDeleteModal(false);
  }

  function toggleSelection(id) {
    setSelectedDocuments((current) => {
      if (current.includes(id)) {
        return current.filter(
          (documentId) => documentId !== id
        );
      }

      return [...current, id];
    });
  }

  function openDeleteModal() {
    if (selectedDocuments.length === 0) {
      return;
    }

    setShowDeleteModal(true);
  }

  async function confirmDeleteSelectedDocuments() {
    if (selectedDocuments.length === 0) {
      return;
    }

    try {
      setIsDeleting(true);

      const responses = await Promise.all(
        selectedDocuments.map((id) =>
          fetch(
            `http://127.0.0.1:8000/library/${id}`,
            {
              method: "DELETE",
            }
          )
        )
      );

      const failed = responses.some(
        (response) => !response.ok
      );

      if (failed) {
        throw new Error(
          "Some documents could not be deleted."
        );
      }

      setDocuments((currentDocuments) =>
        currentDocuments.filter(
          (doc) =>
            !selectedDocuments.includes(doc.id)
        )
      );

      setShowDeleteModal(false);
      setIsDeleting(false);
      exitSelectionMode();
    } catch (error) {
      console.error("Delete error:", error);

      setIsDeleting(false);
      setShowDeleteModal(false);

      window.alert(
        error.message ||
          "Failed to delete the selected documents."
      );
    }
  }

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

      {/* HEADER */}

      <header className="library-header">

        <div className="library-heading">
          <div className="library-title-row">
            <span className="library-title-accent"></span>

            <div>
              <h1 className="library-title">
                Your Library
              </h1>

              <p className="library-subtitle">
                Your personal collection of AI-powered
                study documents.
              </p>
            </div>
          </div>
        </div>

        {!selectionMode ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <button
              type="button"
              onClick={enterSelectionMode}
              title="Select documents to delete"
              aria-label="Select documents to delete"
              style={{
                width: "45px",
                height: "45px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
                border: "1px solid #fecaca",
                borderRadius: "14px",
                background: "#ffffff",
                color: "#ef4444",
                cursor: "pointer",
              }}
            >
              <Trash2 size={19} />
            </button>

            <button
              type="button"
              className="library-upload-btn"
              onClick={() => navigate("/upload")}
            >
              <UploadCloud size={18} />
              Upload PDF
            </button>
          </div>
        ) : (
          <div className="library-selection-actions">

            <button
              type="button"
              className="library-cancel-btn"
              onClick={exitSelectionMode}
              disabled={isDeleting}
            >
              <X size={18} />
              Cancel
            </button>

            <button
              type="button"
              className="library-confirm-delete-btn"
              disabled={
                selectedDocuments.length === 0 ||
                isDeleting
              }
              onClick={openDeleteModal}
            >
              <Trash2 size={18} />

              {selectedDocuments.length > 0
                ? `Delete (${selectedDocuments.length})`
                : "Delete"}
            </button>

          </div>
        )}

      </header>

      {/* SEARCH */}

      <section className="library-tools">

        <div className="library-search-box">

          <Search size={20} />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search your documents..."
            aria-label="Search documents"
          />

          {search && (
            <button
              type="button"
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

      {/* DOCUMENT GRID */}

      {filteredDocuments.length > 0 && (
        <div className="library-grid">

          {filteredDocuments.map((doc) => {

            const documentTitle =
              doc.title ||
              (doc.filename
                ? doc.filename.replace(
                    /\.pdf$/i,
                    ""
                  )
                : "Untitled Document");

            const isSelected =
              selectedDocuments.includes(doc.id);

            return (
              <article
                key={doc.id}
                className={`document-card ${
                  selectionMode
                    ? "selection-active"
                    : ""
                } ${
                  isSelected
                    ? "document-selected"
                    : ""
                }`}
                onClick={() => {
                  if (selectionMode) {
                    toggleSelection(doc.id);
                  }
                }}
              >

                <div className="document-glow"></div>

                {/* SELECTION INDICATOR */}

                {selectionMode && (
                  <button
                    type="button"
                    className={`document-select-btn ${
                      isSelected ? "selected" : ""
                    }`}
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleSelection(doc.id);
                    }}
                    aria-label={
                      isSelected
                        ? "Deselect document"
                        : "Select document"
                    }
                  >
                    {isSelected && (
                      <Check size={15} />
                    )}
                  </button>
                )}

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

                {/* ORIGINAL ACTIONS */}

                {!selectionMode && (
                  <div className="document-actions">

                    <button
                      type="button"
                      className="library-btn open-btn"
                      onClick={(event) => {
                        event.stopPropagation();

                        navigate(
                          `/document/${doc.id}`
                        );
                      }}
                    >
                      Open
                      <ArrowUpRight size={16} />
                    </button>

                    <button
                      type="button"
                      className="library-btn tool-btn"
                      title="Generate Quiz"
                      aria-label="Generate Quiz"
                      onClick={(event) => {
                        event.stopPropagation();

                        navigate(
                          `/quiz/${doc.id}`
                        );
                      }}
                    >
                      <Brain size={19} />
                    </button>

                    <button
                      type="button"
                      className="library-btn tool-btn"
                      title="Open Flashcards"
                      aria-label="Open Flashcards"
                      onClick={(event) => {
                        event.stopPropagation();

                        navigate(
                          `/flashcards/${doc.id}`
                        );
                      }}
                    >
                      <Layers size={19} />
                    </button>

                    <button
                      type="button"
                      className="library-btn tool-btn"
                      title="Open AI Tutor"
                      aria-label="Open AI Tutor"
                      onClick={(event) => {
                        event.stopPropagation();

                        navigate(
                          `/ai-tutor/${doc.id}`
                        );
                      }}
                    >
                      <MessageSquare size={19} />
                    </button>

                  </div>
                )}

              </article>
            );
          })}

        </div>
      )}

      {/* EMPTY STATE */}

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
              type="button"
              className="empty-upload-btn"
              onClick={() => navigate("/upload")}
            >
              <UploadCloud size={17} />
              Upload your first PDF
            </button>
          )}

        </div>
      )}

      {/* DELETE MODAL */}

      {showDeleteModal && (
        <div
          className="delete-modal-overlay"
          onClick={() => {
            if (!isDeleting) {
              setShowDeleteModal(false);
            }
          }}
        >
          <div
            className="delete-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="delete-modal-icon">
              <Trash2 size={24} />
            </div>

            <h2>
              Delete{" "}
              {selectedDocuments.length === 1
                ? "document"
                : "documents"}
              ?
            </h2>

            <p>
              This will permanently remove{" "}
              <strong>
                {selectedDocuments.length}{" "}
                {selectedDocuments.length === 1
                  ? "document"
                  : "documents"}
              </strong>{" "}
              and their associated quizzes and
              flashcards.
            </p>

            <div className="delete-modal-actions">

              <button
                type="button"
                className="delete-modal-cancel"
                onClick={() =>
                  setShowDeleteModal(false)
                }
                disabled={isDeleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-modal-confirm"
                onClick={
                  confirmDeleteSelectedDocuments
                }
                disabled={isDeleting}
              >
                {isDeleting
                  ? "Deleting..."
                  : "Delete"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}