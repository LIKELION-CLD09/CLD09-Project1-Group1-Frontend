"use client";

import { format, getDate, isWeekend as isWeekendDate } from "date-fns";
import { overlay } from "overlay-kit";

import { cn } from "@/ui/utils/tailwind/cn";
import EventCalendarViews from "@fullcalendar/mui/monarch/EventCalendarViews";
import {
  DateClickInfo,
  EventClickInfo,
  useCalendarController,
} from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import listPlugin from "@fullcalendar/react/list";
import multiMonthPlugin from "@fullcalendar/react/multimonth";
import timeGridPlugin from "@fullcalendar/react/timegrid";

import { DayTransactionsDialog } from "./_components/DayTansactionsDialog";
import { CalendarMonthHeader } from "./_sections/Header/CalendarMonthHeader";
import { useCustomCalendarEvents } from "./hooks/useCustomCalendarEvents";

export const CustomCalendar = () => {
  const events = useCustomCalendarEvents();
  const controller = useCalendarController();

  const handleDateClick = ({ dateStr }: DateClickInfo) => {
    overlay.open(({ isOpen, close }) => (
      <DayTransactionsDialog open={isOpen} onClose={close} date={dateStr} />
    ));
  };

  const handleEventClick = ({ event }: EventClickInfo) => {
    overlay.open(({ isOpen, close }) => (
      <DayTransactionsDialog
        open={isOpen}
        onClose={close}
        date={event.startStr}
      />
    ));
  };

  return (
    <div className={cn("flex w-full flex-col text-gray-600")}>
      <CalendarMonthHeader controller={controller} />

      <EventCalendarViews
        controller={controller}
        plugins={[
          dayGridPlugin,
          timeGridPlugin,
          listPlugin,
          interactionPlugin,
          multiMonthPlugin,
        ]}
        initialView={"dayGridMonth"}
        height="auto"
        locale="ko"
        navLinkDayClick="timeGridDay"
        navLinkWeekClick="timeGridWeek"
        dayCellTopContent={(info) =>
          Helper.formatWeekendLabel(
            info.date,
            Helper.formatDayCellLabel(info.date),
          )
        }
        dayHeaderContent={(info) =>
          Helper.formatWeekendLabel(info.date, info.text)
        }
        dayHeaderClass={(info) => {
          return cn(
            "fc-monarch-a65",
            "fc-monarch-UZp",
            info.isMajor ? "fc-monarch-I55" : "fc-monarch-G56",
            info.isDisabled && !info.inPopover && "fc-monarch-IKt",
          );
        }}
        dayCellClass={(info) => {
          return cn(
            "fc-monarch-UZp",
            info.isMajor ? "fc-monarch-I55" : "fc-monarch-G56",
            "cursor-pointer hover:bg-[#fafafa]",
          );
        }}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        events={events}
      />
    </div>
  );
};

class Helper {
  /**
   * 주말일 때 빨간색 텍스트
   */
  static formatWeekendLabel(date: Date, label: string) {
    return isWeekendDate(date) ? (
      <span className="text-red-500">{label}</span>
    ) : (
      <span>{label}</span>
    );
  }

  /**
   * 매월 1일만 `n월 n일`, 그 외는 일자만
   */
  static formatDayCellLabel(date: Date) {
    const day = getDate(date);
    if (day === 1) {
      return format(date, "M월 d일");
    }

    return format(date, "d");
  }
}
