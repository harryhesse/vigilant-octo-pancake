import { DateTime, Interval } from "luxon";

// --- CONSTANT SLOT DURATION ---
export const SLOT_DURATION_MINUTES = 30;

// --- BOOKINGS ---
export interface Booking {
  start: string;
  end: string;
}

// --- UTILITIES ---
export function getBookingIntervals(bookings: Booking[]): Interval[] {
  return bookings.map((b) =>
    Interval.fromDateTimes(DateTime.fromISO(b.start), DateTime.fromISO(b.end))
  );
}

export function isSlotBooked(
  slot: Interval,
  bookingIntervals: Interval[]
): boolean {
  return bookingIntervals.some((booking) => booking.overlaps(slot));
}

export function timeAt(date: DateTime, hour: number, minute = 0): DateTime {
  return date.startOf("day").set({ hour, minute });
}

// Generate slots aligned to SLOT_DURATION_MINUTES
export function generateSlots(
  open: DateTime,
  close: DateTime,
  durationMinutes: number
): Interval[] {
  const slots: Interval[] = [];
  let current = open;

  while (current.plus({ minutes: durationMinutes }) <= close) {
    const end = current.plus({ minutes: durationMinutes });
    slots.push(Interval.fromDateTimes(current, end));
    current = end;
  }

  return slots;
}

// Only store start as ID
export function slotId(slot: Interval): string {
  return slot.start.toISO();
}

/**
 * Converts a slot ID (ISO string of start time) into a Booking object
 */
export function bookingFromSlotId(id: string): Booking {
  const start = DateTime.fromISO(id);
  const end = start.plus({ minutes: SLOT_DURATION_MINUTES });

  return {
    start: start.toISO(),
    end: end.toISO(),
  };
}

// --- HELPER: Convert pickedDate to Luxon DateTime ---
export function toLuxon(pickedDate: any): DateTime {
  if (pickedDate instanceof Date) return DateTime.fromJSDate(pickedDate);
  return DateTime.fromISO(pickedDate);
}
