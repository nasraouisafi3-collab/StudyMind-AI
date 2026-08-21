export default function ChatHeader({ mode }) {

  return (

    <header className="chat-header">

      <div className="chat-title">

        <div className="chat-title-icon">
          ✦
        </div>

        <div className="chat-title-text">

          <h2>
            StudyMind AI Tutor
          </h2>

          <p>
            {mode === "document"
              ? "📄 Document AI Mode"
              : "🌐 General AI Mode"
            }
          </p>

        </div>

      </div>

    </header>

  );

}