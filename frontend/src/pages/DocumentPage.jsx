import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDocument } from "../services/api";

export default function DocumentPage() {
  const { id } = useParams();

  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDocument() {
      try {
        const data = await getDocument(id);
        setDocument(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDocument();
  }, [id]);

  if (loading) {
    return (
      <div className="p-8 text-center">
        <h2>Loading document...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-500">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-6">
        {document.filename}
      </h1>

      {/* Summary */}

      <div className="bg-white rounded-xl shadow p-6 mb-6">

        <h2 className="text-2xl font-semibold mb-3">
          📄 Summary
        </h2>

        <p>{document.summary}</p>

      </div>

      {/* Flashcards */}

      <div className="bg-white rounded-xl shadow p-6 mb-6">

        <h2 className="text-2xl font-semibold mb-3">
          🧠 Flashcards
        </h2>

        <p>
          {document.flashcards?.length || 0} flashcards generated
        </p>

        <button
          className="mt-4 px-5 py-2 bg-orange-500 text-white rounded-lg"
        >
          Start Studying
        </button>

      </div>

      {/* Quiz */}

      <div className="bg-white rounded-xl shadow p-6 mb-6">

        <h2 className="text-2xl font-semibold mb-3">
          📝 Quiz
        </h2>

        <p>
          {document.quiz?.length || 0} questions generated
        </p>

        <button
          className="mt-4 px-5 py-2 bg-blue-500 text-white rounded-lg"
        >
          Start Quiz
        </button>

      </div>

      {/* AI Tutor */}

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-semibold mb-3">
          💬 AI Tutor
        </h2>

        <p>
          Ask questions about this document.
        </p>

        <button
          className="mt-4 px-5 py-2 bg-green-500 text-white rounded-lg"
        >
          Open Chat
        </button>

      </div>

    </div>
  );
}