import { Sparkles } from "lucide-react";

export default function ChatHeader() {

  return (

    <header className="chat-header-modern">

      <div>

        <h2>StudyMind AI Tutor</h2>

        <p>
          Your intelligent study assistant
        </p>

      </div>

      <div className="chat-badge">

        <Sparkles size={16} />

        GPT Powered

      </div>

    </header>

  );

}