"use client";

import {
  EventCalendarNextIcon,
  EventCalendarPrevIcon,
} from "@fullcalendar/mui/monarch/icons";
import { IconButton, Typography } from "@mui/material";

import { useCalendarMonthHeader } from "./hooks/useCalendarMonthHeader";

import type { CalendarController } from "@fullcalendar/react";

/**
 * 캘린더 월 헤더
 */
export const CalendarMonthHeader = ({
  controller,
}: {
  controller: CalendarController;
}) => {
  const { buttonState, title, handlePrev, handleNext } =
    useCalendarMonthHeader(controller);

  return (
    <div className="border-ods__border flex items-center justify-center gap-2 border-b py-6">
      <IconButton
        onClick={handlePrev}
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
        onClick={handleNext}
        disabled={buttonState.next.isDisabled}
        size="small"
      >
        <EventCalendarNextIcon />
      </IconButton>
    </div>
  );
};
