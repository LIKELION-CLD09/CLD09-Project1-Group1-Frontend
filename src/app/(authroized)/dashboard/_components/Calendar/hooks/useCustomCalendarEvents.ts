import { format } from "date-fns";
import { useQueryState } from "nuqs";

import { TransactionsApi } from "@/infra/api/transactions/api";
import { useQuery } from "@tanstack/react-query";

/**
 * 데이터를 불러와서 날짜로 그룹화하고, 연월별 개수 리턴
 */
export const useCustomCalendarEvents = () => {
  const [yearMonth] = useQueryState("yearMonth", {
    defaultValue: format(new Date(), "yyyy-MM"),
  });

  const { data } = useQuery({
    queryKey: ["transactions", yearMonth],
    queryFn: () =>
      TransactionsApi.searchTransactions({
        yearMonth,
      }),
  });

  const events =
    data?.map((transaction) => ({
      title: transaction.category,
      date: transaction.date,
    })) || [];

  return Helper.toTitleWithCount(events);
};

class Helper {
  static toTitleWithCount(events: { date: string }[]) {
    const dateWithCounts = events.reduce(
      (acc, { date }) => {
        // 누적에 없는 날짜는 0으로 초기화
        if (!acc[date]) {
          acc[date] = 0;
        }

        // 날짜별 개수 증가
        acc[date]++;

        return acc;
      },
      {} as Record<string, number>,
    );

    return Object.entries(dateWithCounts).map(([date, count]) => ({
      title: `${count}건`,
      date,
    }));
  }
}
