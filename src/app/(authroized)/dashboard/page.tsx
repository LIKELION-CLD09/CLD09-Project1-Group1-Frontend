"use client";

import { cn } from "@/ui/utils/tailwind/cn";

import dynamic from "next/dynamic";
import { PageRootContainer } from "../_components/PageRootContainer";
import { IncomeExpenseChart } from "./_components/IncomeExpenseChart";
import { Typography } from "@mui/material";

const CustomCalendar = dynamic(
  async () =>
    import("./_components/Calendar/CustomCalendar").then(
      (mod) => mod.CustomCalendar,
    ),
  { ssr: false },
);

export default function Page() {
  return (
    <PageRootContainer>
      <section
        className={cn("flex w-full flex-col items-center gap-20 pt-12 pb-20")}
      >
        {/* 차트 섹션 */}
        <div className={cn("relative flex h-[400px] w-full flex-col gap-4")}>
          <Typography className={cn("text-2xl font-bold text-gray-600")}>
            수입/지출 차트
          </Typography>

          <div
            className={cn(
              "border-ods__border flex h-full w-full overflow-hidden rounded-[20px] border pt-10 pb-6 pl-4",
            )}
          >
            <IncomeExpenseChart />
          </div>
        </div>

        {/* 캘린더 섹션 */}
        <div className={cn("relative flex w-full flex-col gap-4")}>
          <Typography className={cn("text-2xl font-bold text-gray-600")}>
            월간 캘린더
          </Typography>

          <div
            className={cn(
              "border-ods__border flex h-full w-full overflow-hidden rounded-[20px] border",
            )}
          >
            <CustomCalendar />
          </div>
        </div>
      </section>
    </PageRootContainer>
  );
}
