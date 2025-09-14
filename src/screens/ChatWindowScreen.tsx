import React, { useState } from "react";
import { useParams } from "react-router-dom";
interface Message {
  sender: string;
  text: string;
  time: string;
}

const dummyMessages: Message[] = [
  {
    sender: "Alice",
    text: "Hi team, any updates on the project?",
    time: "09:00",
  },
  {
    sender: "Bob",
    text: "I'm working on the UI implementation now. Should be ready for review soon.",
    time: "09:02",
  },
  {
    sender: "AI",
    text: "📋 Reminder: The key requirements include responsive design and accessibility features.",
    time: "09:03",
  },
  {
    sender: "Charlie",
    text: "Great! I'll be available for testing once it's ready.",
    time: "09:05",
  },
  {
    sender: "Alice",
    text: "Perfect! Let's aim to finalize this by EOD.",
    time: "09:07",
  },
  {
    sender: "AI",
    text: "📊 Progress Update: UI implementation at 60%, testing pending, on track for EOD completion.",
    time: "09:08",
  },
];

interface RouteParams {
  id: string;
}

const ChatWindowScreen: React.FC = () => {
  const [newMessage, setNewMessage] = useState("");
  const { id } = useParams<RouteParams>();
  const [summary, setSummary] = useState<string | null>(null);
  const [smartReply, setSmartReply] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [isLoadingReply, setIsLoadingReply] = useState(false);

  const handleSummarize = async () => {
    setIsLoadingSummary(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSummary(
      "Summary: Team is discussing UI implementation progress. Current status: 60% complete, focusing on responsive design and accessibility. Team planning to finalize by end of day."
    );
    setIsLoadingSummary(false);
  };

  const handleSmartReply = async () => {
    setIsLoadingReply(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSmartReply(
      "Suggested Reply: Thanks for the update! Looking forward to reviewing the UI implementation. Please make sure to include the accessibility features we discussed."
    );
    setIsLoadingReply(false);
  };

  return (
    <div
      style={{
        padding: 24,
        maxWidth: 800,
        margin: "0 auto",
        backgroundColor: "#2f3542",
        borderRadius: 16,
      }}
    >
      <h2 style={{ color: "#ffffff", marginBottom: 24, fontSize: "1.8em" }}>
        Chat Window
      </h2>
      <div
        style={{
          backgroundColor: "#3a4150",
          borderRadius: 12,
          padding: 20,
          marginBottom: 24,
          border: "1px solid #4a5160",
          boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
        }}
      >
        {dummyMessages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              marginBottom: 20,
              padding: 16,
              backgroundColor: msg.sender === "AI" ? "#ebf7ff" : "#e3f5eb",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              border:
                msg.sender === "AI" ? "1px solid #bde0ff" : "1px solid #b3e6cc",
              maxWidth: "80%",
              marginLeft: msg.sender === "AI" ? "auto" : "0",
              position: "relative",
              transition: "transform 0.2s ease",
              cursor: "default",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", marginBottom: 6 }}
            >
              <strong
                style={{
                  color: "#2C3E50",
                  fontSize: "0.95em",
                }}
              >
                {msg.sender}
              </strong>
              <small
                style={{
                  marginLeft: 8,
                  color: "#666666",
                  fontSize: "0.8em",
                }}
              >
                {msg.time}
              </small>
            </div>
            <div
              style={{
                color: "#2C3E50",
                lineHeight: "1.4",
                fontSize: "0.95em",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: 24,
          marginBottom: 24,
          display: "flex",
          gap: 16,
          justifyContent: "center",
          padding: "16px",
          backgroundColor: "#3a4150",
          borderRadius: "12px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
          border: "1px solid #4a5160",
        }}
      >
        <button
          style={{
            padding: "12px 24px",
            borderRadius: 8,
            border: "2px solid #3498db",
            backgroundColor: isLoadingSummary ? "#2980b9" : "#3498db",
            color: "white",
            cursor: isLoadingSummary ? "wait" : "pointer",
            transition: "all 0.2s ease",
            fontWeight: "bold",
            minWidth: "180px",
            fontSize: "1.1em",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
          onClick={handleSummarize}
          disabled={isLoadingSummary}
        >
          {isLoadingSummary ? "Analyzing..." : "📝 Summarize Thread"}
        </button>
        <button
          style={{
            padding: "12px 24px",
            borderRadius: 8,
            border: "2px solid #2ecc71",
            backgroundColor: isLoadingReply ? "#27ae60" : "#2ecc71",
            color: "white",
            cursor: isLoadingReply ? "wait" : "pointer",
            opacity: isLoadingReply ? 0.8 : 1,
            transition: "all 0.2s ease",
            fontWeight: "bold",
            minWidth: "180px",
            fontSize: "1.1em",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
          onClick={handleSmartReply}
          disabled={isLoadingReply}
        >
          {isLoadingReply ? "Thinking..." : "💡 Smart Reply Suggestion"}
        </button>
      </div>
      {summary && (
        <div
          style={{
            marginTop: 16,
            padding: 16,
            backgroundColor: "#ebf7ff",
            borderRadius: 12,
            color: "#2C3E50",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            border: "1px solid #bde0ff",
          }}
        >
          {summary}
        </div>
      )}
      {smartReply && (
        <div
          style={{
            marginTop: 16,
            padding: 16,
            backgroundColor: "#e3f5eb",
            borderRadius: 12,
            color: "#2C3E50",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            border: "1px solid #b3e6cc",
          }}
        >
          {smartReply}
        </div>
      )}

      {/* Message Input */}
      <div
        style={{
          marginTop: 20,
          padding: "16px",
          backgroundColor: "#3a4150",
          borderRadius: 12,
          border: "1px solid #4a5160",
          boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 12,
          }}
        >
          <input
            type="text"
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 8,
              border: "1px solid #3f4652",
              fontSize: "1em",
              backgroundColor: "#2d3543",
              color: "#fff",
            }}
          />
          <button
            style={{
              padding: "12px 24px",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: "1em",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindowScreen;
