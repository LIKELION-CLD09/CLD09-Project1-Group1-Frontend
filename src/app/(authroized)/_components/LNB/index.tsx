import Link from "next/link";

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
        "flex w-60 shrink-0 flex-col items-start justify-start gap-5 px-3 py-2",
      )}
    >
      <Link href="/">
        <Typography variant="h6">Logo</Typography>
      </Link>

      <div
        className={cn(
          "flex h-full w-full flex-col items-start justify-start gap-5",
        )}
      >
        <Button className={cn("flex w-full items-center justify-start gap-2")}>
          <DashboardRounded />

          <Typography variant="body1">대시보드</Typography>
        </Button>
      </div>
    </div>
  );
};
