"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Stamp from "./Stamp";
import { projects, photoCategories, INSTAGRAM } from "@/lib/projects";

export default function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const here = (href: string) => (path === href ? " is-here" : "");

  return (
    <aside className={`side${open ? " is-open" : ""}`}>
      <div className="side-top">
        <Link href="/" className="wordmark">
          <span>Aiden</span> <span>Urbine</span>
        </Link>
        <span className="mini" aria-hidden="true">
          <Stamp id="ring-mini" />
        </span>
        <button type="button" className="menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "close" : "menu"}
        </button>
      </div>

      <div className="side-body">
        <p className="side-role">photographer, videographer, follower of dirt roads</p>

        <nav aria-label="Main">
          <section className="nav-sec">
            <Link href="/" className={`nav-h${here("/")}`}>
              Work
            </Link>
            <ul className="nav-list">
              {projects.map((p) => {
                const base = `/work/${p.slug}`;
                const inside = path === base || path.startsWith(base + "/");
                const cats = photoCategories(p);
                return (
                  <li key={p.slug}>
                    <Link href={base} className={`w${here(base) || (inside ? " is-open" : "")}`}>
                      {p.name}
                    </Link>
                    {inside && cats.length > 0 && (
                      <ul className="work-sub">
                        {cats.map((c) => {
                          const cat = `${base}/${c.slug}`;
                          const inCat = path === cat || path.startsWith(cat + "/");
                          return (
                            <li key={c.slug}>
                              <Link href={cat} className={`w${here(cat) || (inCat ? " is-open" : "")}`}>
                                {c.name}
                              </Link>
                              {inCat && c.shoots.length > 0 && (
                                <ul className="work-sub">
                                  {c.shoots.map((sh) => (
                                    <li key={sh.slug}>
                                      <Link href={`${cat}/${sh.slug}`} className={`w${here(`${cat}/${sh.slug}`)}`}>
                                        {sh.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="nav-sec">
            <Link href="/video" className={`nav-h${path.startsWith("/video") ? " is-here" : ""}`}>
              Video
            </Link>
          </section>

          <section className="nav-sec">
            <Link href="/media-kit" className={`nav-h${here("/media-kit")}`}>
              Media kit
            </Link>
          </section>

          <section className="nav-sec">
            <Link href="/presets" className={`nav-h${here("/presets")}`}>
              Presets
            </Link>
          </section>

          <section className="nav-sec">
            <Link href="/about" className={`nav-h${here("/about")}`}>
              About
            </Link>
            <ul className="nav-list">
              <li>
                <a className="w" href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </section>

          <Link href="/contact" className={`hire${here("/contact")}`}>
            Work with me
          </Link>

          <Link href="/about" className="stamp" aria-label="About">
            <Stamp id="ring-side" />
          </Link>
        </nav>
      </div>
    </aside>
  );
}
