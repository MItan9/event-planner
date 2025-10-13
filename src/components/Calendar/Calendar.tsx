import NextPrevButton from "../nextPrevButton/NextPrevButton";
import MonthlyCalendar from "./MonthlyCalendar.tsx";
import SwitchButtons from "../switchButtons/SwitchButtons";
import { useMemo, useState } from "react";
import WeeklyCalendar from "./WeeklyCalendar.tsx";

import { addMonths } from "./utils/dateUtils.ts";

export interface CalendarProps {
  initialDate?: Date;
  locale?: string;
  firstDayOfWeek?: 0 | 1;
  className?: string;
}

export default function Calendar({
  initialDate = new Date(),
  locale = "en-EN",
  firstDayOfWeek = 1,
  className,
}: CalendarProps) {
  const [viewDate, setViewDate] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );

  const [mode, setMode] = useState<"day" | "week" | "month" | "year">("month");

  const today = useMemo(() => new Date(), []);

  const goPrev = () => setViewDate((d) => addMonths(d, -1));
  const goNext = () => setViewDate((d) => addMonths(d, +1));
  const goToday = () =>
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(viewDate);

  return (
    <div className="min-h-screen bg-neutral-50 p-6">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white ring-1 ring-black/5">
        <header className="flex items-center  gap-4 border-b px-6 py-4">
          <div className="flex items-center justify-between w-full">
            <div className="inline-flex gap-2">
              <NextPrevButton
                onPrev={goPrev}
                onNext={goNext}
                onToday={goToday}
              />
              <h2 className="text-center text-lg font-semibold capitalize select-none">
                {monthLabel}
              </h2>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2">
              <SwitchButtons mode={mode} onChange={setMode} />
            </div>
          </div>
        </header>

        {mode === "month" && (
          <MonthlyCalendar
            viewDate={viewDate}
            initialDate={initialDate}
            locale={locale}
            firstDayOfWeek={firstDayOfWeek}
          />
        )}
        {mode === "week" && (
          <WeeklyCalendar
            viewDate={viewDate}
            locale={locale}
            firstDayOfWeek={firstDayOfWeek}
          />
        )}
        {mode === "day" && <DayCalendar />}
        {mode === "year" && <YearCalendar />}
      </div>
    </div>
  );
}
