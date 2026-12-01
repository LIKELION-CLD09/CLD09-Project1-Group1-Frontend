import { addMonths, format, parse, subMonths } from "date-fns";
import { useQueryState } from "nuqs";
import { useEffect } from "react";

import type { CalendarController } from "@fullcalendar/react";

/**
 * 캘린더 월 헤더 커스텀 훅
 */
export const useCalendarMonthHeader = (controller: CalendarController) => {
  const [yearMonth, setYearMonth] = useQueryState("yearMonth");

  useEffect(() => {
    if (!yearMonth) {
      return;
    }

    controller.gotoDate(
      parse(yearMonth, "yyyy-MM", new Date()), //
    );
  }, [yearMonth]);

  /**
   * 월 제목
   */
  const controllerDate = controller.getDate() ?? new Date();
  const title = `${controllerDate.getFullYear()}년 ${controllerDate.getMonth() + 1}월`;

  /**
   * 이전/다음 버튼 상태
   */
  const buttonState = controller.getButtonState();

  /**
   * 이전 버튼 클릭 핸들러
   */
  const handlePrev = () => {
    const date = controller.getDate();
    if (!date) {
      return;
    }

    setYearMonth(format(subMonths(date, 1), "yyyy-MM"));
    controller.prev();
  };

  /**
   * 다음 버튼 클릭 핸들러
   */
  const handleNext = () => {
    const date = controller.getDate();
    if (!date) {
      return;
    }

    setYearMonth(format(addMonths(date, 1), "yyyy-MM"));
    controller.next();
  };

  return {
    buttonState,
    title,
    handlePrev,
    handleNext,
  };
};
