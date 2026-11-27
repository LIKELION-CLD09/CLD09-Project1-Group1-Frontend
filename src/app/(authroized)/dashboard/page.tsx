"use client";

import Image from "next/image";

import { cn } from "@/ui/utils/tailwind/cn";

import dynamic from "next/dynamic";
import { PageRootContainer } from "../_components/PageRootContainer";

const CustomCalendar = dynamic(
  async () =>
    import("./_components/CustomCalendar").then((mod) => mod.CustomCalendar),
  { ssr: false },
);

export default function Page() {
  return (
    <PageRootContainer>
      <section className={cn("flex w-full flex-col items-center")}>
        {/* 캘린더 섹션 */}
        <div className={cn("relative w-full")}>
          <CustomCalendar />
        </div>

        <div className="h-[600px]"></div>

        {/* 차트 섹션 */}
        <div className={cn("relative h-[400px] w-[800px]")}>
          <Image
            src="https://user-images.githubusercontent.com/1454752/29993250-51208336-8fcf-11e7-9723-a392f307a98d.jpg"
            alt="chart"
            fill
          />
        </div>
      </section>
    </PageRootContainer>
  );
}
