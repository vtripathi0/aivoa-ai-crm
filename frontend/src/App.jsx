import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  // FORM STATE
  const [form, setForm] = useState({
    hcp_name: "",
    interaction_type: "",
    notes: "",
    sentiment: "",
    follow_up: ""
  });

  // CHAT FUNCTION
  const sendMessage = async () => {
    try {
      const res = await fetch("http://localhost:8000/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      alert("Chat error");
    }
  };

  // SAVE FUNCTION
  const saveInteraction = async () => {
    try {
      const res = await fetch("http://localhost:8000/interaction/log", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log(data);
      alert("Saved successfully!");

      // Reset form after save
      setForm({
        hcp_name: "",
        interaction_type: "",
        notes: "",
        sentiment: "",
        follow_up: ""
      });

    } catch (error) {
      console.error(error);
      alert("Save error");
    }
  };

  return (
    <div style={{ display: "flex", padding: "40px", gap: "40px", fontFamily: "Arial" }}>
      
      {/* LEFT SIDE */}
      <div style={{ width: "50%" }}>
        <h2 style={{ marginBottom: "20px" }}>Log Interaction</h2>

        <input
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
          placeholder="HCP Name"
          value={form.hcp_name}
          onChange={(e) =>
            setForm({ ...form, hcp_name: e.target.value })
          }
        />

        <input
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
          placeholder="Interaction Type"
          value={form.interaction_type}
          onChange={(e) =>
            setForm({ ...form, interaction_type: e.target.value })
          }
        />

        <textarea
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
          rows="4"
          placeholder="Notes"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
        />

        <input
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
          placeholder="Sentiment"
          value={form.sentiment}
          onChange={(e) =>
            setForm({ ...form, sentiment: e.target.value })
          }
        />

        <input
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
          placeholder="Follow-up"
          value={form.follow_up}
          onChange={(e) =>
            setForm({ ...form, follow_up: e.target.value })
          }
        />

        <button
          onClick={saveInteraction}
          style={{
            padding: "10px",
            width: "100%",
            backgroundColor: "#333",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          Save Interaction
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div style={{ width: "50%" }}>
        <h2 style={{ marginBottom: "20px" }}>AI Chat</h2>

        <input
          style={{ padding: "8px", width: "70%", marginRight: "10px" }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
        />

        <button
          onClick={sendMessage}
          style={{ padding: "8px 16px", cursor: "pointer" }}
        >
          Send
        </button>

        <pre style={{ marginTop: "20px", background: "#f5f5f5", padding: "10px" }}>
          {response}
        </pre>
      </div>
    </div>
  );
}

export default App;