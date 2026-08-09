import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  uploadDocument,
  getDocumentsByCase,
  getDocumentById,
  deleteDocument,
} from "../services/document.service.js";

// Upload
export const uploadCaseDocument = asyncHandler(async (req, res) => {

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded",
    });
  }

  const document = await uploadDocument({
    caseId: req.body.caseId,
    uploadedBy: req.user._id,
    documentName: req.body.documentName || req.file.originalname,
    documentType: req.body.documentType || 'Other',
    description: req.body.description || '',
    fileUrl: req.file.path || req.file.secure_url || req.file.url,
    publicId: req.file.filename || req.file.public_id,
    fileSize: req.file.size,
    mimeType: req.file.mimetype,
  });

  res.status(201).json(
    new ApiResponse(201, "Document uploaded successfully", document)
  );
});

// Get Documents by Case
export const getCaseDocuments = asyncHandler(async (req, res) => {

  const documents = await getDocumentsByCase(req.params.caseId);

  res.status(200).json(
    new ApiResponse(200, "Documents fetched successfully", documents)
  );
});

// Get Single Document
export const getDocument = asyncHandler(async (req, res) => {

  const document = await getDocumentById(req.params.id);

  res.status(200).json(
    new ApiResponse(200, "Document fetched successfully", document)
  );
});

// Delete Document
export const removeDocument = asyncHandler(async (req, res) => {

  await deleteDocument(req.params.id);

  res.status(200).json(
    new ApiResponse(200, "Document deleted successfully")
  );
});