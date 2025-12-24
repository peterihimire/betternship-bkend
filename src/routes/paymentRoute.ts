import { Router } from "express";

import {
  getPayments,
  createPayment,
  updatePayment,
  deletePayment,
} from "../controllers/paymentController";

const router = Router();

router.get("/payments", getPayments);
router.post("/payments", createPayment);
router.patch("/payments/:id", updatePayment);
router.delete("/payments/:id", deletePayment);

export default router;
