import Case from "../models/Case.js";
import ApiError from "../utils/ApiError.js";
import generateCaseNumber from "../utils/generateCaseNumber.js";

export const createCase = async (caseData) => {
  caseData.caseNumber = await generateCaseNumber();
  const newCase = await Case.create(caseData);
  return newCase;
};

export const getAllCases = async (query = {}) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }

  if (query.priority) {
    filter.priority = query.priority;
  }

  if (query.caseType) {
    filter.caseType = query.caseType;
  }

  if (query.search) {
    filter.$or = [
      { caseTitle: { $regex: query.search, $options: "i" } },
      { caseNumber: { $regex: query.search, $options: "i" } },
      { plaintiff: { $regex: query.search, $options: "i" } },
      { defendant: { $regex: query.search, $options: "i" } },
    ];
  }

  const cases = await Case.find(filter)
    .populate("assignedJudge", "fullName email")
    .populate("assignedLawyer", "fullName email")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Case.countDocuments(filter);

  return {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    cases,
  };
};

export const getCaseById = async (id) => {
  const singleCase = await Case.findById(id)
    .populate("assignedJudge")
    .populate("assignedLawyer")
    .populate("createdBy", "fullName");

  if (!singleCase) {
    throw new ApiError(404, "Case not found");
  }

  return singleCase;
};

export const updateCase = async (id, data, userId) => {
  data.updatedBy = userId;

  const updated = await Case.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!updated) {
    throw new ApiError(404, "Case not found");
  }

  return updated;
};

export const deleteCase = async (id) => {
  const deleted = await Case.findByIdAndDelete(id);

  if (!deleted) {
    throw new ApiError(404, "Case not found");
  }
};