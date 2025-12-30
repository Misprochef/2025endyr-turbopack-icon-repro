"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  initialIconReproState,
  submitIconRepro,
} from "../app/actions/icon-repro-actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}

export function IconReproForm() {
  const [state, action] = useActionState(
    submitIconRepro,
    initialIconReproState,
  );

  return (
    <form action={action}>
      <SubmitButton />
      {state.status === "error" ? (
        <p style={{ color: "red" }}>{state.message}</p>
      ) : null}
      {state.status === "ok" ? (
        <p style={{ color: "green" }}>{state.message}</p>
      ) : null}
    </form>
  );
}
