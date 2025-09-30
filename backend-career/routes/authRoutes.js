import { Router } from "express";
const router = Router();

import { usrRegister, usrLogin } from "../controllers/authContoller.js";
import upload from "../utils/upload.js";

router.post(
  "/student-register",
  upload.fields([
    { name: "certificate10", maxCount: 1 },
    { name: "certificate12", maxCount: 1 },
  ]),
  usrRegister
);

router.post("/student-login", usrLogin);

export default router;
