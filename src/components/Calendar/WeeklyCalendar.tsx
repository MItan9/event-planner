import { useState, useMemo } from "react";
import {
  getWeekdayLabels,
  getWeekArray,
  get24Hours,
} from "./utils/dateUtils.ts";

export interface WeeklyCalendarProps {
  viewDate: Date;
  locale: string;
  firstDayOfWeek?: 0 | 1;
}

export default function WeeklyCalendar({
  viewDate,
  locale,
  firstDayOfWeek,
}: WeeklyCalendarProps) {
  const week = useMemo(
    () => getWeekArray(viewDate, firstDayOfWeek),
    [viewDate, firstDayOfWeek],
  );
  const weekdayLabels = useMemo(
    () => getWeekdayLabels(locale, firstDayOfWeek),
    [locale, firstDayOfWeek],
  );

  const hours = useMemo(() => get24Hours(), []);

  return (
    <div>
      <div className="grid grid-cols-8  border-b border-gray-300 divide-x divide-gray-300 ">
        <div></div>
        {week.map((day, index) => (
          <div className="" key={index}>
            {day.getDate()}
          </div>
        ))}
        <div></div>
        {weekdayLabels.map((label) => (
          <div className=" btext-xs font-medium text-neutral-500" key={label}>
            {label}
          </div>
        ))}
      </div>

      <div className="divide-y divide-gray-300     ">
        {hours.map((hour, hIdx) => (
          <div key={hour} className="grid grid-cols-8 min-h-[56px]">
            <div className="border-r border-gray-300  px-3 py-2 text-xs text-neutral-500">
              {hour}
            </div>

            {week.map((day, dIdx) => {
              const cellKey = `${day.toDateString()}-${hour}`;
              return (
                <div
                  key={cellKey}
                  className="border-r border-gray-300 relative hover:bg-neutral-50"
                  data-date={day.toISOString()}
                  data-hour={hIdx}
                  // onClick={() => onSlotClick?.(day, hIdx)} — когда добавишь обработчик
                >
                  {/* Слой для будущих событий */}
                  <div className="absolute inset-0 pointer-events-none" />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
