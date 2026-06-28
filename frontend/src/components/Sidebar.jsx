import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";
import logo from "../assets/logo.png";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  // CURRENT USER
  const currentUser =
    localStorage.getItem("currentUser") ||
    "guest";

  // USER SPECIFIC CHAT KEY
  const chatKey = `chatSessions_${currentUser}`;

  // SETTINGS
  const appearance =
    localStorage.getItem("appearance") ||
    "Dark";

  const theme =
    localStorage.getItem("theme") ||
    "Neon Purple";

  let gradient =
    "linear-gradient(90deg,#60a5fa,#a855f7)";

  if (theme === "Ocean Blue") {
    gradient =
      "linear-gradient(90deg,#38bdf8,#2563eb)";
  }

  if (theme === "Emerald Green") {
    gradient =
      "linear-gradient(90deg,#34d399,#10b981)";
  }

  if (theme === "Sunset Orange") {
    gradient =
      "linear-gradient(90deg,#fb923c,#f97316)";
  }

  const sidebarBg =
    appearance === "Light"
      ? "#ffffff"
      : "linear-gradient(180deg,#0B1120,#020617)";

  const textColor =
    appearance === "Light"
      ? "#0f172a"
      : "white";

  const cardBg =
    appearance === "Light"
      ? "#f1f5f9"
      : "rgba(255,255,255,0.08)";

  const borderColor =
    appearance === "Light"
      ? "rgba(0,0,0,0.08)"
      : "rgba(255,255,255,0.08)";

  const isChatPage =
    location.pathname === "/";

  const [showChatMenu, setShowChatMenu] =
    useState(true);

  const [searchText, setSearchText] =
    useState("");

  // USER SPECIFIC CHATS
  const chatSessions =
    JSON.parse(
      localStorage.getItem(chatKey)
    ) || [];

  const filteredChats = chatSessions.filter(
    (chat) =>
      chat.title
        .toLowerCase()
        .includes(searchText.toLowerCase())
  );

  // SAVE CHAT
  const startNewChat = () => {
    const currentChat =
      JSON.parse(
        localStorage.getItem("currentChat")
      ) || [];

    if (currentChat.length > 0) {
      const sessions =
        JSON.parse(
          localStorage.getItem(chatKey)
        ) || [];

      sessions.unshift({
        id: Date.now(),

        title:
          currentChat.find(
            (msg) => msg.sender === "user"
          )?.text || "New Chat",

        date: new Date().toLocaleString(),

        messages: currentChat,
      });

      localStorage.setItem(
        chatKey,
        JSON.stringify(sessions)
      );
    }

    localStorage.removeItem("currentChat");

    window.location.reload();
  };

  // LOAD CHAT
  const loadChat = (chat) => {
    localStorage.setItem(
      "currentChat",
      JSON.stringify(chat.messages)
    );

    window.dispatchEvent(
      new Event("chatLoaded")
    );
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    localStorage.removeItem("currentUser");

    navigate("/login");

    window.location.reload();
  };

  return (
    <aside
      style={{
        width: "280px",
        minWidth: "280px",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        padding: "20px",
        background: sidebarBg,
        color: textColor,
        overflowY: "auto",
        boxSizing: "border-box",
        borderRight: `1px solid ${borderColor}`,
        boxShadow:
          "0 10px 40px rgba(0,0,0,0.4)",
        zIndex: 1000,
      }}
    >
      {/* LOGO */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "30px",
        }}
      >
        <img
          src={logo}
          alt="logo"
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "12px",
          }}
        />

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: "24px",
              fontWeight: "700",
              background: gradient,
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Luminex AI
          </h2>

          <p
            style={{
              margin: 0,
              color: "#94a3b8",
              fontSize: "12px",
            }}
          >
            Smart BI Assistant
          </p>
        </div>
      </div>

      {/* USER INFO */}

      <div
        style={{
          background: cardBg,
          padding: "14px",
          borderRadius: "15px",
          marginBottom: "25px",
          textAlign: "center",
        }}
      >
        👤 {currentUser}
      </div>

      {isChatPage && showChatMenu ? (
        <>
          <button
            onClick={() =>
              setShowChatMenu(false)
            }
            style={{
              ...buttonStyle,
              background: cardBg,
              color: textColor,
            }}
          >
            ☰ Main Menu
          </button>

          <button
            onClick={startNewChat}
            style={{
              ...buttonStyle,
              background: gradient,
            }}
          >
            ➕ New Chat
          </button>

          <input
            type="text"
            placeholder="🔍 Search Chats..."
            value={searchText}
            onChange={(e) =>
              setSearchText(e.target.value)
            }
            style={{
              ...inputStyle,
              background: cardBg,
              color: textColor,
            }}
          />

          <h3>🕒 Recent Chats</h3>

          {filteredChats.length === 0 ? (
            <p>No recent chats</p>
          ) : (
            filteredChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() =>
                  loadChat(chat)
                }
                style={{
                  ...chatStyle,
                  background: cardBg,
                  color: textColor,
                }}
              >
                📄 {chat.title}
              </div>
            ))
          )}
        </>
      ) : (
        <>
          {isChatPage && (
            <button
              onClick={() =>
                setShowChatMenu(true)
              }
              style={{
                ...buttonStyle,
                background: cardBg,
                color: textColor,
              }}
            >
              ← Back To Chats
            </button>
          )}

          <Link
            to="/"
            style={{
              ...linkStyle,
              background: cardBg,
              color: textColor,
            }}
          >
            💬 Chat
          </Link>

          <Link
            to="/favorites"
            style={{
              ...linkStyle,
              background: cardBg,
              color: textColor,
            }}
          >
            ⭐ Favorites
          </Link>

          <Link
            to="/charts"
            style={{
              ...linkStyle,
              background: cardBg,
              color: textColor,
            }}
          >
            📊 Charts
          </Link>

          <Link
            to="/database"
            style={{
              ...linkStyle,
              background: cardBg,
              color: textColor,
            }}
          >
            🗄️ Database
          </Link>

          <Link
            to="/profile"
            style={{
              ...linkStyle,
              background: cardBg,
              color: textColor,
            }}
          >
            👤 Profile
          </Link>

          <Link
            to="/settings"
            style={{
              ...linkStyle,
              background: cardBg,
              color: textColor,
            }}
          >
            ⚙️ Settings
          </Link>

          <button
            onClick={handleLogout}
            style={{
              ...buttonStyle,
              marginTop: "20px",
              background:
                "linear-gradient(135deg,#dc2626,#ef4444)",
            }}
          >
            🚪 Logout
          </button>
        </>
      )}
    </aside>
  );
}

const buttonStyle = {
  width: "100%",
  padding: "18px",
  marginBottom: "18px",
  border: "none",
  borderRadius: "18px",
  cursor: "pointer",
  fontSize: "17px",
  fontWeight: "600",
  color: "white",
};

const inputStyle = {
  width: "100%",
  padding: "15px",
  borderRadius: "18px",
  border: "1px solid rgba(255,255,255,0.08)",
  outline: "none",
  marginBottom: "25px",
  boxSizing: "border-box",
};

const chatStyle = {
  padding: "18px",
  borderRadius: "20px",
  marginBottom: "14px",
  cursor: "pointer",
};

const linkStyle = {
  display: "block",
  padding: "18px",
  marginBottom: "15px",
  textDecoration: "none",
  borderRadius: "18px",
  fontWeight: "600",
};

export default Sidebar;