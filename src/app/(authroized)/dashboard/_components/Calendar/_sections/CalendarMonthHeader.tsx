"use client";

import {
  EventCalendarNextIcon,
  EventCalendarPrevIcon,
} from "@fullcalendar/mui/monarch/icons";
import { IconButton, Typography } from "@mui/material";

import type { CalendarController } from "@fullcalendar/react";
import { useQueryState } from "nuqs";
import { addMonths, format, parse, subMonths } from "date-fns";
import { useEffect } from "react";
type CalendarMonthHeaderProps = {
  controller: CalendarController;
};

export const CalendarMonthHeader = ({
  controller,
}: CalendarMonthHeaderProps) => {
  const [yearMonth, setYearMonth] = useQueryState("yearMonth");

  useEffect(() => {
    if (!yearMonth) {
      return;
    }

    controller.gotoDate(parse(yearMonth, "yyyy-MM", new Date()));
  }, [yearMonth]);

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

  const handlePrev = () => {
    const date = controller.getDate();
    if (!date) {
      return;
    }

    setYearMonth(format(subMonths(date, 1), "yyyy-MM"));
    controller.prev();
  };

  const handleNext = () => {
    const date = controller.getDate();
    if (!date) {
      return;
    }

    setYearMonth(format(addMonths(date, 1), "yyyy-MM"));
    controller.next();
  };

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
