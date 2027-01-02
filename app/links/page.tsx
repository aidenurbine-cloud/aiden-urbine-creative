import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EMAIL, INSTAGRAM } from "@/lib/projects";
import { FIELD_GRADES_1 } from "@/lib/shop";
import { COMMON_UNIFORM as CU } from "@/lib/affiliate";

export const metadata: Metadata = {
  title: "Links",
  description: "Photo and video out of Missoula, Montana. Portfolio, LUTs, and how to reach me.",
  alternates: { canonical: "/links" },
};

// the link-in-bio page. edit this list to change what shows up, top to bottom.
// external: true opens in a new tab.
const LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: "Portfolio", href: "/" },
  { label: "Video work", href: "/video" },
  { label: "Instagram", href: `https://instagram.com/${INSTAGRAM}`, external: true },
  { label: "Work with me", href: "/contact" },
  { label: "Email me", href: `mailto:${EMAIL}` },
];

export default function Links() {
  const p = FIELD_GRADES_1;
  // live site only shows the Common Uniform spot once the real link is in lib/affiliate.ts
  const showCU = !!CU.LINK || process.env.VERCEL_ENV !== "production";
  return (
    <main className="lt">
      <header className="lt-head">
        <Link href="/" className="lt-name">Aiden Urbine</Link>
        <p className="lt-role">photographer, videographer, follower of dirt roads</p>
      </header>

      {showCU && (
        <a href={CU.LINK || "#"} className="lt-cu" target="_blank" rel="noopener sponsored">
          {CU.PHOTO && (
            <Image src={CU.PHOTO} alt={`Aiden in ${CU.name}`} width={1200} height={1500} className="lt-cu-photo" sizes="(max-width: 520px) 100vw, 480px" priority />
          )}
          <Image src="/images/brands/common-uniform.png" alt={CU.name} width={1358} height={499} className="lt-cu-logo" priority />
          {CU.line && <span className="lt-cu-line">{CU.line}</span>}
          {CU.CODE && (
            <span className="lt-cu-code">
              code {CU.CODE} for 10% off
            </span>
          )}
          <span className="lt-cu-more">{CU.LINK ? "commonuniform.com" : "Link coming"}</span>
        </a>
      )}

      <Link href="/presets" className="lt-feature">
        <Image src={p.art.banner} alt={p.name} width={2560} height={1440} sizes="(max-width: 520px) 100vw, 480px" priority />
        <span className="lt-feature-text">
          <strong>Field Grades</strong>
          <span>Vol. 1 LUTs, ${p.price}</span>
        </span>
      </Link>

      <ul className="lt-list">
        {LINKS.map((l) => (
          <li key={l.label}>
            {l.external || l.href.startsWith("mailto:") ? (
              <a href={l.href} className="lt-link" {...(l.external ? { target: "_blank", rel: "noopener" } : {})}>
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="lt-link">{l.label}</Link>
            )}
          </li>
        ))}
      </ul>

      <p className="lt-foot">Missoula, Montana</p>
    </main>
  );
}
