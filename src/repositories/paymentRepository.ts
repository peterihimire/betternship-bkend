import { Payment } from "../models/Payment";

let payments: Payment[] = [
  {
    id: 1,
    amount: 100,
    description: "Payment for invoice #1234",
    date: "2025-12-24",
  },
  {
    id: 2,
    amount: 200,
    description: "Payment for invoice #123",
    date: "2025-12-23",
  },
  {
    id: 3,
    amount: 300,
    description: "Payment for invoice #12",
    date: "2025-12-22",
  },
];

export const getAllPayments = (): Payment[] => {
  return payments;
};

export const createPayment = (payment: Payment): Payment => {
  payments.push(payment);
  return payment;
};

export const updatePayment = (
  id: number,
  data: Partial<Pick<Payment, "amount" | "description">>
): Payment | null => {
  const payment = payments.find((pay) => pay.id === id);
  if (!payment) {
    return null;
  }
  if (data.amount !== undefined) payment.amount = data.amount;
  if (data.description !== undefined) payment.description = data.description;
  return payment;
};

export const deletePayment = (id: number): boolean => {
  const lengthBefore = payments.length;
  payments = payments.filter((pay) => pay.id !== id);
  return payments.length < lengthBefore;
};
