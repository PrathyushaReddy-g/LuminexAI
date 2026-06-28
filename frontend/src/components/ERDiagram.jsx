import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  securityLevel: "loose",
});

function ERDiagram({ chart }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!chart || !elementRef.current) return;

      try {
        const id = `mermaid-${Date.now()}`;

        const { svg } = await mermaid.render(
          id,
          chart
        );

        elementRef.current.innerHTML = svg;
      } catch (error) {
        console.log("Mermaid Error:", error);

        elementRef.current.innerHTML = `
          <p style="color:red">
            Failed to render ER Diagram
          </p>
        `;
      }
    };

    renderDiagram();
  }, [chart]);

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        overflowX: "auto",
      }}
    >
      <div ref={elementRef}></div>
    </div>
  );
}

export default ERDiagram;