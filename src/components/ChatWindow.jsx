import { useEffect, useRef, useState } from "react";
import { sendMessage, fetchConversation } from "../services/api";
import { getOrCreateSessionId } from "../utils/session";
import MessageBubble from "./MessageBubble";

function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  const sessionId = getOrCreateSessionId();

  useEffect(() => {
    loadConversation();
  }, []);

  useEffect(() => {
    chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
  }, [messages]);

  const loadConversation = async () => {
    try {
      const data = await fetchConversation(sessionId);
      setMessages(data);
    } catch {}
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
      created_at: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const data = await sendMessage(sessionId, input);

      const botMessage = {
        role: "assistant",
        content: data.reply,
        created_at: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch {
      alert("Error sending message");
    }

    setLoading(false);
  };

  return (
    <>
      <div className="chat-area" ref={chatRef}>
        {messages.map((msg, index) => (
          <MessageBubble
            key={index}
            role={msg.role}
            content={msg.content}
            timestamp={msg.created_at}
          />
        ))}
        {loading && <div className="typing">AI is typing...</div>}
      </div>

      <div className="input-container">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </>
  );
}

export default ChatWindow;