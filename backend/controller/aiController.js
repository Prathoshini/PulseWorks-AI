import ai from "../config/gemini.js";
// import sanitizeOutput from "../utils/sanitizeOutput.js";
export const askGemini = async (req, res) => {
  try {
    // Get question from frontend
    const { question } = req.body;

    // Check question
    if (! question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        message: "Please enter a question"
      });
    }

    // Send question to Gemini
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: question.trim()
    });

    // Get AI answer
   const answer = response.text;
    // Send answer to frontend
    return res.status(200).json({
      success: true,
      answer
    });

  } catch (error) {
    console.error("Gemini error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to generate AI response"
    });
  }
};