import { TransactionType } from "@/domain/transaction/type";

export type TransactionDto = {
  id: number;
  date: string;
  category: string;
  type: TransactionType;
  amount: number;
  memo: string;
  createdAt: string;
  updatedAt: string;
};
