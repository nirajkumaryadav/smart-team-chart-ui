import React, { useState } from "react";
import { useHistory } from "react-router-dom";

const NewChatScreen: React.FC = () => {
  const [name, setName] = useState("");
  const [icebreaker, setIcebreaker] = useState<string | null>(null);
  const history = useHistory();

  return (
    <div
      style={{
        padding: 24,
        maxWidth: 600,
        margin: "0 auto",
        backgroundColor: "#2f3542",
        borderRadius: 16,
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
      }}
    >
      <h2 style={{ color: "#ffffff", marginBottom: 24, fontSize: "1.8em" }}>
        Start New Chat
      </h2>
      <div
        style={{
          backgroundColor: "#3a4150",
          padding: 32,
          borderRadius: 16,
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          border: "1px solid #4a5160",
        }}
      >
        <input
          type="text"
          placeholder="Enter participant name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "14px 18px",
            marginBottom: 24,
            borderRadius: 12,
            border: "2px solid #4a5160",
            fontSize: "1.1em",
            backgroundColor: "#2d3748",
            color: "#ffffff",
            transition: "all 0.3s ease",
            outline: "none",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        />
        <button
          onClick={() => {
            setIcebreaker(
              `Hi ${name || "there"}! Looking forward to working together.`
            );
            // Navigate to the chat window after a short delay
            setTimeout(() => {
              history.push(`/chat/new-${Date.now()}`);
            }, 1500);
          }}
          disabled={!name}
          style={{
            width: "100%",
            padding: "16px 24px",
            backgroundColor: !name ? "#404859" : "#2f855a",
            color: !name ? "#a0aec0" : "white",
            border: "none",
            borderRadius: 12,
            fontSize: "1.1em",
            fontWeight: "600",
            cursor: name ? "pointer" : "not-allowed",
            transition: "all 0.3s ease",
            boxShadow: name ? "0 4px 12px rgba(0,0,0,0.2)" : "none",
            transform: name ? "translateY(0)" : "none",
          }}
        >
          🎯 Generate Icebreaker
        </button>
        {icebreaker && (
          <div
            style={{
              marginTop: 24,
              padding: 20,
              backgroundColor: "#2d3748",
              borderRadius: 12,
              color: "#ffffff",
              border: "2px solid #4a5160",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            {icebreaker}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewChatScreen;
