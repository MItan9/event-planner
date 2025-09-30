import React, { useState, useMemo } from "react";

export interface CalendarProps {
  initialDate?: Date;
  locale?: string;
  firstDayOfWeek?: 1;
}

export default function MonthlyCalendar({
  initialDate = new Date(),
  locale = "en-US",
  firstDayOfWeek = 1,
}: CalendarProps) {
  const [viewDate, setViewDate] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );

  type WeekDay = 0 | 1 | 2 | 3 | 4 | 5 | 6;

  function startOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }

  function startOfWeek(date: Date, first: WeekDay = firstDayOfWeek): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = (day - first + 7) % 7;
    d.setDate(d.getDate() - diff);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  return <div>Monthly Calendar{viewDate.toDateString()} </div>;
}
