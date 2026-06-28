import { useState, useEffect } from "react";

function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites =
      JSON.parse(
        localStorage.getItem("favoriteChats")
      ) || [];

    setFavorites(savedFavorites);
  }, []);

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(
      (chat) => chat.id !== id
    );

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favoriteChats",
      JSON.stringify(updatedFavorites)
    );
  };

  const clearFavorites = () => {
    localStorage.removeItem("favoriteChats");

    setFavorites([]);

    alert("Favorites cleared!");
  };

  return (
    <div
      style={{
        padding: "40px",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            background:
              "linear-gradient(90deg,#60a5fa,#a855f7)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          ⭐ Favorite Chats
        </h1>

        <p style={{ color: "#94a3b8" }}>
          Quickly access your important conversations
        </p>
      </div>

      {favorites.length > 0 && (
        <button
          onClick={clearFavorites}
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "12px",
            background: "#dc2626",
            color: "white",
            cursor: "pointer",
            marginBottom: "30px",
          }}
        >
          Clear All Favorites
        </button>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap: "25px",
        }}
      >
        {favorites.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              width: "100%",
            }}
          >
            <h2>No Favorite Chats Yet ⭐</h2>
          </div>
        ) : (
          favorites.map((chat) => (
            <div
              key={chat.id}
              style={{
                background: "rgba(15,23,42,0.7)",
                backdropFilter: "blur(20px)",
                border:
                  "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "25px",
              }}
            >
              <h3
                style={{
                  color: "#60a5fa",
                  marginBottom: "10px",
                }}
              >
                {chat.title}
              </h3>

              <p
                style={{
                  color: "#94a3b8",
                  fontSize: "14px",
                }}
              >
                {chat.date}
              </p>

              <p
                style={{
                  marginTop: "15px",
                  color: "#e2e8f0",
                }}
              >
                Messages:{" "}
                {chat.messages?.length || 0}
              </p>

              <button
                onClick={() =>
                  removeFavorite(chat.id)
                }
                style={{
                  marginTop: "20px",
                  width: "100%",
                  padding: "10px",
                  border: "none",
                  borderRadius: "10px",
                  background: "#dc2626",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Remove Favorite
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default FavoritesPage;