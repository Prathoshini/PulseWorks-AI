import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },

  fileName: String,

  chunks: [
    {
      text: String,
      embedding: [Number]
    }
  ]

}, { timestamps: true });

export default mongoose.model("Document", documentSchema);