"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/projects";
import { send, mailto } from "@/lib/send";
import { RATES, RATE_NOTES } from "@/lib/ratecard";

// brands ask for the rate card here. it emails them the card (once prices are filled in
// in lib/ratecard.ts) and pings me either way.
export default function RateCardForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "queued" | "mailapp" | "error">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    setState("sending");
    const r = await send({ kind: "ratecard", ...f });
    if (r.ok) {
      setState(r.sent ? "sent" : "queued");
      form.reset();
      return;
    }
    if (r.fallback) {
      window.location.href = mailto(
        EMAIL,
        `Rate card request${f.brand ? `: ${f.brand}` : ""}`,
        `Name: ${f.name}\nBrand: ${f.brand || "-"}\nEmail: ${f.email}\nAfter: ${f.type}\n\n${f.message || ""}`
      );
      setState("mailapp");
      return;
    }
    setError(r.error || "That didn't go through. Email me instead.");
    setState("error");
  };

  return (
    <section className="rc" id="rates">
      <div className="rc-head">
        <h2>Get the rate card</h2>
        <p>Monthly packages and one-off shoots. Here&apos;s where things start. Tell me who you are and the full card lands in your inbox.</p>
      </div>
      <ul className="rc-rates">
        {RATES.map((r) => (
          <li key={r.name}>
            <div>
              <b>{r.name}</b>
              <span>{r.what}</span>
            </div>
            <em>{r.price}</em>
          </li>
        ))}
      </ul>
      {RATE_NOTES.map((n) => (
        <p key={n} className="rc-note">
          {n}
        </p>
      ))}
      <form className="ct-form rc-form" onSubmit={onSubmit}>
        <label>
          <span>Name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          <span>Brand</span>
          <input name="brand" required autoComplete="organization" />
        </label>
        <label className="full">
          <span>Work email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="full">
          <span>What are you after</span>
          <select name="type" defaultValue={RATES[0].name}>
            {RATES.map((r) => (
              <option key={r.name}>{r.name}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="hp" aria-hidden="true">
          <span>Website</span>
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label className="full">
          <span>Anything else (optional)</span>
          <textarea name="message" rows={3} />
        </label>
        <div className="ct-send">
          <button type="submit" className="rc-btn" disabled={state === "sending"}>
            {state === "sending" ? "Sending" : "Send me the rate card"}
          </button>
          {state === "sent" && <p className="ct-ok">Sent. Check your inbox.</p>}
          {state === "queued" && <p className="ct-ok">Got it. I&apos;ll send it over shortly.</p>}
          {state === "mailapp" && <p className="ct-ok">Your mail app should be open. Send that and I&apos;ll reply with the card.</p>}
          {state === "error" && <p className="ct-ok is-bad">{error}</p>}
        </div>
      </form>
    </section>
  );
}
