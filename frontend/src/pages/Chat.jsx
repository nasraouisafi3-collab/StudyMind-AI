import { useEffect, useRef, useState } from "react";

import ChatSidebar from "../components/chat/ChatSidebar";
import ChatHeader from "../components/chat/ChatHeader";
import MessageBubble from "../components/chat/MessageBubble";
import ChatInput from "../components/chat/ChatInput";
import TypingIndicator from "../components/chat/TypingIndicator";

import { sendChatMessage } from "../services/api.js";

import "../styles/chat.css";

export default function Chat() {

  const [conversations, setConversations] = useState(() => {

    const saved = localStorage.getItem("studymind_chats");

    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        id: Date.now(),
        title: "New Chat",
        messages: [],
      },
    ];

  });

  const [activeChat, setActiveChat] = useState(conversations[0].id);

  const [message, setMessage] = useState("");

  const [thinking, setThinking] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {

    localStorage.setItem(
      "studymind_chats",
      JSON.stringify(conversations)
    );

  }, [conversations]);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [conversations, thinking]);

  const currentChat =
    conversations.find((c) => c.id === activeChat);

  function newChat() {

    const chat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
    };

    setConversations((prev) => [...prev, chat]);

    setActiveChat(chat.id);

  }

  function updateMessages(messages) {

    setConversations((prev) =>
      prev.map((chat) =>
        chat.id === activeChat
          ? {
              ...chat,
              messages,
              title:
                messages.length > 0
                  ? messages[0].content.slice(0, 30)
                  : "New Chat",
            }
          : chat
      )
    );

  }

  async function sendMessage() {

    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      content: message,
    };

    const updatedMessages = [
      ...currentChat.messages,
      userMessage,
    ];

    updateMessages(updatedMessages);

    const userPrompt = message;

    setMessage("");

    setThinking(true);

    try {

      const response = await sendChatMessage(
        null,
        userPrompt
      );

      const aiMessage = {
        role: "assistant",
        content: response.answer,
      };

      updateMessages([
        ...updatedMessages,
        aiMessage,
      ]);

    } catch (error) {

      updateMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            "❌ Unable to contact the AI server.",
        },
      ]);

      console.error(error);

    }

    setThinking(false);

  }

    return (
    <div className="chat-page-modern">

      <ChatSidebar
        conversations={conversations}
        activeChat={activeChat}
        setActiveChat={setActiveChat}
        newChat={newChat}
      />

      <div className="chat-main">

        <ChatHeader />

        <div className="messages">

          {currentChat.messages.length === 0 && (

            <div className="welcome-chat">

              <h1>👋 Welcome to StudyMind AI</h1>

              <p>
                Ask anything about your documents, courses, programming,
                networking or let AI help you study smarter.
              </p>

            </div>

          )}

          {currentChat.messages.map((msg, index) => (

            <MessageBubble
              key={index}
              role={msg.role}
              content={msg.content}
            />

          ))}

          {thinking && <TypingIndicator />}

          <div ref={bottomRef} />

        </div>

        <ChatInput
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
        />

      </div>

    </div>
  );

}