import { cn } from "@/ui/utils/tailwind/cn";
import type { ComponentPropsWithRef } from "react";

export type TableCellProps = ComponentPropsWithRef<"td">;

export const TableCell = ({
  className,
  children,
  ...props
}: TableCellProps) => (
  <td
    className={cn(
      // 1. Layout
      "flex shrink-0 flex-col justify-center overflow-hidden p-4",
      // 3. Color
      "text-gray-600",
      className,
    )}
    {...props}
  >
    {children}
  </td>
);
