import React from "react";

interface Chat {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
}

interface ChatListProps {
  chats: Chat[];
}

const ChatList: React.FC<ChatListProps> = ({ chats }) => {
  return (
    <div>
      <h2 style={{ color: "#ffffff" }}>Chat List</h2>
      <ul>
        {chats.map((chat) => (
          <li key={chat.id}>
            <strong style={{ color: "#ffffff" }}>{chat.name}</strong>
            <p style={{ color: "#ffffff" }}>{chat.lastMessage}</p>
            <small style={{ color: "#666666" }}>{chat.time}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatList;
