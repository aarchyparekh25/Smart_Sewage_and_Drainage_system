import { Router } from "express";
import { login, register, me, authMiddleware } from "../controller/user.controller.js";

const router = Router();

router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/auth/me", authMiddleware, me);

export default router;


