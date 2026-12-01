import Link from "next/link";

import { Logo } from "@/ui/components/Logo";
import { cn } from "@/ui/utils/tailwind/cn";
import { DashboardRounded } from "@mui/icons-material";
import { Button, Typography } from "@mui/material";

/**
 * Left Navigation Bar
 */
export const LNB = () => {
  return (
    <div
      className={cn(
        "border-ods__border flex w-60 shrink-0 flex-col items-start justify-start gap-10 border-r px-3 py-2",
      )}
    >
      <div className={cn("flex w-full items-center justify-center")}>
        <Link
          href="/"
          className="flex h-fit w-full items-center justify-center"
        >
          <div className="flex h-full w-[120px] items-center justify-center">
            <Logo />
          </div>
        </Link>
      </div>

      <div
        className={cn(
          "flex h-full w-full flex-col items-start justify-start gap-5",
        )}
      >
        <Button
          color="primary"
          className={cn("flex w-full items-center justify-start gap-2")}
        >
          <DashboardRounded />

          <Typography variant="body1">대시보드</Typography>
        </Button>
      </div>
    </div>
  );
};
