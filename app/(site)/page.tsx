import Image from "next/image";
import Link from "next/link";
import Feed from "@/components/Feed";
import Photo from "@/components/Photo";
import { favorites, projects, portrait } from "@/lib/projects";
import { HOME_STATS } from "@/lib/stats";

const HUCK = "https://www.youtube.com/watch?v=M1gJ6HImOgE";

export default function Home() {
  const items = favorites.map((f) => ({
    ...f,
    alt: f.project.name,
    caption: f.project.name,
    href: `/work/${f.project.slug}`,
  }));
  return (
    <div className="home">
      <h1 className="sr-only">Aiden Urbine, photo and video.</h1>

      <div className="bname" aria-hidden="true">
        <span className="fit">Aiden Urbine</span>
      </div>
      <div className="bsub">
        <p>photographer, videographer, follower of dirt roads</p>
        <p className="hand">My truck is my homebase.</p>
      </div>

      <section className="bstats" aria-label="Numbers">
        <div className="bnums">
          {HOME_STATS.map(([n, label]) => (
            <div key={label}>
              <b>{n}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <Link className="bmore" href="/media-kit">
          Full media kit
        </Link>
      </section>

      <section className="bfav">
        <div className="bhead">
          <h2>The good ones.</h2>
          <span className="caps">Favorites, uncropped</span>
        </div>
        <Feed items={items} priority={3} wide />
      </section>

      <section className="bfeat">
        <div className="bhead">
          <h2>Huck sesh at the Elk River</h2>
          <span className="caps">Featured project · Immersion Research</span>
        </div>
        <a className="bfilm" href={HUCK} target="_blank" rel="noopener noreferrer" aria-label="Watch Huck sesh at the Elk River on YouTube">
          <Image src="/images/immersion-research/cover.jpg" width={1280} height={720} sizes="100vw" alt="Kayaker below a big waterfall on the Elk River" />
          <span className="play" aria-hidden="true" />
        </a>
        <div className="bfeat-foot">
          <p className="hand">The water was cold.</p>
          <p>
            <a className="u" href={HUCK} target="_blank" rel="noopener noreferrer">
              Watch on YouTube
            </a>{" "}
            <span className="sep">·</span>{" "}
            <Link className="u" href="/work/immersion-research">
              See the project
            </Link>
          </p>
        </div>
      </section>

      <section className="bwork" id="work">
        <div className="bhead">
          <h2>Work</h2>
          <span className="caps">One project at a time</span>
        </div>
        <ol className="bindex">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`}>
                <b>{p.name}</b>
                <span>
                  {p.tag}, {p.location}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="babout">
        <Photo photo={portrait} alt="Aiden standing in front of his truck" sizes="(min-width: 900px) 40vw, 100vw" />
        <div>
          <h2>I live out of my truck for fun.</h2>
          <p>Elk camp, whitewater, ski lines, the odd surf trip. I shoot all of it out of a 2000 F250 with 200,000 miles on it.</p>
          <p>
            <Link className="u" href="/about">
              The longer version
            </Link>
          </p>
        </div>
      </section>

      <section className="bcta">
        <h2>Want content that doesn&apos;t look like an ad?</h2>
        <Link className="bbtn" href="/contact">
          Work with me
        </Link>
      </section>
    </div>
  );
}
