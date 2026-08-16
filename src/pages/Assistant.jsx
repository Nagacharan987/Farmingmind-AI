import { useState } from "react";
import axios from "axios";

function Assistant() {

  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");

  const askAssistant = async () => {

    const result = await axios.post(
      "http://127.0.0.1:5000/assistant",
      {
        query: query
      }
    );

    setResponse(result.data.response);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>🤖 FarmMind AI Assistant</h1>

      <textarea
        rows="4"
        cols="50"
        placeholder="Ask a farming question..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <br /><br />

      <button onClick={askAssistant}>
        Ask Assistant
      </button>

      {response && (
        <div style={{ marginTop: "20px" }}>
          <h3>AI Response:</h3>
          <p>{response}</p>
        </div>
      )}

    </div>
  );
}

export default Assistant;