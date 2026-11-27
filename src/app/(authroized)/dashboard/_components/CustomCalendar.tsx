"use client";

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

import { cn } from "@/ui/utils/tailwind/cn";

import { CalendarMonthHeader } from "./CalendarMonthHeader";

const demoEvents = [
  { title: "event 1", date: "2026-11-26" },
  { title: "event 2", date: "2026-11-27" },
];

export const CustomCalendar = () => {
  const controller = useCalendarController();

  const handleDateClick = ({ dateStr, allDay }: DateClickInfo) => {
    alert(`빈 칸 클릭\n날짜: ${dateStr}${allDay ? " (종일)" : ""}`);
  };

  const handleEventClick = ({ event }: EventClickInfo) => {
    alert(`이벤트 클릭\n제목: ${event.title}\n날짜: ${event.startStr}`);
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
        dayCellTopContent={(info) => Helper.renderDayCellTopContent(info.date)}
        dayCellClass={() => cn("cursor-pointer hover:bg-[#fafafa]")}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        events={demoEvents}
      />
    </div>
  );
};

class Helper {
  /**
   * 해당 날짜가 주말인지 여부
   */
  static isWeekend(date: Date) {
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6;
  }

  /**
   * 해당 날짜의 텍스트 컨텐츠
   */
  static renderDayCellTopContent(date: Date) {
    const dayLabel = String(date.getDate());
    return this.isWeekend(date) ? (
      <span className="text-red-500">{dayLabel}</span>
    ) : (
      dayLabel
    );
  }
}
