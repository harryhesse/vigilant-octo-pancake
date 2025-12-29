import { useState } from "react";
import { ListBox, ListBoxItem } from "../components/ui/ListBox";
import {
  type Booking,
  getBookingIntervals,
  isSlotBooked,
  timeAt,
  generateSlots,
  slotId,
  toLuxon,
  SLOT_DURATION_MINUTES,
} from "../utils/timeSlots"; // path to the new file

// --- BOOKINGS ---
const bookings: Booking[] = [
  { start: "2025-12-29T09:00", end: "2025-12-29T10:00" },
  { start: "2025-12-29T10:15", end: "2025-12-29T10:45" },
  { start: "2025-12-29T11:00", end: "2025-12-29T11:15" },
];

// --- COMPONENT ---
interface TimeSlotPickerProps {
  pickedDate: any;
  pickedTimeSlot: string; // start ISO string
  setPickedTimeSlot: (slotStart: string) => void;
}

export default function TimeSlotPicker({
  pickedDate,
  pickedTimeSlot,
  setPickedTimeSlot,
}: TimeSlotPickerProps) {
  const luxonPickedDate = toLuxon(pickedDate);
  const bookingIntervals = getBookingIntervals(bookings);

  const businessHours = {
    open: timeAt(luxonPickedDate, 9),
    close: timeAt(luxonPickedDate, 17),
  };

  const slots = generateSlots(
    businessHours.open,
    businessHours.close,
    SLOT_DURATION_MINUTES
  );

  const slotItems = slots.map((slot) => ({
    id: slotId(slot),
    name: slot.start.toFormat("HH:mm"),
    booked: isSlotBooked(slot, bookingIntervals),
  }));

  const [selected, setSelected] = useState<Set<string>>(
    pickedTimeSlot ? new Set([pickedTimeSlot]) : new Set()
  );

  return (
    <ListBox
      aria-label="Time slots"
      items={slotItems}
      selectionMode="single"
      selectedKeys={selected}
      onSelectionChange={(s) => {
        setSelected(s);
        const first = Array.from(s)[0];
        if (first) {
          setPickedTimeSlot(first);
        }
      }}
    >
      {(item) => (
        <ListBoxItem isDisabled={item.booked}>{item.name}</ListBoxItem>
      )}
    </ListBox>
  );
}
