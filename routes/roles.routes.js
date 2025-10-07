import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { createRole, getAllRoles } from "../controllers/roles.controller.js";

const router = Router();

router.get("/", verifyToken, getAllRoles);
router.post("/", verifyToken, createRole);

export default router;
