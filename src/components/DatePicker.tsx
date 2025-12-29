import { Calendar } from "./ui/Calendar";
import { CalendarDate } from "@internationalized/date";

interface DatePickerProps {
  pickedDate: CalendarDate | null;
  setPickedDate: React.Dispatch<React.SetStateAction<CalendarDate | null>>;
}

export default function ({ pickedDate, setPickedDate }: DatePickerProps) {
  return (
    <>
      <Calendar
        value={pickedDate}
        onChange={(date: CalendarDate) => setPickedDate(date)}
      />
    </>
  );
}
