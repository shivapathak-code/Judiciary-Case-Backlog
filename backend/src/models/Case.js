import mongoose from "mongoose";

const caseSchema = new mongoose.Schema(
  {
    caseNumber: {
      type: String,
      unique: true,
    //   trim: true,
    },

    caseTitle: {
      type: String,
      required: true,
      trim: true,
    },

    caseType: {
      type: String,
      enum: [
        "Civil",
        "Criminal",
        "Family",
        "Property",
        "Cyber Crime",
        "Consumer",
        "Tax",
        "Corporate",
      ],
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Under Review",
        "Hearing Scheduled",
        "In Progress",
        "Resolved",
        "Closed",
      ],
      default: "Pending",
    },

    plaintiff: {
      type: String,
      required: true,
    },

    defendant: {
      type: String,
      required: true,
    },

    assignedJudge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    assignedLawyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    courtName: {
      type: String,
      required: true,
    },

    filedDate: {
      type: Date,
      default: Date.now,
    },

    nextHearingDate: {
      type: Date,
    },

    documents: [
      {
        fileName: String,
        fileUrl: String,
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Case = mongoose.model("Case", caseSchema);

export default Case;