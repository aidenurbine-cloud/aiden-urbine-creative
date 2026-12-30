"use client";

import { useState } from "react";
import Photo from "@/components/Photo";
import { EMAIL, INSTAGRAM, favorites } from "@/lib/projects";
import { send, mailto } from "@/lib/send";

// the truck and camper on the gravel bar
const PHOTO = favorites[2];

// sends straight to my inbox. if the email service isn't set up, opens the mail app instead.
export default function ContactClient() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mailapp" | "error">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    setState("sending");
    const r = await send({ kind: "contact", ...f });
    if (r.ok) {
      setState("sent");
      form.reset();
      return;
    }
    if (r.fallback) {
      const brand = String(f.brand || "").trim();
      window.location.href = mailto(
        EMAIL,
        `Project inquiry: ${f.type}${brand ? ` for ${brand}` : ""}`,
        `Name: ${f.name}\nBrand: ${brand || "-"}\nEmail: ${f.email}\n\nWhat kind of work: ${f.type}\nBudget: ${f.budget}\n\n${f.message}`
      );
      setState("mailapp");
      return;
    }
    setError(r.error || "That didn't go through. Email me instead.");
    setState("error");
  };

  return (
    <div className="ct">
      <figure className="ct-photo">
        <Photo photo={PHOTO} alt="Truck with camper on a gravel bar" sizes="(min-width: 900px) 34vw, 90vw" priority />
      </figure>

      <div className="ct-body">
        <h1 className="ct-h">Say hey.</h1>
        <p className="ct-intro">
          Brand campaigns, product launches, and editorial shoots across the West. Tell me what you&apos;re making.
        </p>
        <a className="ct-mail" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <p className="ct-meta">
          <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer">
            @{INSTAGRAM}
          </a>
          <span className="sep">·</span>Based out of Missoula, MT
        </p>

        <form className="ct-form" onSubmit={onSubmit}>
          <p className="ct-or">Or fill this out</p>
          <label>
            <span>Name</span>
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            <span>Brand</span>
            <input name="brand" autoComplete="organization" />
          </label>
          <label className="full">
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            <span>What kind of work</span>
            <select name="type" defaultValue="Photo + Video">
              <option>Photo + Video</option>
              <option>Photo</option>
              <option>Video</option>
              <option>Monthly content</option>
              <option>Something else</option>
            </select>
          </label>
          <label>
            <span>Budget</span>
            <select name="budget" defaultValue="Not sure yet">
              <option>Not sure yet</option>
              <option>Under $1K</option>
              <option>$1K to $3K</option>
              <option>$3K to $10K</option>
              <option>$10K+</option>
            </select>
          </label>
          <label className="hp" aria-hidden="true">
            <span>Website</span>
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <label className="full">
            <span>What are we making?</span>
            <textarea name="message" rows={4} required />
          </label>
          <div className="ct-send">
            <button type="submit" className="ct-btn" disabled={state === "sending"}>
              {state === "sending" ? "Sending" : "Send it"}
            </button>
            {state === "sent" && <p className="ct-ok">Got it. I&apos;ll get back to you soon.</p>}
            {state === "mailapp" && <p className="ct-ok">Your mail app should be open. Talk soon.</p>}
            {state === "error" && <p className="ct-ok is-bad">{error}</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
