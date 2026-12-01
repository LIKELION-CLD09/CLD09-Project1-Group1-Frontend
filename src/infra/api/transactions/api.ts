import { AxiosResponse } from "axios";

import { axiosClient } from "@/infra/base/client/client";

import { CreateTransactionInput } from "./dto/create.input";
import { SearchTransactionsInput } from "./dto/search.input";
import { TransactionDto } from "./dto/transaction.dto";
import { UpdateTransactionInput } from "./dto/update.input";

export class TransactionsApi {
  /**
   * 거래내역 조회
   */
  static async getTransaction(id: number) {
    const response = await axiosClient.get<AxiosResponse<TransactionDto>>(
      `/api/v1/transactions/${id}`,
    );

    return response.data.data;
  }

  /**
   * 거래내역 생성
   */
  static async createTransaction(input: CreateTransactionInput) {
    const res = await axiosClient.post<AxiosResponse<number>>(
      "/api/v1/transactions",
      input,
    );

    return res.data.data;
  }

  /**
   * 거래내역 수정
   */
  static async updateTransaction(id: number, input: UpdateTransactionInput) {
    const res = await axiosClient.put<AxiosResponse<number>>(
      `/api/v1/transactions/${id}`,
      input,
    );

    return res.data.data;
  }

  /**
   * 거래내역 삭제
   */
  static async deleteTransaction(id: number) {
    const res = await axiosClient.delete<AxiosResponse<number>>(
      `/api/v1/transactions/${id}`,
    );

    return res.data.data;
  }

  /**
   * 거래내역 검색
   */
  static async searchTransactions(input?: SearchTransactionsInput) {
    const res = await axiosClient.get<AxiosResponse<TransactionDto[]>>(
      `/api/v1/transactions`,
      { params: input },
    );

    return res.data.data;
  }
}
