import mongoose from "mongoose";

const aiHearingRecommendationSchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Case",
      required: true,
      unique: true,
    },

    recommendedDate: {
      type: Date,
      required: true,
    },

    recommendedTime: {
      type: String,
      required: true,
    },

    recommendedCourtroom: {
      type: String,
      required: true,
    },

    recommendedPriority: {
  type: String,
  enum: [
    "Low",
    "Medium",
    "High",
    "Critical"
  ],
  required: true,
},

    estimatedDuration: {
      type: String,
      required: true,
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

export default mongoose.model(
  "AiHearingRecommendation",
  aiHearingRecommendationSchema
);