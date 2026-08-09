import mongoose from "mongoose";

const aiChatSchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Case",
      required: true,
    },

    question: {
      type: String,
      required: true,
      trim: true,
    },

    answer: {
      type: String,
      required: true,
    },

    aiModel: {
      type: String,
      default: "gemini",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("AiChat", aiChatSchema);