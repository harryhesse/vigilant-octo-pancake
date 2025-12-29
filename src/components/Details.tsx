import { Button } from "./ui/Button";
import { Form, Label } from "./ui/Form";
import { TextArea } from "./ui/TextArea";
import { TextField } from "./ui/TextField";

export default function Details() {
  return (
    <>
      <h1>Details</h1>
      <Form>
        <TextField label="Your name" />
        <TextField label="Email address" />
        <TextArea
          label="Additional notes"
          placeholder="Please share anything that will help prepare for our meeting."
        />
        <Button variant="quiet">Back</Button>
        <Button>Confirm</Button>
      </Form>
    </>
  );
}
