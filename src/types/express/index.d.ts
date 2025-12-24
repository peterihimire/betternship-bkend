import express from "express";
import { IPayment } from "../../models/Payment";

// This works with the verify-token file
declare global {
  namespace Express {
    interface Request {
      payment?: IPayment;
    }
  }
}
