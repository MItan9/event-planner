import  { useState, useMemo } from "react";
import NextPrevButton from "../nextPrevButton/NextPrevButton";

import SwitchButtons from "../switchButtons/SwitchButtons";

export interface CalendarProps {
  initialDate?: Date;
  locale?: string; // "ru-RU" | "en-GB" и т.д.
  firstDayOfWeek?: 0 | 1;
  className?: string;
}

const FIRST_DAY_OF_WEEK: 0 | 1 = 1;

function startOfMonth(date: Date): Date {
  // TODO: вернуть 1-е число месяца date
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function startOfWeek(date: Date, first: 0 | 1 = FIRST_DAY_OF_WEEK): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day - first + 7) % 7;
  d.setDate(d.getDate() - diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function isSameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

function isCurrentDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function getMonthMatrix(
  view: Date,
  first: 0 | 1 = FIRST_DAY_OF_WEEK,
): Date[][] {
  const start = startOfWeek(startOfMonth(view), first);
  const matrix: Date[][] = [];
  const cursor = new Date(start);

  for (let w = 0; w < 6; w++) {
    const row: Date[] = [];
    for (let d = 0; d < 7; d++) {
      row.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    matrix.push(row);
  }
  return matrix;
}

function getWeekdayLabels(
  locale: string,
  first: 0 | 1 = FIRST_DAY_OF_WEEK,
): string[] {
  const base = new Date(2025, 0, 5);
  const labels: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    labels.push(
      new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d),
    );
  }
  return first === 1 ? [...labels.slice(1), labels[0]] : labels;
}

function addMonths(date:Date, delta: number): Date{
    const d= new Date(date);
    d.setMonth(d.getMonth() + delta);

    return new Date(d.getFullYear(), d.getMonth(), 1);
}

export default function MonthlyCalendar({
  initialDate = new Date(),
  locale = "en-EN",
  firstDayOfWeek = 1,
  className,
}: CalendarProps) {
  const [viewDate, setViewDate] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );

    const goPrev = () => setViewDate((d) => addMonths(d, -1));
    const goNext = () => setViewDate((d) => addMonths(d, +1));
    const goToday = () => setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));



    const matrix = useMemo(
    () => getMonthMatrix(viewDate, firstDayOfWeek),
    [viewDate, firstDayOfWeek],
  );
  const weekdayLabels = useMemo(
    () => getWeekdayLabels(locale, firstDayOfWeek),
    [locale, firstDayOfWeek],
  );

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(viewDate);


  const today = useMemo(() => new Date(), []);


  return (
    <div className="min-h-screen bg-neutral-50 p-6">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white ring-1 ring-black/5">
        {/*<h2 className="text-center text-lg font-semibold capitalize select-none">*/}
        {/*  {monthLabel}*/}
        {/*</h2>*/}
        <header className="flex items-center  gap-4 border-b px-6 py-4">
          <div className="flex items-center justify-between w-full">
            <div className="">
                <NextPrevButton onPrev={goPrev} onNext={goNext} onToday={goToday} />

            </div>

            <div className="absolute left-1/2 -translate-x-1/2">
              <SwitchButtons />
            </div>
          </div>
        </header>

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
                      (inMonth
                        ? "border-gray-200"
                        : "border-gray-200 opacity-50")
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
    </div>
  );
}
