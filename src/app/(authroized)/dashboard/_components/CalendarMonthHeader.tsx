"use client";

import {
  EventCalendarNextIcon,
  EventCalendarPrevIcon,
} from "@fullcalendar/mui/monarch/icons";
import { IconButton, Typography } from "@mui/material";

import type { CalendarController } from "@fullcalendar/react";
type CalendarMonthHeaderProps = {
  controller: CalendarController;
};

export const CalendarMonthHeader = ({
  controller,
}: CalendarMonthHeaderProps) => {
  const buttonState = controller.getButtonState();
  const title = (() => {
    const date = controller.getDate();

    if (!date) {
      return "";
    }

    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "long",
    }).format(date);
  })();

  return (
    <div className="flex items-center justify-center gap-2 py-3">
      <IconButton
        onClick={() => controller.prev()}
        disabled={buttonState.prev.isDisabled}
        size="small"
      >
        <EventCalendarPrevIcon />
      </IconButton>

      <Typography
        variant="h6"
        component="p"
        className="min-w-36 text-center font-semibold"
      >
        {title}
      </Typography>

      <IconButton
        onClick={() => controller.next()}
        disabled={buttonState.next.isDisabled}
        size="small"
      >
        <EventCalendarNextIcon />
      </IconButton>
    </div>
  );
};
