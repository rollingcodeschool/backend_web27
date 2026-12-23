import { Router } from "express";
import {
  getUsers,
  register,
  verifyEmail,
} from "../controllers/auth.controllers.js";

const router = Router();

router.get("/", getUsers);

router.post("/register", register);

router.post("/verify", verifyEmail);

export default router;
