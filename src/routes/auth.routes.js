import { Router } from "express";
import {
  getUsers,
  register,
  verifyEmail,
  logIn,
} from "../controllers/auth.controllers.js";

const router = Router();

router.get("/", getUsers);

router.post("/register", register);

router.post("/verify", verifyEmail);

router.post("/login", logIn);

export default router;
