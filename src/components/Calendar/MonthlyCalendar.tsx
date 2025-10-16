import { useState, useMemo } from "react";

import {
  isSameMonth,
  isCurrentDay,
  getWeekdayLabels,
  getMonthMatrix,
} from "./utils/dateUtils.ts";

export interface CalendarProps {
  viewDate: Date;
  initialDate: Date;
  locale: string;
  firstDayOfWeek: 0 | 1;
  className?: string;
}

export default function MonthlyCalendar({
  viewDate,
  initialDate,
  locale,
  firstDayOfWeek,
  className,
}: CalendarProps) {
  console.log(initialDate, locale, firstDayOfWeek);

  const matrix = useMemo(
    () => getMonthMatrix(viewDate, firstDayOfWeek),
    [viewDate, firstDayOfWeek],
  );
  const weekdayLabels = useMemo(
    () => getWeekdayLabels(locale, firstDayOfWeek),
    [locale, firstDayOfWeek],
  );

  const today = useMemo(() => new Date(), []);

  return (
    <div className="">
      {/*<h2 className="text-center text-lg font-semibold capitalize select-none">*/}
      {/*  {monthLabel}*/}
      {/*</h2>*/}

      <div className="grid grid-cols-7 border-b text-xs font-medium text-neutral-500">
        {weekdayLabels.map((label) => (
          <div
            key={label}
            className="border-l first:border-l-0 px-4 py-2 text-right"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-rows-6 gap-1.5">
        {matrix.map((week, wIdx) => (
          <div key={wIdx} className="grid grid-cols-7 gap-1.5">
            {week.map((day, dIdx) => {
              const inMonth = isSameMonth(day, viewDate);
              const currDate = isCurrentDay(day, today);

              return (
                <div
                  key={dIdx}
                  className={
                    "relative rounded-xl border min-h-[92px] p-2 text-left bg-white overflow-hidden " +
                    (inMonth ? "border-gray-200" : "border-gray-200 opacity-50")
                  }
                >
                  <div
                    className={
                      "text-[11px] font-semibold text-gray-900 flex justify-center items-center w-6 h-6 " +
                      (currDate
                        ? "bg-red-700 text-white border border-red-700 rounded-full"
                        : "")
                    }
                  >
                    {day.getDate()}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
