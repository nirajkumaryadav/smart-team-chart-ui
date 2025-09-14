import React from "react";
import { Link } from "react-router-dom";

const dummyChats = [
  {
    id: "1",
    name: "Design Team",
    lastMessage: "Let's finalize the logo.",
    time: "09:15",
  },
  { id: "2", name: "Dev Team", lastMessage: "API deployed!", time: "08:47" },
  {
    id: "3",
    name: "Marketing",
    lastMessage: "Campaign starts Monday.",
    time: "Yesterday",
  },
];

const ChatListScreen: React.FC = () => (
  <div style={{ padding: 24, maxWidth: 600, margin: "0 auto" }}>
    <h2 style={{ color: "#ffffff", marginBottom: 24, fontSize: "1.8em" }}>
      Chat List
    </h2>
    <ul style={{ listStyle: "none", padding: 0 }}>
      {dummyChats.map((chat) => (
        <li
          key={chat.id}
          style={{
            marginBottom: 16,
            borderBottom: "1px solid #eee",
            paddingBottom: 12,
            transition: "all 0.2s ease",
            borderRadius: 8,
            backgroundColor: "#3a4150",
            boxShadow: "0 2px 4px rgba(0,0,0,0.15)",
          }}
        >
          <Link
            to={`/chat/${chat.id}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              padding: 16,
              display: "block",
            }}
          >
            <strong style={{ fontSize: "1.1em", color: "#f1f2f6" }}>
              {chat.name}
            </strong>
            <div style={{ color: "#d1d8e0", margin: "8px 0" }}>
              {chat.lastMessage}
            </div>
            <small style={{ color: "#a4b0be" }}>{chat.time}</small>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default ChatListScreen;
