import { Paperclip, Send } from "lucide-react";

export default function ChatInput({
  message,
  setMessage,
  sendMessage,
}) {

  return (

    <div className="chat-input-modern">

      <button>

        <Paperclip size={20} />

      </button>

      <input
        value={message}
        placeholder="Ask StudyMind anything..."
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") sendMessage();
        }}
      />

      <button
        className="send-btn"
        onClick={sendMessage}
      >
        <Send size={18} />
      </button>

    </div>

  );

}