import { useEffect, useState } from "react";

function SavedChartsPage() {
  const [charts, setCharts] = useState([]);

  useEffect(() => {
    const savedCharts =
      JSON.parse(localStorage.getItem("savedCharts")) || [];

    setCharts(savedCharts);
  }, []);

  const deleteChart = (index) => {
    const updatedCharts = charts.filter(
      (_, i) => i !== index
    );

    setCharts(updatedCharts);

    localStorage.setItem(
      "savedCharts",
      JSON.stringify(updatedCharts)
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        color: "white",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
          marginBottom: "40px",
        }}
      >
        📊 Saved Charts
      </h1>

      {charts.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            marginTop: "100px",
            color: "#94a3b8",
            fontSize: "22px",
          }}
        >
          No charts saved yet.
        </div>
      ) : (
        charts.map((chart, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,0.05)",
              padding: "25px",
              borderRadius: "20px",
              marginBottom: "25px",
              border:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3
              style={{
                color: "#60a5fa",
                marginBottom: "15px",
              }}
            >
              Chart {index + 1}
            </h3>

            <p
              style={{
                fontSize: "18px",
                marginBottom: "15px",
              }}
            >
              {chart.title || chart}
            </p>

            <button
              onClick={() => deleteChart(index)}
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "10px",
                background: "#ef4444",
                color: "white",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default SavedChartsPage;