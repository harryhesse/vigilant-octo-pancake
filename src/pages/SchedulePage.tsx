import { useParams } from "react-router";
import Scheduler from "../components/Scheduler";

export default function SchedulePage() {
  const { service } = useParams();
  return (
    <>
      <h1>Schedule your service</h1>
      <p>
        Check out our availability and book the date and time that works for
        you.
      </p>
      <Scheduler />
    </>
  );
}
