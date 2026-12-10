
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { GoogleGenAI } from "@google/genai";

import connectDB from "./config/db.js";

dotenv.config();

const app = express();
app.use(express.json());

// Connect Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Document collection
const documentSchema = new mongoose.Schema({
  tenantId: String,
  text: String,
  embedding: [Number]
});

const Document = mongoose.model("Document", documentSchema);

// Generate embedding using Gemini
async function generateEmbedding(text) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: {
      outputDimensionality: 768
    }
  });

  return response.embeddings[0].values;
}

// API 1: Add document
app.post("/add", async (req, res) => {
  try {
    const { tenantId, text } = req.body;

    // Convert text into vector
    const embedding = await generateEmbedding(text);

    // Save in MongoDB
    await Document.create({
      tenantId,
      text,
      embedding
    });

    res.json({ message: "Document saved successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// API 2: Search document
app.post("/search", async (req, res) => {
  try {
    const { tenantId, question } = req.body;

    // Convert question into vector
    const embedding = await generateEmbedding(question);

    // Search similar documents
    const results = await Document.aggregate([
      {
        $vectorSearch: {
          index: "vector_index",
          path: "embedding",
          queryVector: embedding,
          numCandidates: 50,
          limit: 3,
          filter: {
            tenantId: tenantId
          }
        }
      }
    ]);

    res.json(results);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start server
connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log("Server running on port 5000");
  });
});
