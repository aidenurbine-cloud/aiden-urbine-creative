"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Photo from "./Photo";
import VideoTile from "./VideoTile";
import type { Photo as PhotoType, Media } from "@/lib/projects";

export type FeedItem = Media & { alt: string; caption?: string; href?: string };

const ratio = (p: PhotoType) => p.w / p.h;

// justified rows: fill a row until the aspect ratios add up to the target
const DESKTOP = [1.8, 2.4, 1.6, 2.1];
const MAX = 4; // never more than four photos in a row
const PHONE = [1.3];
const WIDE = [2.6, 3.1, 2.4, 2.9]; // full-width rows run taller

function rows(items: FeedItem[], targets: number[]) {
  const out: number[][] = [];
  let row: number[] = [];
  let sum = 0;
  items.forEach((it, i) => {
    row.push(i);
    sum += ratio(it);
    if (sum >= targets[out.length % targets.length] || row.length >= MAX) {
      out.push(row);
      row = [];
      sum = 0;
    }
  });
  if (row.length) {
    const target = targets[out.length % targets.length];
    if (!out.length || sum >= target * 0.75) out.push(row);
    else {
      // short last row: share the photos of the last two rows out evenly
      const prevTarget = targets[(out.length - 1) % targets.length];
      const both = [...out.pop()!, ...row];
      const r = both.map((i) => ratio(items[i]));
      const total = r.reduce((a, b) => a + b, 0);
      if (total <= prevTarget * 1.3 && both.length <= MAX) out.push(both);
      else {
        let best = 1;
        let bestDiff = Infinity;
        for (let k = 1, acc = r[0]; k < both.length; acc += r[k], k++) {
          const diff = Math.abs(acc - (total - acc));
          if (diff < bestDiff) [best, bestDiff] = [k, diff];
        }
        out.push(both.slice(0, best), both.slice(best));
      }
    }
  }
  return out;
}

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 699px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

export default function Feed({
  items,
  priority = 1,
  wide = false,
  where,
}: {
  items: FeedItem[];
  priority?: number;
  wide?: boolean; // edge to edge with tight gaps (home page favorites)
  where?: string; // shown under each frame, after the frame number
}) {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const phone = usePhone();
  const n = items.length;

  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  const cur = open === null ? null : items[open];
  const grouped = rows(items, phone ? PHONE : wide ? WIDE : DESKTOP);
  const total = String(n).padStart(2, "0");

  return (
    <>
      <div className={`grid${wide ? " is-wide" : ""}`}>
        {grouped.map((r, k) => {
          const sum = r.reduce((a, i) => a + ratio(items[i]), 0);
          // don't stretch a short last row
          const last = k === grouped.length - 1 && sum < (phone ? 1 : wide ? 2.2 : 1.8);
          return (
            <div key={r[0]} className={`grid-row${last ? " is-last" : ""}`}>
              {r.map((i) => {
                const it = items[i];
                const share = ratio(it) / sum;
                return (
                  <div key={i} className="grid-fig" style={{ flex: `${ratio(it)} 1 0` }}>
                    <button
                      type="button"
                      className="grid-cell"
                      onClick={() => setOpen(i)}
                      aria-label={`View ${it.alt} full screen`}
                    >
                      {it.type === "video" ? (
                        <VideoTile video={it} />
                      ) : (
                        <Photo
                          photo={it}
                          alt={it.alt}
                          sizes={`(min-width: 900px) ${Math.ceil(share * (wide ? 80 : 75))}vw, ${Math.ceil(share * 100)}vw`}
                          priority={i < priority}
                        />
                      )}
                    </button>
                    <div className="cap" aria-hidden="true">
                      <span>{`Fr. ${String(i + 1).padStart(2, "0")} / ${total}`}</span>
                      <span>{where ?? ""}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {cur && open !== null && (
        <div
          className="viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="viewer-img">
            {cur.type === "video" ? (
              <video
                key={cur.src}
                className="viewer-video"
                src={cur.src}
                poster={cur.poster}
                controls
                autoPlay
                playsInline
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <Image key={cur.src} src={cur.src} alt={cur.alt} fill sizes="100vw" style={{ objectFit: "contain" }} />
            )}
          </div>
          <div className="viewer-bar" onClick={(e) => e.stopPropagation()}>
            <span>
              {cur.caption && cur.href && <Link href={cur.href}>{cur.caption}</Link>}
            </span>
            <span className="viewer-ctrls">
              <button type="button" onClick={() => go(-1)} aria-label="Previous photo">
                prev
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next photo">
                next
              </button>
              <button type="button" onClick={() => setOpen(null)}>
                close
              </button>
            </span>
          </div>
        </div>
      )}
    </>
  );
}
