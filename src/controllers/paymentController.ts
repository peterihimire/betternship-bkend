import { RequestHandler } from "express";
import { validationResult } from "express-validator";
import BaseError from "../utils/base-error";
import { httpStatusCodes } from "../utils/http-status-codes";
import * as paymentService from "../services/paymentService";

export const getPayments: RequestHandler = (req, res, next) => {
  try {
    const payments = paymentService.getAllPayments();
    res.status(200).json({ status: "success", data: payments });
  } catch (error: any) {
    next(error);
  }
};
export const createPayment: RequestHandler = (req, res, next) => {
  try {
    const { amount, description } = req.body;
    const payment = paymentService.addPayment({ amount, description })
    res.status(201).json({ status: "success", data: payment });
  } catch (error: any) {
    next(error);
  }
}

export const updatePayment: RequestHandler = (req, res, next) => { 
  try {
    const id = Number(req.params.id);
    const updated = paymentService.editPayment(id, req.body);
    if (!updated) {
      return res.status(404).json({ status: "error", message: "Payment not found" });
    }
    res.status(200).json({ status: "success", data: updated });
  } catch (error: any) {
    next(error);
  }
}

export const deletePayment: RequestHandler = (req, res, next) => { 
  try {
    const id = Number(req.params.id);
    const deleted = paymentService.deletePayment(id);
    if (!deleted) {
      return res.status(404).json({ status: "error", message: "Payment not found" });
    }
    res.status(200).json({ status: "success", message: "Payment deleted successfully" });
  } catch (error: any) {
    next(error);
  }
}