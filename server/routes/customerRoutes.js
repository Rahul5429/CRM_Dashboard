import express from "express";
import {
  getCustomers,
  addCustomer,
} from "../controllers/customerController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getCustomers);
router.post("/", authMiddleware, addCustomer);

export default router;
