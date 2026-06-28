function HistoryPage() {
  const history =
    JSON.parse(
      localStorage.getItem("chatHistory")
    ) || [];

  return (
    <div
      style={{
        padding: "30px",
        color: "white",
      }}
    >
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        🕘 Query History
      </h1>

      {history.length === 0 ? (
        <h3>No history available.</h3>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "15px",
            }}
          >
            <h4>
              {item.sender === "user"
                ? "👤 User"
                : "🤖 Luminex"}
            </h4>

            <pre
              style={{
                whiteSpace: "pre-wrap",
                color: "white",
              }}
            >
              {item.text}
            </pre>
          </div>
        ))
      )}
    </div>
  );
}

export default HistoryPage;