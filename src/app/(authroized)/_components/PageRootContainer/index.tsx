import { cn } from "@/ui/utils/tailwind/cn";

export const PageRootContainer = ({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        // 1. Layout
        "flex h-full w-full flex-col items-center",
        // 2. Color
        "bg-white",
        // 6. Utility
        "overflow-auto",
        //
        className,
      )}
      {...props}
    >
      <div className={cn("flex w-full max-w-[800px] flex-col items-center")}>
        {children}
      </div>
    </div>
  );
};
