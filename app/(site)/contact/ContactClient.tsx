"use client";

import { useState } from "react";
import Photo from "@/components/Photo";
import { EMAIL, INSTAGRAM, favorites } from "@/lib/projects";

// the truck and camper on the gravel bar
const PHOTO = favorites[2];

// opens the mail app, no backend
export default function ContactClient() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const brand = String(f.get("brand") || "").trim();
    const subject = encodeURIComponent(`Project inquiry: ${f.get("type")}${brand ? ` for ${brand}` : ""}`);
    const body = encodeURIComponent(
      `Name: ${f.get("name")}\nBrand: ${brand || "-"}\nEmail: ${f.get("email")}\n\nWhat kind of work: ${f.get("type")}\nBudget: ${f.get("budget")}\n\n${f.get("message")}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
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
          <label className="full">
            <span>What are we making?</span>
            <textarea name="message" rows={4} required />
          </label>
          <div className="ct-send">
            <button type="submit" className="ct-btn">
              Send it
            </button>
            {sent && <p className="ct-ok">Your mail app should be open. Talk soon.</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
