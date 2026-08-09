import Document from "../models/Document.js";
import Case from "../models/Case.js";
import ApiError from "../utils/ApiError.js";
import cloudinary from "../config/cloudinary.js";

// Upload Document
export const uploadDocument = async (data) => {

  console.log("Received Data:", data);

  const caseExists = await Case.findById(data.caseId);

  if (!caseExists) {
    throw new ApiError(404, "Case not found");
  }

  const document = await Document.create(data);

  console.log("Saved Document:", document);

  return document;
};

// Get All Documents of a Case
export const getDocumentsByCase = async (caseId) => {
  return await Document.find({
    caseId,
    isActive: true,
  })
    .populate("uploadedBy", "fullName email role")
    .sort({ createdAt: -1 });
};

// Get Single Document
export const getDocumentById = async (id) => {
  const document = await Document.findById(id)
    .populate("uploadedBy", "fullName email role");

  if (!document) {
    throw new ApiError(404, "Document not found");
  }

  return document;
};

// Delete Document
export const deleteDocument = async (id) => {
  const document = await Document.findById(id);

  if (!document) {
    throw new ApiError(404, "Document not found");
  }

  await cloudinary.uploader.destroy(document.publicId, {
    resource_type: "image",
  });

  await Document.findByIdAndDelete(id);

  return true;
};