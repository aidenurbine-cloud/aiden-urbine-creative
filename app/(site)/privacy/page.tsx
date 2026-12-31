import { EMAIL } from "@/lib/projects";

export const metadata = {
  title: "Privacy",
  description: "Privacy policy for aidenurbine.com.",
};

const UPDATED = "December 31, 2026";

export default function Privacy() {
  return (
    <article className="legal">
      <h1 className="page-title">Privacy</h1>
      <p className="page-meta">Last updated {UPDATED}</p>

      <p>
        This is my portfolio site. I don&apos;t run ads, I don&apos;t set cookies, and I don&apos;t use analytics or
        tracking tools of any kind. The only outside services are the ones described below.
      </p>

      <h2>What gets collected</h2>
      <p>
        The site is hosted by Vercel. Like any web host, their servers keep standard request logs (things like IP
        address, browser type, and the page requested) for security and to keep the site running. I don&apos;t use
        those logs to identify anyone. You can read Vercel&apos;s privacy policy at{" "}
        <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
          vercel.com/legal/privacy-policy
        </a>
        .
      </p>

      <h2>Forms on this site</h2>
      <p>
        The contact form, the rate card request form and the email signup send what you type through Resend, an email
        service, so it reaches me. Resend stores those messages and your email address on my behalf. Their privacy
        policy is at{" "}
        <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
          resend.com/legal/privacy-policy
        </a>
        .
      </p>
      <p>
        <b>Contact form:</b> I get your name, email, brand and whatever you write. I use it to reply and to work with
        you on a project.
      </p>
      <p>
        <b>Rate card requests:</b> I get your name, brand, work email and what you&apos;re after. I email you the rate
        card and keep your details in my contacts so I can follow up about working together. I don&apos;t add you to
        my updates list unless you sign up for it yourself. If you&apos;d rather not hear from me, reply and say so and
        I&apos;ll stop.
      </p>
      <p>
        <b>Email signup:</b> I keep your email to send the occasional update when I drop a new film, preset or trip.
        Every one of those emails has an unsubscribe link.
      </p>
      <p>I don&apos;t sell or share any of this with anyone else.</p>

      <h2>Presets and checkout</h2>
      <p>
        Field Grades and the free LUT are sold and delivered through Gumroad. On the Presets and Free LUT pages,
        Gumroad&apos;s checkout opens on top of this site, and Gumroad&apos;s script and cookies load there. Anything
        you type into that checkout, like your email or payment details, goes to Gumroad, not to me or this site. I get
        your email and order details from Gumroad so I can deliver what you bought and help if something goes wrong.
        Gumroad&apos;s privacy policy is at{" "}
        <a href="https://gumroad.com/privacy" target="_blank" rel="noopener noreferrer">
          gumroad.com/privacy
        </a>
        .
      </p>

      <h2>Video</h2>
      <p>
        Some videos are embedded from YouTube in their privacy-enhanced mode, so YouTube doesn&apos;t set cookies
        until you press play. Once you play one, YouTube&apos;s own privacy policy applies to it.
      </p>

      <h2>Links</h2>
      <p>
        Links to Instagram and other sites take you off this site, and their own privacy policies apply there.
      </p>

      <h2>Your info</h2>
      <p>
        You can ask me what I have from you, or ask me to delete it, or take you off any list, any time. Just email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <p>
        This site isn&apos;t meant for kids under 13, and I don&apos;t knowingly collect anything from them. If this
        policy changes, I&apos;ll update it here and change the date at the top.
      </p>
    </article>
  );
}
