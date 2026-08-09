import mongoose from "mongoose";

const aiPrioritySchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Case",
      required: true,
      unique: true,
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      required: true,
    },

    confidence: {
      type: Number,
      default: 0,
    },

    reason: {
      type: String,
      required: true,
    },

    aiModel: {
      type: String,
      default: "gemini",
    },

    regeneratedCount: {
      type: Number,
      default: 0,
    },

    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("AiPriority", aiPrioritySchema);