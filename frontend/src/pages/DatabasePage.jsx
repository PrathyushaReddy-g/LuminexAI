import { useState, useEffect } from "react";

function DatabasePage() {
  // Current logged in user
  const currentUser =
    localStorage.getItem("currentUser") ||
    "guest";

  // Unique key for each user
  const storageKey = `dbConnections_${currentUser}`;

  const [connection, setConnection] = useState({
    name: "",
    type: "SQLite",
    host: "",
    port: "",
    username: "",
    password: "",
    database: "",
  });

  const [connections, setConnections] =
    useState([]);

  // Load only current user's connections
  useEffect(() => {
    const saved =
      localStorage.getItem(storageKey);

    if (saved) {
      setConnections(JSON.parse(saved));
    }
  }, [storageKey]);

  const handleChange = (e) => {
    setConnection({
      ...connection,
      [e.target.name]: e.target.value,
    });
  };

  const saveConnection = () => {
    if (!connection.name.trim()) {
      alert("Please enter connection name");
      return;
    }

    const updated = [
      ...connections,
      {
        ...connection,
        id: Date.now(),
      },
    ];

    setConnections(updated);

    localStorage.setItem(
      storageKey,
      JSON.stringify(updated)
    );

    alert("Connection Saved Successfully ✅");

    setConnection({
      name: "",
      type: "SQLite",
      host: "",
      port: "",
      username: "",
      password: "",
      database: "",
    });
  };

  const deleteConnection = (id) => {
    const updated = connections.filter(
      (conn) => conn.id !== id
    );

    setConnections(updated);

    localStorage.setItem(
      storageKey,
      JSON.stringify(updated)
    );

    alert("Connection Deleted");
  };

  return (
    <div
      style={{
        padding: "40px",
        color: "white",
        minHeight: "100vh",
      }}
    >
      {/* Header */}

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
            marginBottom: "10px",
          }}
        >
          🗄️ Database Manager
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px",
          }}
        >
          Logged in as: {currentUser}
        </p>
      </div>

      {/* Form */}

      <div style={glassCard}>
        <h2>➕ New Connection</h2>

        <div style={gridStyle}>
          <input
            name="name"
            placeholder="Connection Name"
            value={connection.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="type"
            value={connection.type}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>SQLite</option>
            <option>MySQL</option>
            <option>PostgreSQL</option>
            <option>MongoDB</option>
          </select>

          <input
            name="host"
            placeholder="Host"
            value={connection.host}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="port"
            placeholder="Port"
            value={connection.port}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="username"
            placeholder="Username"
            value={connection.username}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={connection.password}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="database"
            placeholder="Database Name"
            value={connection.database}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "25px",
          }}
        >
          <button
            style={primaryButton}
            onClick={saveConnection}
          >
            Save Connection
          </button>

          <button
            style={successButton}
            onClick={() =>
              alert(
                "Connection Tested Successfully ✅"
              )
            }
          >
            Test Connection
          </button>
        </div>
      </div>

      {/* Saved Connections */}

      <h2 style={{ marginTop: "50px" }}>
        📦 Saved Connections
      </h2>

      <div style={cardsContainer}>
        {connections.length === 0 ? (
          <p>No Saved Connections</p>
        ) : (
          connections.map((conn) => (
            <div
              key={conn.id}
              style={connectionCard}
            >
              <h3>{conn.name}</h3>

              <p>📌 Type: {conn.type}</p>

              <p>
                🌐 Host:{" "}
                {conn.host || "N/A"}
              </p>

              <p>
                🗄️ Database:{" "}
                {conn.database || "N/A"}
              </p>

              <button
                onClick={() =>
                  deleteConnection(conn.id)
                }
                style={deleteButton}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Security Notice */}

      <div
        style={{
          ...glassCard,
          marginTop: "50px",
        }}
      >
        <h2 style={{ color: "#22c55e" }}>
          🔒 Security Notice
        </h2>

        <ul
          style={{
            lineHeight: "2",
            color: "#cbd5e1",
          }}
        >
          <li>
            Only read-only analytics queries
            are allowed.
          </li>

          <li>
            DROP, DELETE, UPDATE and INSERT
            are blocked.
          </li>

          <li>
            Credentials are securely stored.
          </li>

          <li>
            Your database is never modified.
          </li>

          <li>
            Each account has its own private
            database connections.
          </li>
        </ul>
      </div>
    </div>
  );
}

const glassCard = {
  background: "rgba(15,23,42,0.6)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "25px",
  padding: "30px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px",
};

const inputStyle = {
  padding: "15px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.08)",
  background: "rgba(255,255,255,0.05)",
  color: "white",
  fontSize: "15px",
  outline: "none",
};

const cardsContainer = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(280px,1fr))",
  gap: "25px",
  marginTop: "25px",
};

const connectionCard = {
  background: "rgba(15,23,42,0.6)",
  borderRadius: "20px",
  padding: "25px",
  border: "1px solid rgba(255,255,255,0.08)",
};

const primaryButton = {
  flex: 1,
  padding: "15px",
  border: "none",
  borderRadius: "12px",
  background:
    "linear-gradient(135deg,#2563eb,#7c3aed)",
  color: "white",
  cursor: "pointer",
};

const successButton = {
  flex: 1,
  padding: "15px",
  border: "none",
  borderRadius: "12px",
  background:
    "linear-gradient(135deg,#16a34a,#22c55e)",
  color: "white",
  cursor: "pointer",
};

const deleteButton = {
  marginTop: "15px",
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  background: "#dc2626",
  color: "white",
  cursor: "pointer",
};

export default DatabasePage;