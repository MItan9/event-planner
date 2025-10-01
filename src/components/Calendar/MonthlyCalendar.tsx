import React, { useState, useMemo } from "react";
import NextPrevButton from "../nextPrevButton/NextPrevButton";
import MonthName from "../monthName/MonthName";
import SwitchButtons from "../switchButtons/SwitchButtons";

// export interface CalendarProps {
//   locale?: string;
//   selectedDate?: Date;
//   selectDate: (date: Date) => void;

// }

// export const MonthlyCalendar =({locale = 'default', selectedDate: date, selectDate}: CalendarProps) => {
//   return <div>MonthlyCalendar </div>;
// }

export default function MonthlyCalendar() {
  return (
    <div className="min-h-screen bg-neutral-50 p-6">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white ring-1 ring-black/5">
        <header className="flex items-center  gap-4 border-b px-6 py-4">
          <div className="flex items-center justify-between w-full">
            <div className="">
              <NextPrevButton />
            </div>

            <div className="absolute left-1/2 -translate-x-1/2">
              <SwitchButtons />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-7 border-b text-xs font-medium text-neutral-500">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((label) => (
            <div
              key={label}
              className="border-l first:border-l-0 px-4 py-2 text-right"
            >
              {label}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {Array.from({ length: 42 }).map((_, i) => (
            <div
              key={i}
              className="h-28 border-t border-l first:border-l-0 p-2 bg-white hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-start justify-end">
                <div
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold text-neutral-700"
                  title="Day number"
                >
                  --
                </div>
              </div>

              <div className="mt-1 space-y-1"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
