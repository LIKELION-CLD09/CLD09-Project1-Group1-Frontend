import { cn } from "@/ui/utils/tailwind/cn";
import { Avatar, Menu, MenuItem } from "@mui/material";
import { useState } from "react";

/**
 * Global Navigation Bar
 */
export const GNB = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div
      className={cn(
        "border-ods__border flex h-17 w-full items-center justify-between border-b px-4",
      )}
    >
      <div className={cn("flex w-full")}></div>

      <div className={cn("flex")}>
        <Avatar
          component="button"
          className={cn("h-8 w-8")}
          onClick={handleClick}
        />

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            paper: {
              sx: {
                minWidth: "160px",
              },
            },
          }}
        >
          <MenuItem onClick={handleClose}>내 정보</MenuItem>
          <MenuItem onClick={handleClose}>로그아웃</MenuItem>
        </Menu>
      </div>
    </div>
  );
};
