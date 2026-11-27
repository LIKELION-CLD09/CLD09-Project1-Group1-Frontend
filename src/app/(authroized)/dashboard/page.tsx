"use client";

import { cn } from "@/ui/utils/tailwind/cn";

import dynamic from "next/dynamic";
import { PageRootContainer } from "../_components/PageRootContainer";
import { IncomeExpenseChart } from "./_components/IncomeExpenseChart";
import { Typography } from "@mui/material";

const CustomCalendar = dynamic(
  async () =>
    import("./_components/CustomCalendar").then((mod) => mod.CustomCalendar),
  { ssr: false },
);

export default function Page() {
  return (
    <PageRootContainer>
      <section className={cn("flex w-full flex-col items-center gap-15 py-12")}>
        {/* 차트 섹션 */}
        <div className={cn("relative h-[400px] w-full")}>
          <Typography className={cn("text-2xl font-bold text-gray-600")}>
            수입/지출 차트
          </Typography>

          <IncomeExpenseChart />
        </div>

        {/* 캘린더 섹션 */}
        <div className={cn("relative w-full")}>
          <Typography className={cn("text-2xl font-bold text-gray-600")}>
            월간 캘린더
          </Typography>

          <CustomCalendar />
        </div>
      </section>
    </PageRootContainer>
  );
}
