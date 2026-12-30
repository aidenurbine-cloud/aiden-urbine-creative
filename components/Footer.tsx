import Link from "next/link";
import Stamp from "./Stamp";
import { EMAIL, INSTAGRAM } from "@/lib/projects";
import { FIELD_GRADES_1, hasFree } from "@/lib/shop";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <Link href="/" className="stamp" aria-label="Home">
          <Stamp id="ring-foot" />
        </Link>
        <div>
          <h4>Work with me</h4>
          <p>
            <Link href="/contact">{EMAIL}</Link>
            <br />
            Photo, video, monthly content
          </p>
        </div>
        <div>
          <h4>Follow</h4>
          <p>
            <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <br />
            <a href="https://www.tiktok.com/@urbineaiden5" target="_blank" rel="noopener noreferrer">
              TikTok
            </a>
            <br />
            <a href="https://www.youtube.com/@urbineaiden" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </p>
        </div>
        <div>
          <h4>Based in</h4>
          <p>
            Missoula, Montana
            <br />
            Working across the West
          </p>
        </div>
      </div>
      <div className="bigmark fit-mark">Aiden Urbine</div>
      <div className="foot-legal">
        <span>
          © {new Date().getFullYear()} Aiden Urbine Creative <span className="sep">·</span> <Link href="/privacy">Privacy</Link>
          {hasFree(FIELD_GRADES_1) && (
            <>
              {" "}
              <span className="sep">·</span> <Link href="/free-lut">Free LUT</Link>
            </>
          )}
        </span>
        <span>Shot on dirt roads</span>
      </div>
    </footer>
  );
}
