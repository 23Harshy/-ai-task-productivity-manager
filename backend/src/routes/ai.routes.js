import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { taskAssist } from "../controllers/ai.controller.js";
const router = Router();
router.post("/assist", protect, taskAssist);
export default router;