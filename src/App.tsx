import React from "react";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import ChatListScreen from "./screens/ChatListScreen";
import ChatWindowScreen from "./screens/ChatWindowScreen";
import NewChatScreen from "./screens/NewChatScreen";

const App: React.FC = () => {
  return (
    <Router>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
          backgroundColor: "#2d3748",
          minHeight: "100vh",
          color: "#ffffff",
        }}
      >
        <nav
          style={{
            padding: 16,
            marginBottom: 24,
            backgroundColor: "#3a4150",
            borderRadius: 12,
            boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
            border: "1px solid #4a5160",
          }}
        >
          <Link
            to="/"
            style={{
              marginRight: 16,
              textDecoration: "none",
              color: "#ffffff",
              fontWeight: "bold",
              fontSize: "1.1em",
              padding: "8px 16px",
              borderRadius: 8,
              backgroundColor: "#2b6cb0",
              transition: "all 0.2s ease",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            💬 Chats
          </Link>
          <Link
            to="/new"
            style={{
              textDecoration: "none",
              color: "#ffffff",
              fontWeight: "bold",
              fontSize: "1.1em",
              padding: "8px 16px",
              borderRadius: 8,
              backgroundColor: "#2f855a",
              transition: "all 0.2s ease",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            ✨ New Chat
          </Link>
        </nav>
        <Switch>
          <Route exact path="/" component={ChatListScreen} />
          <Route path="/chat/:id" component={ChatWindowScreen} />
          <Route path="/new" component={NewChatScreen} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;
