import Case from "../models/Case.js";
import Hearing from "../models/Hearing.js";
import Document from "../models/Document.js";
import AiSummary from "../models/AiSummary.js";
import ApiError from "../utils/ApiError.js";
import { model } from "../config/gemini.js";
import AiPriority from "../models/AiPriority.js";
import AiHearingRecommendation from "../models/AiHearingRecommendation.js";
import AiChat from "../models/AiChat.js";

/**
 * Generate AI Summary (Private Helper)
 */
const generateSummaryFromAI = async (caseId) => {

  const caseData = await Case.findById(caseId)
    .populate("assignedJudge", "fullName")
    .populate("assignedLawyer", "fullName");

  if (!caseData) {
    throw new ApiError(404, "Case not found");
  }

  const hearings = await Hearing.find({ caseId });

  const documents = await Document.find({ caseId });

  const prompt = `
You are an expert AI Legal Assistant.

Analyze the following judiciary case.

Case:
${JSON.stringify(caseData, null, 2)}

Hearings:
${JSON.stringify(hearings, null, 2)}

Documents:
${JSON.stringify(documents, null, 2)}

Return ONLY valid JSON.

{
  "summary":"",
  "keyPoints":[],
  "riskLevel":"",
  "recommendedAction":""
}
`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
};

/**
 * Generate Summary
 */
export const summarizeCase = async (caseId) => {

  const existingSummary = await AiSummary.findOne({ caseId });

  if (existingSummary) {
    return existingSummary;
  }

  const aiResult = await generateSummaryFromAI(caseId);

  const savedSummary = await AiSummary.create({
    caseId,
    summary: aiResult.summary,
    keyPoints: aiResult.keyPoints,
    riskLevel: aiResult.riskLevel,
    recommendedAction: aiResult.recommendedAction,
  });

  return savedSummary;
};

/**
 * Regenerate Summary
 */
export const regenerateSummary = async (caseId) => {

  const aiResult = await generateSummaryFromAI(caseId);

  const updatedSummary = await AiSummary.findOneAndUpdate(
    { caseId },
    {
      summary: aiResult.summary,
      keyPoints: aiResult.keyPoints,
      riskLevel: aiResult.riskLevel,
      recommendedAction: aiResult.recommendedAction,
      generatedAt: new Date(),
      $inc: {
        regeneratedCount: 1,
      },
    },
    {
      new: true,
      upsert: true,
    }
  );

  return updatedSummary;
};

export const getSummary = async (caseId) => {

  const summary = await AiSummary.findOne({ caseId });

  if (!summary) {
    throw new ApiError(404, "AI summary not found");
  }

  return summary;

};
import extractPdfText from "../utils/extractPdfText.js";

export const summarizeUploadedFile = async (file) => {

  if (!file) {
    throw new ApiError(400, "No file uploaded");
  }

  let prompt = `
You are an expert AI Legal Assistant.

Analyze the uploaded file and return ONLY valid JSON.

{
  "summary":"",
  "keyPoints":[],
  "riskLevel":"",
  "recommendedAction":""
}
`;

  let result;

  // ==========================
  // PDF
  // ==========================
  if (file.mimetype === "application/pdf") {

    const pdfText = await extractPdfText(file.buffer);

    result = await model.generateContent(
      `${prompt}

Document:

${pdfText}`
    );

  }

  // ==========================
  // IMAGE
  // ==========================
  else {

    const imagePart = {
      inlineData: {
        data: file.buffer.toString("base64"),
        mimeType: file.mimetype,
      },
    };

    result = await model.generateContent([
      prompt,
      imagePart,
    ]);

  }

  const text = result.response.text();

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);

};
const generatePriorityFromAI = async (caseId) => {

  const caseData = await Case.findById(caseId)
    .populate("assignedJudge", "fullName")
    .populate("assignedLawyer", "fullName");

  if (!caseData) {
    throw new ApiError(404, "Case not found");
  }

  const hearings = await Hearing.find({ caseId });

  const documents = await Document.find({ caseId });

  const prompt = `
You are an expert judiciary AI.

Analyze the following case.

Case:
${JSON.stringify(caseData, null, 2)}

Hearings:
${JSON.stringify(hearings, null, 2)}

Documents:
${JSON.stringify(documents, null, 2)}

Predict the case priority.

Possible priorities:
- Low
- Medium
- High
- Critical

Return ONLY valid JSON.

{
  "priority":"",
  "confidence":0,
  "reason":""
}
`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);

};
export const predictPriority = async (caseId) => {

  const existing = await AiPriority.findOne({ caseId });

  if (existing) {
    return existing;
  }

  const aiResult = await generatePriorityFromAI(caseId);

  const saved = await AiPriority.create({
    caseId,
    priority: aiResult.priority,
    confidence: aiResult.confidence,
    reason: aiResult.reason,
  });

  return saved;

};
export const getPriority = async (caseId) => {

  const priority = await AiPriority.findOne({ caseId });

  if (!priority) {
    throw new ApiError(404, "Priority prediction not found");
  }

  return priority;

};
export const regeneratePriority = async (caseId) => {

  const aiResult = await generatePriorityFromAI(caseId);

  const updated = await AiPriority.findOneAndUpdate(
    { caseId },
    {
      priority: aiResult.priority,
      confidence: aiResult.confidence,
      reason: aiResult.reason,
      generatedAt: new Date(),
      $inc: {
        regeneratedCount: 1,
      },
    },
    {
      new: true,
      upsert: true,
    }
  );

  return updated;

};
const generateHearingRecommendationFromAI = async (caseId) => {

  const caseData = await Case.findById(caseId)
    .populate("assignedJudge", "fullName")
    .populate("assignedLawyer", "fullName");

  if (!caseData) {
    throw new ApiError(404, "Case not found");
  }

  const hearings = await Hearing.find({ caseId });

  const documents = await Document.find({ caseId });

  const prompt = `
You are an AI Judicial Scheduling Assistant.

Analyze the following information.

Case:
${JSON.stringify(caseData, null, 2)}

Hearings:
${JSON.stringify(hearings, null, 2)}

Documents:
${JSON.stringify(documents, null, 2)}

Recommend:

- recommendedDate
- recommendedTime
- recommendedCourtroom
- recommendedPriority
- estimatedDuration
- reason

Return ONLY valid JSON.

{
  "recommendedDate":"2026-08-25",
  "recommendedTime":"11:00 AM",
  "recommendedCourtroom":"Court Room 2",
  "recommendedPriority":"Urgent",
  "estimatedDuration":"45 Minutes",
  "reason":""
}
`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);

};
export const generateHearingRecommendation = async (caseId) => {

  const existing = await AiHearingRecommendation.findOne({ caseId });

  if (existing) {
    return existing;
  }

  const aiResult = await generateHearingRecommendationFromAI(caseId);

  const saved = await AiHearingRecommendation.create({
    caseId,
    ...aiResult,
  });

  return saved;

};
export const getHearingRecommendation = async (caseId) => {

  const recommendation =
    await AiHearingRecommendation.findOne({ caseId });

  if (!recommendation) {
    throw new ApiError(
      404,
      "Recommendation not found"
    );
  }

  return recommendation;

};
export const regenerateHearingRecommendation = async (caseId) => {

  const aiResult =
    await generateHearingRecommendationFromAI(caseId);

  const updated =
    await AiHearingRecommendation.findOneAndUpdate(
      { caseId },
      {
        ...aiResult,
        generatedAt: new Date(),
        $inc: {
          regeneratedCount: 1,
        },
      },
      {
        new: true,
        upsert: true,
      }
    );

  return updated;

};
export const askLegalAssistant = async (caseId, question) => {

  const caseData = await Case.findById(caseId)
    .populate("assignedJudge", "fullName")
    .populate("assignedLawyer", "fullName");

  if (!caseData) {
    throw new ApiError(404, "Case not found");
  }

  const hearings = await Hearing.find({ caseId });

  const documents = await Document.find({ caseId });

  const summary = await AiSummary.findOne({ caseId });

  const priority = await AiPriority.findOne({ caseId });

  const recommendation =
    await AiHearingRecommendation.findOne({ caseId });

  const prompt = `
You are an AI Legal Assistant.

Answer the user's question ONLY using the provided case information.

Case:
${JSON.stringify(caseData, null, 2)}

Hearings:
${JSON.stringify(hearings, null, 2)}

Documents:
${JSON.stringify(documents, null, 2)}

AI Summary:
${JSON.stringify(summary, null, 2)}

AI Priority:
${JSON.stringify(priority, null, 2)}

AI Hearing Recommendation:
${JSON.stringify(recommendation, null, 2)}

User Question:
${question}

Rules:

- Give a concise and professional answer.
- Do not invent facts.
- If information is unavailable, clearly state that it is not available.
`;

  const result = await model.generateContent(prompt);

  const answer = result.response.text();

  const chat = await AiChat.create({
    caseId,
    question,
    answer,
  });

  return chat;
};