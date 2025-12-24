import * as paymentRepo from "../repositories/paymentRepository";

export const getAllPayments = () => {
  return paymentRepo.getAllPayments();
};

export const addPayment = (data: { amount: number; description: string }) => {
  const newPayment = {
    id: Date.now(),
    amount: data.amount,
    description: data.description,
    date: new Date().toISOString().split("T")[0],
  };
  return paymentRepo.createPayment(newPayment);
};

export const editPayment = (
  id: number,
  data: { amount?: number; description?: string }
) => {
  return paymentRepo.updatePayment(id, data);
};
export const deletePayment = (id: number) => {
  return paymentRepo.deletePayment(id);
};
