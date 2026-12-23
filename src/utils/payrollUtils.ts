/** Compute standard working days in a month excluding Sundays. */
export function computeFixedPayableDays(month: number, year: number): number {
  const totalDays = new Date(year, month, 0).getDate();
  let sundays = 0;
  for (let d = 1; d <= totalDays; d++) {
    if (new Date(year, month - 1, d).getDay() === 0) {
      sundays++;
    }
  }
  return totalDays - sundays;
}
