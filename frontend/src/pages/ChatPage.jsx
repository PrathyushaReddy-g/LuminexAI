import { useState, useEffect } from "react";
import axios from "axios";

import ChartComponent from "../components/ChartComponent";
import ERDiagram from "../components/ERDiagram";
import Dashboard from "../components/Dashboard";
import FlowChart from "../components/FlowChart";
import { MdKeyboardVoice } from "react-icons/md";
import { IoStopCircle } from "react-icons/io5";
import { TypeAnimation } from "react-type-animation";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

function ChatPage() {
const [message, setMessage] = useState("");
const [messages, setMessages] = useState(() => {
  return JSON.parse(localStorage.getItem("chatMessages")) || [];
});
const [isVoiceInput, setIsVoiceInput] = useState(false);

const [searchText, setSearchText] = useState("");
const [chatSessions, setChatSessions] = useState([]);

const {
  transcript,
  listening,
  resetTranscript,
  browserSupportsSpeechRecognition,
} = useSpeechRecognition();

// Check browser support
if (!browserSupportsSpeechRecognition) {
  return (
    <div
      style={{
        color: "white",
        padding: "20px",
        textAlign: "center",
      }}
    >
      Your browser does not support speech recognition.
    </div>
  );
}
const chipStyle = {
  padding: "14px 28px",
  borderRadius: "30px",
  border: "1px solid rgba(255,255,255,0.1)",
  background: "rgba(255,255,255,0.08)",
  color: "white",
  cursor: "pointer",
  fontSize: "15px",
  backdropFilter: "blur(10px)",
  transition: "0.3s",
  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
};
// When speech recognition finishes,
// ======================================
// VOICE RECOGNITION
// ======================================

useEffect(() => {
  // When speech ends, put text into input
  if (!listening && transcript.trim()) {
    setMessage(transcript);
    setIsVoiceInput(true);
  }
}, [transcript, listening]);


// ======================================
// LOAD CURRENT CHAT ON PAGE LOAD
// ======================================

useEffect(() => {

  const loadCurrentChat = () => {
    const savedChat =
      JSON.parse(
        localStorage.getItem("currentChat")
      ) || [];

    setMessages(savedChat);
  };

  loadCurrentChat();

  window.addEventListener(
    "chatLoaded",
    loadCurrentChat
  );

  return () => {
    window.removeEventListener(
      "chatLoaded",
      loadCurrentChat
    );
  };

}, []);


// ======================================
// LOAD CHAT HISTORY
// ======================================

useEffect(() => {
  const sessions =
    JSON.parse(
      localStorage.getItem("chatSessions")
    ) || [];

  setChatSessions(sessions);
}, []);


// ======================================
// AUTO SAVE CURRENT CHAT
// ======================================

useEffect(() => {
  localStorage.setItem(
    "currentChat",
    JSON.stringify(messages)
  );
}, [messages]);
// CSV Upload
// ==========================

const uploadCSV = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await axios.post(
      "http://localhost:5000/api/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const botMessage = {
      sender: "bot",
      text: `✅ ${res.data.message}
Rows Imported: ${res.data.rows}`,

      tableData: res.data.preview || [],
    };

    // Add upload result to chat
    setMessages((prev) => [
      ...prev,
      botMessage,
    ]);
  } catch (error) {
    console.log(error);

    const errorMessage = {
      sender: "bot",
      text: "❌ CSV Upload Failed",
    };

    setMessages((prev) => [
      ...prev,
      errorMessage,
    ]);
  }
};

// ==========================
// Create New Chat
// ==========================

const createNewChat = () => {
  if (messages.length > 0) {
    const sessions =
      JSON.parse(
        localStorage.getItem("chatSessions")
      ) || [];

    const newSession = {
      id: Date.now(),

      title:
        messages.find(
          (msg) => msg.sender === "user"
        )?.text || "New Chat",

      date: new Date().toLocaleString(),

      messages: [...messages],
    };

    sessions.unshift(newSession);

    localStorage.setItem(
      "chatSessions",
      JSON.stringify(sessions)
    );

    setChatSessions(sessions);
  }

  localStorage.removeItem("currentChat");

  setMessages([]);

  // ADD THIS
  window.dispatchEvent(
    new Event("chatLoaded")
  );
};

const saveFavorite = () => {
  if (messages.length === 0) {
    alert("No chat to save");
    return;
  }

  const favorites =
    JSON.parse(
      localStorage.getItem("favoriteChats")
    ) || [];

  const favoriteChat = {
    id: Date.now(),
    title:
      messages.find(
        (msg) => msg.sender === "user"
      )?.text || "Favorite Chat",

    date: new Date().toLocaleString(),

    messages: [...messages],
  };

  favorites.unshift(favoriteChat);

  localStorage.setItem(
    "favoriteChats",
    JSON.stringify(favorites)
  );

  alert("Added to Favorites ⭐");
};

// ====================================
// AI Voice Function
// ====================================

const speak = (text) => {
  const utterance =
    new SpeechSynthesisUtterance(text);

  utterance.lang = "en-IN";
  utterance.rate = 1;

  window.speechSynthesis.speak(utterance);
};


// ====================================
// SEND MESSAGE
// ====================================

const sendMessage = async (
  voiceText = null
) => {
 // Stop previous speech if AI is speaking
window.speechSynthesis.cancel();

 const finalMessage =
  typeof voiceText === "string"
    ? voiceText
    : message;

if (
  !finalMessage ||
  typeof finalMessage !== "string" ||
  !finalMessage.trim()
)
  return;

  const userMessage = {
    sender: "user",
    text: finalMessage,
  };

  // Show user message
  setMessages((prev) => {

    const updated = [
      ...prev,
      userMessage,
    ];

    localStorage.setItem(
      "currentChat",
      JSON.stringify(updated)
    );

    return updated;
  });

  try {

    const res = await axios.post(
      "http://localhost:5000/api/chat",
      {
        message: finalMessage,
      }
    );

  console.log("AI Response:", JSON.stringify(res.data, null, 2));

   const botMessage = {
  sender: "bot",

  text:
  typeof res.data.reply === "string"
    ? res.data.reply
    : "",

tableData:
  Array.isArray(res.data.reply)
    ? res.data.reply
    : [],

  chart: res.data.chart || false,
  diagram: res.data.diagram || false,
  flowchart: res.data.flowchart || false,

  chartData: Array.isArray(res.data.reply)
    ? res.data.reply
    : [],

  diagramData: res.data.reply,
  flowData: res.data.reply,
};

// SAVE GENERATED CHARTS
if (res.data.chart) {

  const savedCharts =
    JSON.parse(
      localStorage.getItem("savedCharts")
    ) || [];

  savedCharts.push({
    id: Date.now(),
    title: finalMessage,
    date: new Date().toLocaleString(),
  });

  localStorage.setItem(
    "savedCharts",
    JSON.stringify(savedCharts)
  );
}

// Show bot response in chat
setMessages((prev) => {
  const updated = [...prev, botMessage];

  localStorage.setItem(
    "currentChat",
    JSON.stringify(updated)
  );

  return updated;
});

// Speak only for voice questions
if (
  isVoiceInput &&
  typeof res.data.reply === "string"
) {

  // Stop previous speech
  window.speechSynthesis.cancel();

  const speech =
    new SpeechSynthesisUtterance(
      res.data.reply
    );

  speech.lang = "en-IN";
  speech.rate = 1;

  window.speechSynthesis.speak(speech);
}

} catch (error) {

  console.log(error);

  const errorMessage = {
    sender: "bot",
    text: "❌ Error connecting to backend",
  };

  setMessages((prev) => {

    const updated = [
      ...prev,
      errorMessage,
    ];

    localStorage.setItem(
      "currentChat",
      JSON.stringify(updated)
    );

    return updated;
  });
}

// Clear everything after sending
setMessage("");
setIsVoiceInput(false);
resetTranscript();
};

return (
  <div
    style={{
      width: "100%",
      minHeight: "100vh",
      padding: "20px",
      background:
        "linear-gradient(135deg,#020617 0%,#0f172a 50%,#1e1b4b 100%)",
      color: "white",
      boxSizing: "border-box",
      overflowX: "hidden",
    }}
  >
    {/* Header */}
    <div
      style={{
        marginBottom: "20px",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontSize: "30px",
          fontWeight: "700",
          background:
            "linear-gradient(90deg,#60a5fa,#a855f7)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        👋 Hello, User
      </h2>

      <p
        style={{
          marginTop: "5px",
          color: "#94a3b8",
          fontSize: "15px",
        }}
      >
        Here's your overview today
      </p>
    </div>

    {/* Dashboard */}
    <Dashboard />

    {/* Quick Buttons */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        flexWrap: "wrap",
        marginBottom: "20px",
      }}
    >
      <button
        style={chipStyle}
        onClick={() =>
          setMessage("Show all customers")
        }
      >
        👥 Customers
      </button>

      <button
        style={chipStyle}
        onClick={() =>
          setMessage("Show products")
        }
      >
        📦 Products
      </button>

      <button
        style={chipStyle}
        onClick={() =>
          setMessage("Monthly sales trend")
        }
      >
        📈 Sales
      </button>

      <button
        style={chipStyle}
        onClick={() =>
          setMessage("Top products")
        }
      >
        🏆 Top Products
      </button>
    </div>

    {/* Chat Container */}
    <div
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",

        background: "rgba(15,23,42,0.5)",
        backdropFilter: "blur(20px)",

        border:
          "1px solid rgba(255,255,255,0.08)",

        borderRadius: "30px",

        minHeight: "58vh",
        maxHeight: "58vh",

        padding: "25px",

        boxSizing: "border-box",

       overflow: "visible",
      }}
    >
      {/* Messages */}
      <div
        style={{
          height: "100%",
          overflowY: "auto",
          paddingRight: "10px",
          paddingBottom: "120px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign:
                msg.sender === "user"
                  ? "right"
                  : "left",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                background:
                  msg.sender === "user"
                    ? "linear-gradient(135deg,#2563eb,#7c3aed)"
                    : "rgba(30,41,59,0.85)",

                borderRadius: "22px",
                padding: "18px",
                display: "inline-block",
                maxWidth: "75%",
                color: "white",
              }}
            >
              {msg.text && (
                <pre
                  style={{
                    whiteSpace: "pre-wrap",
                    margin: 0,
                    color: "white",
                  }}
                >
                  {msg.text}
                </pre>
              )}

              {msg.tableData &&
  msg.tableData.length > 0 && (
    <div
      style={{
        marginTop: "20px",
        overflowX: "auto",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          color: "black",
          borderRadius: "10px",
        }}
      >
        <thead>
          <tr>
            {Object.keys(
              msg.tableData[0]
            ).map((key) => (
              <th
                key={key}
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  background: "#2563eb",
                  color: "white",
                }}
              >
                {key}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {msg.tableData.map(
            (row, i) => (
              <tr key={i}>
                {Object.values(row).map(
                  (value, j) => (
                    <td
                      key={j}
                      style={{
                        border: "1px solid #ddd",
                        padding: "10px",
                      }}
                    >
                      {String(value)}
                    </td>
                  )
                )}
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
)}

              {msg.chart && (
                <div
                  style={{
                    marginTop: "20px",
                    background: "white",
                    padding: "15px",
                    borderRadius: "10px",
                  }}
                >
                  <ChartComponent
                    data={msg.chartData}
                  />
                </div>
              )}

              {msg.diagram && (
                <div
                  style={{
                    marginTop: "20px",
                    background: "white",
                    padding: "15px",
                    borderRadius: "10px",
                  }}
                >
                  <ERDiagram
                    chart={msg.diagramData}
                  />
                </div>
              )}

              {msg.flowchart && (
                <div
                  style={{
                    marginTop: "20px",
                    background: "white",
                    padding: "15px",
                    borderRadius: "10px",
                  }}
                >
                  <FlowChart
                    chart={msg.flowData}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Fixed Bottom Input Bar */}
    <div
      style={{
        position: "fixed",

        bottom: "20px",

        left: "360px", // sidebar width

        right: "30px",

        height: "90px",

        display: "flex",
        alignItems: "center",
        gap: "15px",

        padding: "0 20px",

        background:
          "rgba(15,23,42,0.95)",

        backdropFilter: "blur(20px)",

        border:
          "1px solid rgba(255,255,255,0.08)",

        borderRadius: "30px",

        zIndex: 9999,

        boxSizing: "border-box",
      }}
    >
      <input
        type="text"
        placeholder="Ask Luminex..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter")
            sendMessage();
        }}
        style={{
          flex: 1,
          height: "55px",
          padding: "0 25px",

          borderRadius: "50px",

          border:
            "1px solid rgba(255,255,255,0.1)",

          background:
            "rgba(255,255,255,0.08)",

          color: "white",

          outline: "none",

          fontSize: "16px",
        }}
      />

      <label
        style={{
          width: "55px",
          height: "55px",

          borderRadius: "50%",

          background:
            "rgba(255,255,255,0.08)",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          cursor: "pointer",

          fontSize: "22px",
        }}
      >
        📎

        <input
          type="file"
          accept=".csv"
          onChange={uploadCSV}
          hidden
        />
      </label>

      <button
        style={{
          width: "55px",
          height: "55px",

          borderRadius: "50%",

          border: "none",

          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",

          color: "white",

          cursor: "pointer",
        }}
      >
        <MdKeyboardVoice size={26} />
      </button>

<button
  onClick={saveFavorite}
  style={{
    padding: "15px 20px",
    border: "none",
    borderRadius: "15px",
    background:
      "linear-gradient(135deg,#f59e0b,#facc15)",
    color: "black",
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  ⭐
</button>

      <button
        onClick={sendMessage}
        style={{
          width: "55px",
          height: "55px",

          borderRadius: "50%",

          border: "none",

          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",

          color: "white",

          cursor: "pointer",

          fontSize: "22px",
        }}
      >
        ➤
      </button>
    </div>
  </div>
);
}

export default ChatPage;