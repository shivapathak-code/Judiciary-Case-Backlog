import express from "express";
import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import {
  dashboardStats,
  monthlyCaseTrends,
  caseStatusStats,
  judgeWorkload,
  upcomingHearings,
  caseTypeStats,
  casePriorityStats,
  recentCases,
  recentDocuments,
  dashboardOverview,
} from "../controllers/dashboard.controller.js";

const router = express.Router();

const allRoles = authorize("Admin", "Judge", "Lawyer", "Clerk");

router.get("/stats", protect, allRoles, dashboardStats);
router.get("/monthly-case-trends", protect, allRoles, monthlyCaseTrends);
router.get("/case-status", protect, allRoles, caseStatusStats);
router.get("/judge-workload", protect, allRoles, judgeWorkload);
router.get("/upcoming-hearings", protect, allRoles, upcomingHearings);
router.get("/case-types", protect, allRoles, caseTypeStats);
router.get("/case-priority", protect, allRoles, casePriorityStats);
router.get("/recent-cases", protect, allRoles, recentCases);
router.get("/recent-documents", protect, allRoles, recentDocuments);
router.get("/overview", protect, allRoles, dashboardOverview);

export default router;