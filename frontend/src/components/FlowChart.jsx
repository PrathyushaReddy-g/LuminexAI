import Mermaid from "react-mermaid2";

function FlowChart({ chart }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        overflowX: "auto",
      }}
    >
      <Mermaid chart={chart} />
    </div>
  );
}

export default FlowChart;