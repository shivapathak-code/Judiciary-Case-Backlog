import Hearing from "../models/Hearing.js";
import Case from "../models/Case.js";
import ApiError from "../utils/ApiError.js";

export const scheduleHearing = async (data) => {
  const caseData = await Case.findById(data.caseId);

  if (!caseData) {
    throw new ApiError(404, "Case not found");
  }

  const hearingData = {
    ...data,
    courtroom: data.courtroom || data.courtRoom || "Court Room 1",
    judgeId: data.judgeId || caseData.assignedJudge || data.createdBy,
    remarks: data.remarks || data.notes || "",
  };

  const hearing = await Hearing.create(hearingData);

  await Case.findByIdAndUpdate(data.caseId, {
    status: "Hearing Scheduled",
    nextHearingDate: data.hearingDate,
    assignedJudge: hearingData.judgeId,
  });

  return hearing;
};

export const getAllHearings = async () => {
  return await Hearing.find()
    .populate("caseId", "caseNumber caseTitle")
    .populate("judgeId", "fullName email")
    .sort({ hearingDate: 1 });
};

export const getHearingsByCase = async (caseId) => {
  return await Hearing.find({ caseId })
    .populate("judgeId", "fullName email")
    .sort({ hearingDate: -1 });
};

export const getHearingById = async (id) => {
  const hearing = await Hearing.findById(id)
    .populate("caseId")
    .populate("judgeId", "fullName email");

  if (!hearing) {
    throw new ApiError(404, "Hearing not found");
  }

  return hearing;
};

export const updateHearing = async (id, data, userId) => {
  data.updatedBy = userId;

  if (data.courtRoom && !data.courtroom) {
    data.courtroom = data.courtRoom;
  }
  if (data.notes && !data.remarks) {
    data.remarks = data.notes;
  }

  const hearing = await Hearing.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!hearing) {
    throw new ApiError(404, "Hearing not found");
  }

  return hearing;
};

export const deleteHearing = async (id) => {
  const hearing = await Hearing.findByIdAndDelete(id);

  if (!hearing) {
    throw new ApiError(404, "Hearing not found");
  }

  return hearing;
};