import { Paperclip, Send } from "lucide-react";

export default function ChatInput({
message,
setMessage,
sendMessage,
thinking,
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
           if (e.key === "Enter" && !thinking) {
    e.preventDefault();
    sendMessage();
  }
}}
      />

     <button
  className="send-btn"
  onClick={sendMessage}
  disabled={thinking}
>
        <Send size={18} />
      </button>

    </div>

  );

}