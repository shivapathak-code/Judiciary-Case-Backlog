import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { getDashboardStats,
  getMonthlyCaseTrends,
  getCaseStatusStats,
  getJudgeWorkload,
  getUpcomingHearings,
  getCaseTypeStats,
  getCasePriorityStats,
  getRecentCases,
  getRecentDocuments,
  getDashboardOverview

} from "../services/dashboard.service.js";

export const dashboardStats = asyncHandler(async (req, res) => {

  const stats = await getDashboardStats();

  res.status(200).json(
    new ApiResponse(
      200,
      "Dashboard statistics fetched successfully",
      stats
    )
  );
});

export const monthlyCaseTrends = asyncHandler(async (req, res) => {

  const result = await getMonthlyCaseTrends();

  res.status(200).json(
    new ApiResponse(
      200,
      "Monthly case trends fetched successfully",
      result
    )
  );

});

export const caseStatusStats = asyncHandler(async (req, res) => {

  const result = await getCaseStatusStats();

  res.status(200).json(
    new ApiResponse(
      200,
      "Case status statistics fetched successfully",
      result
    )
  );

});

export const judgeWorkload = asyncHandler(async (req, res) => {

  const result = await getJudgeWorkload();

  res.status(200).json(
    new ApiResponse(
      200,
      "Judge workload fetched successfully",
      result
    )
  );

});
export const upcomingHearings = asyncHandler(async (req, res) => {

  const result = await getUpcomingHearings();

  res.status(200).json(
    new ApiResponse(
      200,
      "Upcoming hearings fetched successfully",
      result
    )
  );

});

export const caseTypeStats = asyncHandler(async (req, res) => {

  const result = await getCaseTypeStats();

  res.status(200).json(
    new ApiResponse(
      200,
      "Case type statistics fetched successfully",
      result
    )
  );

});

export const casePriorityStats = asyncHandler(async (req, res) => {

  const result = await getCasePriorityStats();

  res.status(200).json(
    new ApiResponse(
      200,
      "Case priority statistics fetched successfully",
      result
    )
  );

});
export const recentCases = asyncHandler(async (req, res) => {

  const result = await getRecentCases();

  res.status(200).json(
    new ApiResponse(
      200,
      "Recent cases fetched successfully",
      result
    )
  );

});
export const recentDocuments = asyncHandler(async (req, res) => {

  const result = await getRecentDocuments();

  res.status(200).json(
    new ApiResponse(
      200,
      "Recent documents fetched successfully",
      result
    )
  );

});
export const dashboardOverview = asyncHandler(async (req, res) => {

  const result = await getDashboardOverview();

  res.status(200).json(
    new ApiResponse(
      200,
      "Dashboard overview fetched successfully",
      result
    )
  );

});