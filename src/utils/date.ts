// utils/date.ts
import { DateTime } from "luxon";
import { CalendarDate } from "@internationalized/date";

/**
 * Convert CalendarDate (or null/undefined) to Luxon DateTime.
 * Defaults to today if input is null/undefined.
 */
export function toLuxon(date: CalendarDate | null | undefined): DateTime {
  if (!date) return DateTime.now();

  return DateTime.fromObject({
    year: date.year,
    month: date.month,
    day: date.day,
  });
}
