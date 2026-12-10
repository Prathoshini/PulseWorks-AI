import { PDFParse } from "pdf-parse";
import Document from "../models/Document.js";

import {
  createEmbedding,
  generateAnswer
} from "../services/geminiService.js";

// Split PDF text into small chunks
const splitText = (text) => {

  const words = text.split(/\s+/);
  const chunks = [];

  for (let i = 0; i < words.length; i += 150) {

    chunks.push(
      words.slice(i, i + 180).join(" ")
    );

  }

  return chunks;
};

// UPLOAD PDF
export const uploadDocument = async (req, res) => {

  try {

    // Get PDF text
    const parser = new PDFParse({
      data: new Uint8Array(req.file.buffer)
    });

    const result = await parser.getText();

    await parser.destroy();

    const pdfText = result.text;

    if (!pdfText.trim()) {
      return res.status(400).json({
        message: "No readable text found in PDF"
      });
    }

    // Split text
    const textChunks = splitText(pdfText);

    // Generate embedding for each chunk
    const chunks = [];

    for (const text of textChunks) {

      const embedding = await createEmbedding(
        text,
        "RETRIEVAL_DOCUMENT"
      );

      chunks.push({
        text,
        embedding
      });

    }

    // Save in MongoDB
    const document = await Document.create({

      userId: req.userId,

      fileName: req.file.originalname,

      chunks

    });

    res.status(201).json({
      message: "PDF uploaded successfully",
      documentId: document._id,
      fileName: document.fileName
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "PDF upload failed"
    });

  }

};

// COSINE SIMILARITY
const cosineSimilarity = (a, b) => {

  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {

    dot += a[i] * b[i];

    normA += a[i] * a[i];

    normB += b[i] * b[i];

  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
};

// ASK QUESTION
export const askQuestion = async (req, res) => {

  try {

    const { question, documentId } = req.body;

    // Find only this user's document
    const document = await Document.findOne({
      _id: documentId,
      userId: req.userId
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    // Convert question into embedding
    const questionEmbedding = await createEmbedding(
      question,
      "RETRIEVAL_QUERY"
    );

    // Compare question with document chunks
    const results = document.chunks
      .map(chunk => ({
        text: chunk.text,

        score: cosineSimilarity(
          questionEmbedding,
          chunk.embedding
        )
      }))
      .sort((a, b) => b.score - a.score);

    // Select top 3 relevant chunks
    const context = results
      .slice(0, 3)
      .map(item => item.text)
      .join("\n");

    // Generate answer
    const answer = await generateAnswer(
      question,
      context
    );

    res.json({
      question,
      answer
    });

  } catch (error) {

  console.log("QUESTION ERROR:", error);

  res.status(500).json({
    message: error.message
  });

}

};