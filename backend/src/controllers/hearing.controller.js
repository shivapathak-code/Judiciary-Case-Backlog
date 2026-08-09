import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  scheduleHearing,
  getAllHearings,
  getHearingsByCase,
  getHearingById,
  updateHearing,
  deleteHearing,
} from "../services/hearing.service.js";

export const createHearing = asyncHandler(async (req, res) => {

    const hearing = await scheduleHearing({
        ...req.body,
        createdBy: req.user._id
    });

    res.status(201).json(
        new ApiResponse(
            201,
            "Hearing scheduled successfully",
            hearing
        )
    );

});
export const getHearings = asyncHandler(async (req, res) => {

    const hearings = await getAllHearings();

    res.status(200).json(
        new ApiResponse(
            200,
            "Hearings fetched successfully",
            hearings
        )
    );

});
export const getHearingsByCaseController = asyncHandler(async (req, res) => {

    const hearings = await getHearingsByCase(req.params.caseId);

    res.status(200).json(
        new ApiResponse(
            200,
            "Case hearings fetched successfully",
            hearings
        )
    );

});

export const getHearing = asyncHandler(async (req, res) => {
  const hearing = await getHearingById(req.params.id);

  res.status(200).json(
    new ApiResponse(200, "Hearing fetched successfully", hearing)
  );
});

export const updateHearingDetails = asyncHandler(async (req, res) => {
  const hearing = await updateHearing(
    req.params.id,
    req.body,
    req.user._id
  );

  res.status(200).json(
    new ApiResponse(200, "Hearing updated successfully", hearing)
  );
});

export const removeHearing = asyncHandler(async (req, res) => {
  await deleteHearing(req.params.id);

  res.status(200).json(
    new ApiResponse(200, "Hearing deleted successfully")
  );
});