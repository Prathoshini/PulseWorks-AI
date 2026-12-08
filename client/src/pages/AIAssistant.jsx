import { useState } from "react";
import { askGemini } from "../services/StudentApi";

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) {
      alert("Please enter a question");
      return;
    }

    try {
      setLoading(true);
      setAnswer("");

      const response = await askGemini(question);

      setAnswer(response.answer);
    } catch (error) {
      alert(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Student AI Assistant</h2>

      <textarea
        placeholder="Ask your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Generating..." : "Ask Gemini"}
      </button>

      <h3>AI Answer:</h3>

      <p>{answer}</p>
    </div>
  );
}

export default AIAssistant;