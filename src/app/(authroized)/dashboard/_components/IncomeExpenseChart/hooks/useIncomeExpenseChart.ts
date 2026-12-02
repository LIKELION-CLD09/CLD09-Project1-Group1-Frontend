import { format } from "date-fns";
import { groupBy, sortBy, sumBy } from "es-toolkit";
import { useMemo } from "react";

import { TransactionType } from "@/domain/transaction/type";
import { TransactionsApi } from "@/infra/api/transactions/api";
import { useQuery } from "@tanstack/react-query";

/**
 * 수입/지출 차트 데이터 조회
 */
export const useIncomeExpenseChart = () => {
  const { data } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => TransactionsApi.searchTransactions(),
  });

  // 월별 그룹화
  const groupedByDate = groupBy(
    data ?? [],
    (it) => format(it.date, "yyyy-MM"), //
  );

  // data 를 IncomeExpenseSource[] 로 변환
  const incomeExpenseSource = Object.entries(groupedByDate).map(
    ([ym, transactions]) => {
      const [year, month] = ym.split("-");

      const incomeTransactions = transactions.filter(
        (it) => it.type === TransactionType.INCOME,
      );
      const expenseTransactions = transactions.filter(
        (it) => it.type === TransactionType.EXPENSES,
      );

      const totalIncomeAmount = sumBy(incomeTransactions, (it) => it.amount);
      const totalExpenseAmount = sumBy(expenseTransactions, (it) => it.amount);
      const totalCount = transactions.length;

      return {
        year: +year,
        month: +month,
        income: totalIncomeAmount,
        expense: totalExpenseAmount,
        count: totalCount,
      };
    },
  );

  /**
   * 차트 데이터 변환
   */
  const chartData = useMemo(() => {
    const sorted = sortBy(
      incomeExpenseSource,
      [(it) => it.year, (it) => it.month], //
    );

    return sorted.map((item) => {
      const month = String(item.month).padStart(2, "0");
      const label = `${item.year}-${month}`;

      return {
        ...item,
        label,
        xAxisLabel: label,
      };
    });
  }, [incomeExpenseSource]);

  return {
    chartData,
  };
};
