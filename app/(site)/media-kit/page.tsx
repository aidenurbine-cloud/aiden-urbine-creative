import Link from "next/link";
import {
  PULLED, KIT_TOTALS, PLATFORMS, PROOF, GENDER_MEN, AGES, COUNTRIES, CITIES, BRANDS, MAKES,
} from "@/lib/stats";

export const metadata = {
  title: "Media kit",
  description: "Audience, reach and what I make. Outdoor lifestyle from a truck in Montana.",
};

const pct = (n: number) => `${Math.round(n)}%`;

export default function MediaKit() {
  return (
    <div className="kit">
      <header className="page-head is-centered">
        <h1 className="page-title">Media kit</h1>
        <p className="page-desc">
          Outdoor lifestyle from a truck in Montana: hunting, whitewater, skiing and dirt roads. Shot and edited by me.
        </p>
        <p className="page-meta caps">Updated {PULLED}</p>
      </header>

      <div className="nums">
        {KIT_TOTALS.map(([n, label]) => (
          <div key={label}>
            <b>{n}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <h2 className="kh">Platforms</h2>
      <div className="tscroll">
        <table className="kt plat">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Platform</span>
              </th>
              <th scope="col">Followers</th>
              <th scope="col">Reach, 30 days</th>
              <th scope="col">Views</th>
            </tr>
          </thead>
          <tbody>
            {PLATFORMS.map((p) => (
              <tr key={p.name}>
                <td>
                  {p.name}
                  <em>
                    {p.href ? (
                      <a href={p.href} target="_blank" rel="noopener noreferrer">
                        {p.handle}
                      </a>
                    ) : (
                      p.handle
                    )}
                  </em>
                </td>
                <td>
                  {p.followers}
                  {p.note && <small>{p.note}</small>}
                </td>
                <td className={p.reach ? "" : "ph-num"}>{p.reach ?? "Not shared"}</td>
                <td>{p.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="proof">
        <b>{PROOF.top}</b> views on the top reel, and <b>{PROOF.over100k}</b> Facebook reels past 100K in December alone.
      </p>

      <h2 className="kh">Who watches</h2>
      <div className="aud">
        <div>
          <h3>Gender</h3>
          <div className="bar">
            <i style={{ width: `${GENDER_MEN}%` }} />
          </div>
          <p>
            <b>{GENDER_MEN}%</b> men, of followers with a known gender
          </p>
        </div>
        <div>
          <h3>Age</h3>
          <ul className="bars age">
            {AGES.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span>
                <i style={{ "--w": v } as React.CSSProperties} />
                <em>{pct(v)}</em>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Where</h3>
          <ul className="bars geo">
            {COUNTRIES.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span>
                <i style={{ "--w": v } as React.CSSProperties} />
                <em>{pct(v)}</em>
              </li>
            ))}
          </ul>
          <p className="cities">Top cities: {CITIES.join(", ")}</p>
        </div>
      </div>

      <h2 className="kh">Brands I&apos;ve worked with</h2>
      <p className="partners">
        {BRANDS.map((b, i) => (
          <span key={b}>
            {i > 0 && <span className="dot"> · </span>}
            {b}
          </span>
        ))}
      </p>

      <h2 className="kh">What I make</h2>
      <table className="kt">
        <tbody>
          {MAKES.map(([k, v]) => (
            <tr key={k}>
              <td>{k}</td>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ask">
        <div>
          <h3>Rates and packages</h3>
          <p>Monthly packages and one-off shoots. Tell me what you&apos;re launching and I&apos;ll send the rate card.</p>
        </div>
        <Link className="btn-solid" href="/contact">
          Get the rate card
        </Link>
      </div>
      <p className="kit-note">
        Pulled from the platforms on {PULLED}. Instagram and Facebook cover Nov 30 to Dec 29. Reach is added across the
        two, so someone who saw both counts twice. Audience is Instagram followers. TikTok and YouTube are follower and
        view totals.
      </p>
    </div>
  );
}
