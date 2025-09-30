import express from "express";
import { updateProfile } from "../controllers/userController.js";
import { auth } from "../middlewares/authMiddleware.js";
import upload from "../utils/upload.js";

const router = express.Router();

router.put(
  "/update-profile",
  auth,
  upload.fields([
    { name: "certificate10", maxCount: 1 },
    { name: "certificate12", maxCount: 1 },
  ]),
  updateProfile
);

export default router;
