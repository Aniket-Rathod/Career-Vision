import express from "express";
import { adviseCareerPath } from "../controllers/careerController.js";

import { auth } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/career-advice", auth, adviseCareerPath);

export default router;
