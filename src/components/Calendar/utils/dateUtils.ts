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

function getWeekArray(view: Date, first: 0 | 1 = FIRST_DAY_OF_WEEK): Date[] {
  const start = startOfWeek(view, first);
  const week: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(start);
    day.setDate(day.getDate() + i);
    week.push(day);
  }
  return week;
}

function addMonths(date: Date, delta: number): Date {
  const d = new Date(date);
  d.setMonth(d.getMonth() + delta);

  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function get24Hours(): string[] {
  const hours: string[] = [];
  for (let i = 0; i < 24; i++) {
    const period = i < 12 ? "AM" : "PM";
    const hour12 = i % 12 === 0 ? 12 : i % 12;
    hours.push(`${hour12} ${period}`);
  }
  return hours;
}

export {
  isSameMonth,
  isCurrentDay,
  getWeekdayLabels,
  startOfMonth,
  startOfWeek,
  getMonthMatrix,
  addMonths,
  getWeekArray,
  get24Hours,
};
