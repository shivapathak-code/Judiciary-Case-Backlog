import express from "express";

import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import upload from "../middleware/upload.middleware.js";

import {
  uploadCaseDocument,
  getCaseDocuments,
  getDocument,
  removeDocument,
} from "../controllers/document.controller.js";

const router = express.Router();

// Upload Document
router.post(
  "/upload",
  protect,
  upload.single("document"),
  uploadCaseDocument
);

// Get Documents of One Case
router.get(
  "/case/:caseId",
  protect,
  getCaseDocuments
);

// Get Single Document
router.get(
  "/:id",
  protect,
  getDocument
);

// Delete Document
router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  removeDocument
);

export default router;