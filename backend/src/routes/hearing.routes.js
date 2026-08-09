import express from "express";
import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { createHearing , getHearings ,getHearingsByCaseController ,getHearing ,updateHearingDetails ,removeHearing} from "../controllers/hearing.controller.js";

const router = express.Router();

router.post("/", protect, createHearing);
router.get("/", protect, getHearings);
router.get("/:id", protect, getHearing);
router.get("/case/:caseId", protect, getHearingsByCaseController);
router.put("/:id", protect, updateHearingDetails);
router.delete(
  "/:id",
  protect,
  authorize("Admin"),
  removeHearing
);

export default router;