import { Plus, MessageSquare } from "lucide-react";

export default function ChatSidebar({
  conversations,
  activeChat,
  setActiveChat,
  newChat,
}) {
  return (
    <aside className="chat-sidebar">

      <button className="new-chat-btn" onClick={newChat}>
        <Plus size={18} />
        New Chat
      </button>

      <div className="conversation-list">

        {conversations.map((chat) => (

          <button
            key={chat.id}
            className={
              activeChat === chat.id
                ? "conversation active"
                : "conversation"
            }
            onClick={() => setActiveChat(chat.id)}
          >
            <MessageSquare size={16} />

            <span>{chat.title}</span>

          </button>

        ))}

      </div>

    </aside>
  );
}