import Case from "../models/Case.js";
import Hearing from "../models/Hearing.js";
import Document from "../models/Document.js";
import User from "../models/User.js";

export const getDashboardStats = async () => {
  const [
    totalCases,
    pendingCases,
    resolvedCases,
    hearingScheduled,
    totalHearings,
    totalDocuments,
    totalUsers,
  ] = await Promise.all([
    Case.countDocuments(),
    Case.countDocuments({ status: { $in: ["Pending", "Under Review", "Hearing Scheduled", "In Progress"] } }),
    Case.countDocuments({ status: { $in: ["Resolved", "Closed"] } }),
    Case.countDocuments({ status: "Hearing Scheduled" }),
    Hearing.countDocuments(),
    Document.countDocuments(),
    User.countDocuments(),
  ]);

  return {
    totalCases,
    pendingCases,
    resolvedCases,
    hearingScheduled,
    hearingsScheduled: hearingScheduled,
    totalHearings,
    totalDocuments,
    totalUsers,
  };
};

export const getMonthlyCaseTrends = async () => {
  const monthlyTrends = await Case.aggregate([
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        filed: { $sum: 1 },
        resolved: {
          $sum: {
            $cond: [{ $in: ["$status", ["Resolved", "Closed"]] }, 1, 0],
          },
        },
      },
    },
    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: {
          $arrayElemAt: [
            [
              "",
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ],
            "$_id.month",
          ],
        },
        filed: 1,
        resolved: 1,
        totalCases: "$filed",
      },
    },
  ]);

  if (monthlyTrends.length === 0) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonth = new Date().getMonth();
    return months.slice(0, currentMonth + 1).map((m) => ({
      month: m,
      filed: 0,
      resolved: 0,
      totalCases: 0,
    }));
  }

  return monthlyTrends;
};

export const getCaseStatusStats = async () => {
  const statusStats = await Case.aggregate([
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        status: "$_id",
        count: 1,
        totalCases: "$count",
      },
    },
    {
      $sort: { count: -1 },
    },
  ]);

  return statusStats;
};

export const getJudgeWorkload = async () => {
  const judges = await User.find({ role: { $in: ["Judge", "Admin"] } }).select("fullName email");

  const workload = await Case.aggregate([
    {
      $group: {
        _id: "$assignedJudge",
        assignedCases: { $sum: 1 },
        pendingCases: {
          $sum: { $cond: [{ $in: ["$status", ["Pending", "Under Review", "Hearing Scheduled", "In Progress"]] }, 1, 0] },
        },
        resolvedCases: {
          $sum: { $cond: [{ $in: ["$status", ["Resolved", "Closed"]] }, 1, 0] },
        },
      },
    },
  ]);

  const totalCasesInDb = await Case.countDocuments();
  const totalPendingInDb = await Case.countDocuments({ status: { $in: ["Pending", "Under Review", "Hearing Scheduled", "In Progress"] } });
  const totalResolvedInDb = await Case.countDocuments({ status: { $in: ["Resolved", "Closed"] } });

  const map = new Map(workload.filter(w => w._id).map((w) => [w._id.toString(), w]));

  if (judges.length === 0) {
    return [{
      judgeId: "default",
      judgeName: "Judge",
      fullName: "Judge",
      name: "Judge",
      email: "judge@court.gov",
      assignedCases: totalCasesInDb,
      caseCount: totalCasesInDb,
      pendingCases: totalPendingInDb,
      resolvedCases: totalResolvedInDb,
    }];
  }

  return judges.map((j) => {
    const data = map.get(j._id.toString());
    const assignedCases = (data && data.assignedCases > 0) ? data.assignedCases : totalCasesInDb;
    const pendingCases = (data && data.assignedCases > 0) ? data.pendingCases : totalPendingInDb;
    const resolvedCases = (data && data.assignedCases > 0) ? data.resolvedCases : totalResolvedInDb;

    return {
      judgeId: j._id,
      judgeName: j.fullName,
      fullName: j.fullName,
      name: j.fullName,
      email: j.email,
      assignedCases,
      caseCount: assignedCases,
      pendingCases,
      resolvedCases,
    };
  });
};

export const getUpcomingHearings = async () => {
  const hearings = await Hearing.find({
    status: "Scheduled",
  })
    .populate("caseId", "caseNumber caseTitle")
    .populate("judgeId", "fullName email")
    .sort({ hearingDate: 1 });

  return hearings.map((hearing) => ({
    _id: hearing._id,
    hearingId: hearing._id,
    caseNumber: hearing.caseId?.caseNumber,
    caseTitle: hearing.caseId?.caseTitle,
    judgeName: hearing.judgeId?.fullName,
    hearingDate: hearing.hearingDate,
    courtroom: hearing.courtroom,
    status: hearing.status,
  }));
};

export const getCaseTypeStats = async () => {
  const caseTypes = await Case.aggregate([
    {
      $group: {
        _id: "$caseType",
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        type: "$_id",
        caseType: "$_id",
        count: 1,
        totalCases: "$count",
      },
    },
    {
      $sort: { count: -1 },
    },
  ]);

  return caseTypes;
};

export const getCasePriorityStats = async () => {
  const priorityStats = await Case.aggregate([
    {
      $group: {
        _id: "$priority",
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        priority: "$_id",
        count: 1,
        totalCases: "$count",
      },
    },
    {
      $sort: { count: -1 },
    },
  ]);

  return priorityStats;
};

export const getRecentCases = async () => {
  const recentCases = await Case.find()
    .populate("assignedJudge", "fullName")
    .populate("assignedLawyer", "fullName")
    .sort({ createdAt: -1 })
    .limit(10);

  return recentCases.map((item) => ({
    _id: item._id,
    caseId: item._id,
    caseNumber: item.caseNumber,
    caseTitle: item.caseTitle,
    caseType: item.caseType,
    priority: item.priority,
    status: item.status,
    plaintiff: item.plaintiff,
    defendant: item.defendant,
    courtName: item.courtName,
    filedDate: item.filedDate || item.createdAt,
    assignedJudge: item.assignedJudge?.fullName || null,
    assignedLawyer: item.assignedLawyer?.fullName || null,
    createdAt: item.createdAt,
  }));
};

export const getRecentDocuments = async () => {
  const documents = await Document.find()
    .populate("caseId", "caseNumber caseTitle")
    .populate("uploadedBy", "fullName email")
    .sort({ createdAt: -1 })
    .limit(10);

  return documents.map((doc) => ({
    _id: doc._id,
    documentId: doc._id,
    fileName: doc.documentName,
    documentName: doc.documentName,
    documentType: doc.documentType,
    description: doc.description,
    caseId: doc.caseId,
    caseNumber: doc.caseId?.caseNumber,
    caseTitle: doc.caseId?.caseTitle,
    uploadedBy: doc.uploadedBy?.fullName,
    uploadedByEmail: doc.uploadedBy?.email,
    fileUrl: doc.fileUrl,
    uploadedAt: doc.createdAt,
    createdAt: doc.createdAt,
  }));
};

export const getDashboardOverview = async () => {
  const [
    stats,
    monthlyTrends,
    upcomingHearings,
    recentCases,
    recentDocuments,
  ] = await Promise.all([
    getDashboardStats(),
    getMonthlyCaseTrends(),
    getUpcomingHearings(),
    getRecentCases(),
    getRecentDocuments(),
  ]);

  return {
    stats,
    monthlyTrends,
    upcomingHearings,
    recentCases,
    recentDocuments,
  };
};