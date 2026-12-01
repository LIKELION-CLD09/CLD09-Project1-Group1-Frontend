export type TransactionDto = {
  id: number;
  date: string;
  category: string;
  type: "INCOME" | "EXPENSES";
  amount: number;
  memo: string;
  createdAt: string;
  updatedAt: string;
};
