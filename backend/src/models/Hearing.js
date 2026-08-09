import mongoose from "mongoose";

const hearingSchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Case",
      required: true,
    },

    judgeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    hearingDate: {
      type: Date,
      required: true,
    },

    courtroom: {
      type: String,
      default: "Court Room 1",
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "Scheduled",
        "Completed",
        "Postponed",
        "Cancelled",
      ],
      default: "Scheduled",
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
    },

    nextHearingDate: {
      type: Date,
      default: null,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Hearing = mongoose.model("Hearing", hearingSchema);

export default Hearing;