import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import {
  FileText,
  Brain,
  Layers,
  MessageSquare,
  Download,
} from "lucide-react";

const tabs = [
  { id: "summary", label: "Summary", icon: FileText },
  { id: "quiz", label: "Quiz", icon: Brain },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "chat", label: "AI Chat", icon: MessageSquare },
];

export default function Document() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [document, setDocument] = useState(null);
  const [activeTab, setActiveTab] = useState("summary");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/library/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Document loaded:", data);
        setDocument(data);
      })
      .catch((err) => {
        console.error("Document error:", err);
      });
  }, [id]);

  function exportSummary() {
    if (!document) return;

    const blob = new Blob([document.analysis], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `${document.filename}-summary.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  if (!document) {
    return (
      <div className="empty-state">
        <h2>Loading document...</h2>
      </div>
    );
  }

  function handleTabClick(tabId) {
    if (tabId === "quiz") {
      navigate(`/quiz/${document.id}`);
      return;
    }

    if (tabId === "flashcards") {
      navigate(`/flashcards/${document.id}`);
      return;
    }

    if (tabId === "chat") {
      navigate(`/chat/${document.id}`);
      return;
    }

    setActiveTab(tabId);
  }

  return (
    <div className="document-page">
      <div className="document-header">
        <div>
          <h1>{document.filename}</h1>

          <p>Uploaded: {document.uploaded_at}</p>
        </div>

        <button
          className="primary-btn"
          onClick={exportSummary}
        >
          <Download size={18} />
          Export Summary
        </button>
      </div>

      <div className="document-tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={
                activeTab === tab.id ? "active" : ""
              }
              onClick={() => handleTabClick(tab.id)}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="summary-layout">
        <div className="card">
          <h2>AI Summary ✨</h2>

          <Markdown>
            {document.analysis}
          </Markdown>
        </div>

        <div>
          <div className="card side-card">
            <h3>AI Tools</h3>

            <Link
              to={`/quiz/${document.id}`}
              className="side-action"
            >
              📝 Take Quiz
            </Link>

            <Link
              to={`/flashcards/${document.id}`}
              className="side-action"
            >
              🗂 Study Flashcards
            </Link>

            <Link
              to={`/chat/${document.id}`}
              className="side-action"
            >
              💬 Ask AI about this PDF
            </Link>
          </div>

          <div className="card side-card">
            <h3>Document Info</h3>

            <p>
              <strong>Filename:</strong>{" "}
              {document.filename}
            </p>

            <p>
              <strong>Uploaded:</strong>{" "}
              {document.uploaded_at}
            </p>

            <p>
              <strong>Flashcards:</strong>{" "}
              {document.flashcards?.length || 0}
            </p>

            <p>
              <strong>Quiz:</strong>{" "}
              {document.quiz ? "Generated ✅" : "Not Generated"}
            </p>

            <p>
              <strong>Status:</strong> Processed ✅
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}