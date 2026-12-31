import { NextResponse } from "next/server";
import { EMAIL } from "@/lib/projects";
import { RATES, RATE_NOTES, RATE_DISCLAIMER, rateCardReady } from "@/lib/ratecard";

// one endpoint for every form on the site: contact, rate card requests, email signup.
// needs RESEND_API_KEY in the Vercel project's environment variables, and aidenurbine.com
// verified in Resend so mail can go out from it. without the key, the forms fall back to
// opening the visitor's mail app (contact, rate card) or say signup isn't open yet.

const KEY = process.env.RESEND_API_KEY;
const FROM = process.env.MAIL_FROM || `Aiden Urbine <${EMAIL}>`;
const TO = process.env.MAIL_TO || EMAIL;
// optional: a Resend segment for brands that asked for the rate card ("Rate card requests").
const LEADS_SEGMENT = process.env.RESEND_LEADS_SEGMENT_ID;

type Body = Record<string, unknown>;

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (v: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(v) && v.length <= 254;
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

async function resend(path: string, payload: object, method = "POST") {
  const r = await fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(`resend ${path} ${r.status}: ${await r.text()}`);
  return r.json();
}

const mail = (to: string, subject: string, text: string, replyTo?: string) =>
  resend("/emails", { from: FROM, to: [to], subject: oneLine(subject), text, ...(replyTo ? { reply_to: replyTo } : {}) });

// every rate card request gets saved as a contact in Resend, so all the brands that asked
// sit in one list for follow-ups. they never signed up for updates, so they're saved as
// unsubscribed from broadcasts: follow up one to one, don't blast them.
// brand and interest go in as contact properties ("brand", "interest") if you've made those
// properties in Resend; if not, the contact still saves with name and email.
async function saveLead(email: string, name: string, brand: string, type: string): Promise<boolean> {
  const [first, ...rest] = name.split(" ");
  const base = {
    email,
    first_name: first || undefined,
    last_name: rest.join(" ") || undefined,
    unsubscribed: true,
    ...(LEADS_SEGMENT ? { segments: [{ id: LEADS_SEGMENT }] } : {}),
  };
  try {
    await resend("/contacts", { ...base, properties: { brand: brand || "-", interest: type || "-" } });
    return true;
  } catch {
    try {
      await resend("/contacts", base);
      return true;
    } catch (e) {
      // already on the list, or Resend hiccuped. the request email still goes out either way.
      console.error(e);
      return false;
    }
  }
}

function rateCardText(name: string) {
  const first = name.split(" ")[0] || "there";
  const lines = RATES.map((r) => `${r.name}: ${r.price}\n${r.what}`).join("\n\n");
  const notes = RATE_NOTES.length ? `\n\n${RATE_NOTES.join("\n")}` : "";
  const bar = "=".repeat(48);
  const disclaimer = `${bar}\n${RATE_DISCLAIMER.join("\n\n")}\n${bar}`;
  return `Hey ${first},\n\nThanks for asking. Here's where my rates start.\n\n${disclaimer}\n\n${lines}${notes}\n\nJust reply to this email with what you're working on and we can figure out what fits.\n\nAiden\naidenurbine.com`;
}

export async function POST(req: Request) {
  let b: Body;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad request" }, { status: 400 });
  }
  // bots fill the hidden field. pretend it worked.
  if (clean(b.website)) return NextResponse.json({ ok: true });

  const kind = clean(b.kind, 20);
  const email = clean(b.email, 254).toLowerCase();
  if (!isEmail(email)) return NextResponse.json({ ok: false, error: "That email doesn't look right." }, { status: 400 });

  if (!KEY) return NextResponse.json({ ok: false, fallback: true }, { status: 503 });

  try {
    if (kind === "signup") {
      try {
        await resend("/contacts", { email, unsubscribed: false });
      } catch {
        // already saved, like a brand that asked for the rate card: turn updates on for them.
        await resend(`/contacts/${encodeURIComponent(email)}`, { unsubscribed: false }, "PATCH");
      }
      return NextResponse.json({ ok: true });
    }

    const name = clean(b.name, 100);
    const brand = clean(b.brand, 120);
    const type = clean(b.type, 60);
    const budget = clean(b.budget, 60);
    const message = clean(b.message, 4000);
    if (!name) return NextResponse.json({ ok: false, error: "Add your name." }, { status: 400 });

    if (kind === "contact") {
      if (!message) return NextResponse.json({ ok: false, error: "Tell me what you're making." }, { status: 400 });
      await mail(
        TO,
        `Project inquiry: ${type || "website"}${brand ? ` for ${brand}` : ""}`,
        `From the contact form on aidenurbine.com\n\nName: ${name}\nBrand: ${brand || "-"}\nEmail: ${email}\nWhat kind of work: ${type || "-"}\nBudget: ${budget || "-"}\n\n${message}`,
        email
      );
      return NextResponse.json({ ok: true });
    }

    if (kind === "ratecard") {
      const saved = await saveLead(email, name, brand, type);
      const sent = rateCardReady();
      if (sent) await mail(email, "My rate card", rateCardText(name), TO);
      await mail(
        TO,
        `Rate card request${brand ? `: ${brand}` : ""}`,
        `Someone asked for your rate card on aidenurbine.com.\n\nName: ${name}\nBrand: ${brand || "-"}\nEmail: ${email}\nAfter: ${type || "-"}\n\n${message || "(no note)"}\n\n${
          (sent ? "They were sent the rate card automatically." : "Your rate card prices aren't filled in yet, so nothing was sent to them. Reply yourself.") +
          (saved ? "\nThey're saved in your Resend contacts for follow-ups." : "\nThey were already in your Resend contacts, or saving them didn't work.")
        }`,
        email
      );
      return NextResponse.json({ ok: true, sent });
    }

    return NextResponse.json({ ok: false, error: "bad request" }, { status: 400 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, fallback: kind !== "signup" }, { status: 502 });
  }
}
