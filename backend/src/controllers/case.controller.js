import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  createCase,
  getAllCases,
  getCaseById,
  updateCase,
  deleteCase,
} from "../services/case.service.js";
export const createNewCase = asyncHandler(async (req, res) => {
  const caseData = {
    ...req.body,
    createdBy: req.user._id,
  };

  const newCase = await createCase(caseData);

  res.status(201).json(
    new ApiResponse(
      201,
      "Case created successfully",
      newCase
    )
  );
});

export const getCases = asyncHandler(async(req,res)=>{

    const result = await getAllCases(req.query);

    res.status(200).json(
        new ApiResponse(
            200,
            "Cases fetched successfully",
            result
        )
    );

});
export const getCase = asyncHandler(async(req,res)=>{

    const result = await getCaseById(req.params.id);

    res.status(200).json(
        new ApiResponse(
            200,
            "Case fetched successfully",
            result
        )
    );

});

export const updateCaseDetails = asyncHandler(async(req,res)=>{

    const result = await updateCase(
        req.params.id,
        req.body,
        req.user._id
    );

    res.status(200).json(
        new ApiResponse(
            200,
            "Case updated successfully",
            result
        )
    );

});
export const removeCase = asyncHandler(async(req,res)=>{

    await deleteCase(req.params.id);

    res.status(200).json(
        new ApiResponse(
            200,
            "Case deleted successfully"
        )
    );

});