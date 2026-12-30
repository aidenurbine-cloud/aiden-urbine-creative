"use client";

import { useState } from "react";
import { send } from "@/lib/send";

// opt-in only. people type their own email and hit the button, nothing else.
export default function Signup() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const r = await send({ kind: "signup", ...Object.fromEntries(new FormData(form)) });
    if (r.ok) {
      setState("done");
      form.reset();
      return;
    }
    setMsg(r.error || (r.fallback ? "Signup isn't open yet. Check back soon." : "That didn't go through. Try again in a bit."));
    setState("error");
  };

  if (state === "done") return <p className="su-done">You&apos;re in. Talk soon.</p>;

  return (
    <form className="su" onSubmit={onSubmit}>
      <h4>Get the good stuff</h4>
      <p>A short email when I drop a new film, preset or trip. No spam.</p>
      <div className="su-row">
        <label className="sr-only" htmlFor="su-email">
          Email
        </label>
        <input id="su-email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" disabled={state === "sending"}>
          {state === "sending" ? "..." : "Sign me up"}
        </button>
      </div>
      {state === "error" && <p className="su-err">{msg}</p>}
    </form>
  );
}
