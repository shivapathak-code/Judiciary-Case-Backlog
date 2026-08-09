import express from "express";

import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import upload from "../middleware/aiUpload.middleware.js";

import {
  summarizeCaseAI,
  regenerateCaseSummary,
  getCaseSummary,
  summarizeFileAI,
  predictCasePriority,
  getCasePriority,
  regenerateCasePriority,
  generateAIHearingRecommendation,
  getAIHearingRecommendation,
  regenerateAIHearingRecommendation,
  askAIChat,
} from "../controllers/ai.controller.js";

const router = express.Router();

const allRoles = authorize("Admin", "Judge", "Lawyer", "Clerk");

// Generate AI Summary
router.post(
  "/summarize/:caseId",
  protect,
  allRoles,
  summarizeCaseAI
);

// Regenerate AI Summary
router.post(
  "/regenerate/:caseId",
  protect,
  allRoles,
  regenerateCaseSummary
);

router.get(
  "/summary/:caseId",
  protect,
  allRoles,
  getCaseSummary
);

router.post(
  "/summarize-file",
  protect,
  allRoles,
  upload.single("file"),
  summarizeFileAI
);

// AI Priority Prediction
router.post(
  "/predict-priority/:caseId",
  protect,
  allRoles,
  predictCasePriority
);

// Get Saved Priority
router.get(
  "/priority/:caseId",
  protect,
  allRoles,
  getCasePriority
);

// Regenerate Priority
router.post(
  "/regenerate-priority/:caseId",
  protect,
  allRoles,
  regenerateCasePriority
);

// Generate Hearing Recommendation
router.post(
  "/hearing-recommendation/:caseId",
  protect,
  allRoles,
  generateAIHearingRecommendation
);

// Get Hearing Recommendation
router.get(
  "/hearing-recommendation/:caseId",
  protect,
  allRoles,
  getAIHearingRecommendation
);

// Regenerate Hearing Recommendation
router.post(
  "/regenerate-hearing-recommendation/:caseId",
  protect,
  allRoles,
  regenerateAIHearingRecommendation
);

router.post(
  "/chat/:caseId",
  protect,
  allRoles,
  askAIChat
);

export default router;