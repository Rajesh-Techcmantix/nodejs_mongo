import { Router } from "express";
const router = Router();
import {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customer.controller.js";
import { verifyToken } from "../middleware/auth.js";

router.get("/", verifyToken, getCustomers);
router.get("/:id", verifyToken, getCustomer);
router.post("/", verifyToken, createCustomer);
router.put("/:id", verifyToken, updateCustomer);
router.delete("/:id", verifyToken, deleteCustomer);

export default router;
