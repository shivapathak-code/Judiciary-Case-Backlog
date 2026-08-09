import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { askLegalAssistant } from "../services/ai.service.js";

import {
  summarizeCase,
  regenerateSummary,
    getSummary,
    summarizeUploadedFile,
    predictPriority,
  getPriority,
  regeneratePriority,
  generateHearingRecommendation,
  getHearingRecommendation,
  regenerateHearingRecommendation
} from "../services/ai.service.js";

// Generate Summary
export const summarizeCaseAI = asyncHandler(async (req, res) => {

  const result = await summarizeCase(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "Case summarized successfully",
      result
    )
  );

});

// Regenerate Summary
export const regenerateCaseSummary = asyncHandler(async (req, res) => {

  const result = await regenerateSummary(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "Summary regenerated successfully",
      result
    )
  );

});

export const getCaseSummary = asyncHandler(async (req, res) => {

  const result = await getSummary(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "AI summary fetched successfully",
      result
    )
  );

});
export const summarizeFileAI = asyncHandler(async (req, res) => {

  const result = await summarizeUploadedFile(req.file);

  res.status(200).json(
    new ApiResponse(
      200,
      "File summarized successfully",
      result
    )
  );

});
// Generate AI Priority
export const predictCasePriority = asyncHandler(async (req, res) => {

  const result = await predictPriority(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "Case priority predicted successfully",
      result
    )
  );

});

// Get AI Priority
export const getCasePriority = asyncHandler(async (req, res) => {

  const result = await getPriority(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "Case priority fetched successfully",
      result
    )
  );

});

// Regenerate AI Priority
export const regenerateCasePriority = asyncHandler(async (req, res) => {

  const result = await regeneratePriority(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "Case priority regenerated successfully",
      result
    )
  );

});
export const generateAIHearingRecommendation = asyncHandler(async (req, res) => {

  const result = await generateHearingRecommendation(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "AI hearing recommendation generated successfully",
      result
    )
  );

});
export const getAIHearingRecommendation = asyncHandler(async (req, res) => {

  const result = await getHearingRecommendation(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "AI hearing recommendation fetched successfully",
      result
    )
  );

});
export const regenerateAIHearingRecommendation = asyncHandler(async (req, res) => {

  const result = await regenerateHearingRecommendation(req.params.caseId);

  res.status(200).json(
    new ApiResponse(
      200,
      "AI hearing recommendation regenerated successfully",
      result
    )
  );

});
export const askAIChat = asyncHandler(async (req, res) => {

  const result = await askLegalAssistant(
    req.params.caseId,
    req.body.question || req.body.message
  );

  res.status(200).json(
    new ApiResponse(
      200,
      "AI response generated successfully",
      result
    )
  );

});