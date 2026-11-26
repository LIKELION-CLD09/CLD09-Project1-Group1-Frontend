import { Typography } from "@mui/material";
import { PageRootContainer } from "../_components/PageRootContainer";
import { cn } from "@/ui/utils/tailwind/cn";
import Image from "next/image";

export default function Page() {
  return (
    <PageRootContainer>
      <div
        className={cn(
          "border-ods__border flex w-full justify-start gap-4 border-b p-6 text-gray-700",
        )}
      >
        <Typography variant="h6">대시보드</Typography>
      </div>

      <section className={cn("flex w-full flex-col items-center")}>
        {/* 캘린더 섹션 */}
        <div className={cn("relative h-[400px] w-[800px]")}>
          <Image
            src="https://raw.githubusercontent.com/mikeham98/react-awesome-calendar/develop/assets/monthly.jpg"
            alt="calendar"
            fill
          />
        </div>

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
