import express from "express";
import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { createNewCase ,getCases ,getCase ,updateCaseDetails ,removeCase } from "../controllers/case.controller.js";

const router = express.Router();

router.post("/", protect, createNewCase);
router.get("/",protect,getCases);
router.get("/:id",protect,getCase);
router.put("/:id",protect,updateCaseDetails);
router.delete(
    "/:id",
    protect,
    authorize("Admin"),
    removeCase
);

export default router;