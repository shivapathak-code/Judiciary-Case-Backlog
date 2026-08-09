import mongoose from "mongoose";

const aiSummarySchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Case",
      required: true,
      unique: true,
    },

    summary: {
      type: String,
      required: true,
    },

    keyPoints: [
      {
        type: String,
      },
    ],

    riskLevel: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },

    recommendedAction: {
      type: String,
      default: "",
    },

    aiModel: {
      type: String,
      default: "gemini",
    },

    generatedAt: {
      type: Date,
      default: Date.now,
    },

    regeneratedCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const AiSummary = mongoose.model("AiSummary", aiSummarySchema);

export default AiSummary;