"use client";

import { overlay } from "overlay-kit";

import { Button } from "@mui/material";

import { DayTransactionsDialog } from "../(authroized)/dashboard/_components/Calendar/_components/DayTansactionsDialog";

export default function Page() {
  const handleOpen = () => {
    overlay.open(({ isOpen, close }) => (
      <DayTransactionsDialog open={isOpen} onClose={close} />
    ));
  };

  return (
    <div className="flex h-screen w-full flex-col">
      <Button onClick={handleOpen}>Open</Button>
    </div>
  );
}
