import DatePicker from "./DatePicker";
import TimeSlotPicker from "./TimeSlotPicker";

import "./Scheduler.css";
import { useState } from "react";
import { DateTime } from "luxon"; // if using Luxon for dates
import { CalendarDate, today } from "@internationalized/date";
import { bookingFromSlotId, type Booking } from "../utils/timeSlots";
import { Button } from "./ui/Button";
export default function Scheduler() {
  // pickedDate is a Luxon DateTime or null
  const [pickedDate, setPickedDate] = useState<CalendarDate | null>(
    today("UTC")
  );

  // pickedTimeSlot could be a string or an Interval or object depending on your slot representation
  const [pickedTimeSlot, setPickedTimeSlot] = useState<string | null>(null);

  const foo = () => {
    if (!pickedTimeSlot) return;
    alert(JSON.stringify(bookingFromSlotId(pickedTimeSlot)));
  };

  return (
    <>
      <h1>Scheduler</h1>
      <div className="scheduler">
        <DatePicker pickedDate={pickedDate} setPickedDate={setPickedDate} />
        <TimeSlotPicker
          pickedDate={pickedDate}
          pickedTimeSlot={pickedTimeSlot}
          setPickedTimeSlot={setPickedTimeSlot}
        />
      </div>
      <Button onClick={foo}>Foo</Button>
    </>
  );
}
