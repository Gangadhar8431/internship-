import { useState, useRef, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);

  const API_KEY = "AIzaSyBh2GWQhKv7nQ2GEuVuyH6ooRbUZUrrAic";

  // auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInput("");

    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

     const result = await model.generateContent({
  contents: [{ role: "user", parts: [{ text: userText }] }],
});

const text = result.response.text();
      setMessages((prev) => [...prev, { role: "bot", text }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Error getting response" },
      ]);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>🤖 Gemini AI Assistant</h2>

        {/* Chat Area */}
        <div style={styles.chatBox}>
          {messages.length === 0 && (
            <p style={{ textAlign: "center", color: "#888" }}>
              Start conversation…
            </p>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                ...styles.messageRow,
                justifyContent:
                  msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.bubble,
                  background:
                    msg.role === "user"
                      ? "linear-gradient(135deg,#667eea,#764ba2)"
                      : "#f1f1f1",
                  color: msg.role === "user" ? "white" : "black",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div style={styles.inputArea}>
          <input
            style={styles.input}
            type="text"
            placeholder="Ask anything…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button style={styles.button} onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

// 🎨 Styles (unique modern look)
const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif",
  },
  container: {
    width: "420px",
    height: "600px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(12px)",
    borderRadius: "20px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },
  title: {
    textAlign: "center",
    color: "white",
    marginBottom: "10px",
  },
  chatBox: {
    flex: 1,
    overflowY: "auto",
    padding: "10px",
  },
  messageRow: {
    display: "flex",
    marginBottom: "10px",
  },
  bubble: {
    padding: "10px 14px",
    borderRadius: "15px",
    maxWidth: "70%",
    fontSize: "14px",
  },
  inputArea: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default App;