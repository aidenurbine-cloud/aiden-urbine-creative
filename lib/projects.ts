
import mkcCollections from "./collections/mkc.json";

// c = average color (placeholder while loading)
export type Photo = { src: string; w: number; h: number; c: string };
export type Media = Photo & { type?: "video"; poster?: string };

export type Collection = { slug: string; name: string; desc: string; cover: Photo; items: Media[] };
export type Category = Collection & { shoots: Collection[] };

export type Project = {
  slug: string;
  name: string;
  client: string;
  tag: string;
  location: string;
  desc: string;
  feature: Photo[];
  images: Photo[];
  categories?: Category[];
  youtube?: string; // video id, shown as an embed instead of a gallery
  hand: string; // short hand-lettered line under the title, in my words
  coord?: string; // where it was shot, shown small under the title
  picks?: Photo[]; // the frames that lead the project page
};

const RAW: Project[] = [
  {
    slug: "kfs",
    name: "Knowledge From Storms",
    client: "John Barklow",
    tag: "Video",
    location: "Book trailer",
    desc: "A book trailer for my friend John Barklow's Knowledge From Storms. Shot and edited by me.",
    hand: "For John Barklow.",
    youtube: "mCDqOHVNO3Q",
    feature: [{ src: "/images/kfs/poster.jpg", w: 1280, h: 720, c: "#555748" }],
    images: [],
  },
  {
    slug: "mkc",
    hand: "Three years and counting.",
    coord: "46.87° N, 113.99° W",
    picks: [
      { src: "/images/mkc/field-work/mkc-x-maria-lovely/001-00-cover-maria-lovely-467.jpg", w: 2000, h: 3000, c: "#87857b" },
      { src: "/images/mkc/culinary/001-01-26.jpg", w: 3000, h: 2001, c: "#352c16" },
    ],
    name: "Montana Knife Co.",
    client: "Montana Knife Co.",
    tag: "Photo + Video",
    location: "Missoula, MT",
    desc: "Three years and counting as a content creator for one of the fastest growing brands in the outdoor industry. Thousands of pieces of content and still going.",
    feature: [
      { src: "/images/mkc/apparel/001-01-18.jpg", w: 2000, h: 3000, c: "#313533" },
      { src: "/images/mkc/culinary/003-03-22.jpg", w: 2000, h: 3000, c: "#887e7b" },
      { src: "/images/mkc/culinary/001-01-26.jpg", w: 3000, h: 2001, c: "#352c16" },
    ],
    images: [
      { src: "/images/mkc/field-work/mkc-hellgate-hatchet/001-01-6.jpg", w: 2000, h: 3000, c: "#352413" },
      { src: "/images/mkc/apparel/006-06-13.jpg", w: 2000, h: 3000, c: "#5f605d" },
      { src: "/images/mkc/culinary/003-03-22.jpg", w: 2000, h: 3000, c: "#887e7b" },
      { src: "/images/mkc/apparel/004-04-4.jpg", w: 2000, h: 3000, c: "#5a3d34" },
      { src: "/images/mkc/apparel/001-01-18.jpg", w: 2000, h: 3000, c: "#313533" },
      { src: "/images/mkc/field-work/mkc-hellgate-hatchet/002-02-9.jpg", w: 2000, h: 3000, c: "#4a3d2f" },
      { src: "/images/mkc/studio-work/002-02-1.jpg", w: 3000, h: 3000, c: "#d7d7d7" },
      { src: "/images/mkc/culinary/002-02-25.jpg", w: 3000, h: 2001, c: "#382d19" },
      { src: "/images/mkc/field-work/mkc-hellgate-hatchet/006-06-11.jpg", w: 3000, h: 2000, c: "#39322b" },
      { src: "/images/mkc/apparel/003-03-16.jpg", w: 3000, h: 2000, c: "#3d453f" },
      { src: "/images/mkc/studio-work/005-05-3.jpg", w: 3000, h: 3000, c: "#8c8b8a" },
      { src: "/images/mkc/culinary/007-07-20.jpg", w: 2000, h: 3000, c: "#ab9b90" },
      { src: "/images/mkc/field-work/mkc-hellgate-hatchet/005-05-7.jpg", w: 2000, h: 3000, c: "#38342e" },
      { src: "/images/mkc/studio-work/003-03-14.jpg", w: 3000, h: 3000, c: "#ededed" },
      { src: "/images/mkc/culinary/001-01-26.jpg", w: 3000, h: 2001, c: "#352c16" },
      { src: "/images/mkc/studio-work/004-04-2.jpg", w: 3000, h: 3000, c: "#696969" },
      { src: "/images/mkc/culinary/006-06-19.jpg", w: 2000, h: 3000, c: "#9d8e87" },
      { src: "/images/mkc/field-work/mkc-hellgate-hatchet/004-04-8.jpg", w: 2000, h: 3000, c: "#4a3d2f" },
      { src: "/images/mkc/culinary/005-05-23.jpg", w: 2000, h: 3000, c: "#705b50" },
      { src: "/images/mkc/apparel/005-05-5.jpg", w: 2000, h: 3000, c: "#655a4f" },
      { src: "/images/mkc/apparel/007-07-12.jpg", w: 2000, h: 3000, c: "#6b4b43" },
      { src: "/images/mkc/apparel/002-02-17.jpg", w: 2000, h: 3000, c: "#605a52" },
      { src: "/images/mkc/field-work/mkc-hellgate-hatchet/003-03-10.jpg", w: 2000, h: 3000, c: "#635244" },
      { src: "/images/mkc/culinary/008-08-24.jpg", w: 2000, h: 3000, c: "#bab0ab" },
      { src: "/images/mkc/studio-work/001-01-15.jpg", w: 3000, h: 3000, c: "#b4b4b4" },
      { src: "/images/mkc/culinary/004-04-21.jpg", w: 2000, h: 3000, c: "#8b7a72" },
    ],
  },
  {
    slug: "rough-country",
    hand: "My truck is my homebase.",
    name: "Rough Country",
    client: "Rough Country",
    tag: "Photo + Video",
    location: "Nationwide",
    desc: "Current brand ambassador. My truck is my homebase, so shooting for one of the staples of the auto industry just makes sense.",
    feature: [
      { src: "/images/rough-country-gallery/9.jpg", w: 2000, h: 3000, c: "#5b5148" },
      { src: "/images/rough-country-gallery/AIDEN%20URBINE%20F250-29.jpg", w: 2000, h: 3000, c: "#605e56" },
      { src: "/images/rough-country-gallery/11.jpg", w: 2000, h: 3000, c: "#2f2f2d" },
    ],
    images: [
      { src: "/images/rough-country-gallery/9.jpg", w: 2000, h: 3000, c: "#5b5148" },
      { src: "/images/rough-country-gallery/AIDEN%20URBINE%20F250-29.jpg", w: 2000, h: 3000, c: "#605e56" },
      { src: "/images/rough-country-gallery/11.jpg", w: 2000, h: 3000, c: "#2f2f2d" },
      { src: "/images/rough-country-gallery/2-102.jpg", w: 2000, h: 3000, c: "#aca69c" },
      { src: "/images/rough-country-gallery/AT%20THE%20ROCK-105.jpg", w: 2000, h: 3000, c: "#919089" },
      { src: "/images/rough-country-gallery/AIDEN%20URBINE%20F250-38.jpg", w: 2000, h: 3000, c: "#9d9c93" },
      { src: "/images/rough-country-gallery/10.jpg", w: 2000, h: 3000, c: "#7a7875" },
      { src: "/images/rough-country-gallery/AT%20THE%20ROCK-102.jpg", w: 2000, h: 3000, c: "#83796d" },
      { src: "/images/rough-country-gallery/AT%20THE%20ROCK-104.jpg", w: 2000, h: 3000, c: "#aca69c" },
      { src: "/images/rough-country-gallery/14.jpg", w: 2000, h: 3000, c: "#3b2d20" },
      { src: "/images/rough-country-gallery/15.jpg", w: 2000, h: 3000, c: "#5e4c3e" },
      { src: "/images/rough-country-gallery/6.jpg", w: 2000, h: 3000, c: "#6d7374" },
      { src: "/images/rough-country-gallery/AT%20THE%20ROCK-106.jpg", w: 2000, h: 3000, c: "#99968f" },
    ],
  },
  {
    slug: "immersion-research",
    hand: "Huck sesh at the Elk River.",
    coord: "49.50° N, 115.06° W",
    name: "Immersion Research",
    client: "Immersion Research",
    tag: "Photo + Video",
    location: "Montana",
    desc: "Huck sesh at the Elk River, and the camo Old Man Hat out shooting clays above Missoula.",
    youtube: "M1gJ6HImOgE",
    feature: [{ src: "/images/immersion-research/cover.jpg", w: 1280, h: 720, c: "#595849" }],
    images: [
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-1.jpg", w: 2000, h: 3000, c: "#625540" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-6.jpg", w: 2000, h: 3000, c: "#675c49" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-44.jpg", w: 2000, h: 3000, c: "#584928" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-10.jpg", w: 2000, h: 3000, c: "#777674" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-23.jpg", w: 2000, h: 3000, c: "#8f8d83" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-28.jpg", w: 2000, h: 3000, c: "#c7c7c2" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-31.jpg", w: 2000, h: 3000, c: "#949792" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-48.jpg", w: 2000, h: 3000, c: "#b3afa0" },
      { src: "/images/immersion-research/ALU-IR%20OLD%20MAN%20HAT-CAMO-54.jpg", w: 3000, h: 2000, c: "#7a7565" },
    ],
  },
  {
    slug: "badfish",
    hand: "On the Arkansas River.",
    coord: "38.53° N, 105.99° W",
    name: "Badfish SUP",
    client: "Badfish SUP",
    tag: "Photo",
    location: "Salida, CO",
    desc: "Photographed the Salida-based brand's growing river surf and SUP collection on the Arkansas River. Shot where it lives.",
    feature: [
      { src: "/images/badfish-gallery/lunchcounterreverse.emh%20%2836%20of%2061%29.jpg", w: 3000, h: 2002, c: "#4f5547" },
      { src: "/images/badfish-gallery/badfish%20flyweight%20jh.emh%20%2811%20of%2011%29.jpg", w: 2002, h: 3000, c: "#7e8d8f" },
      { src: "/images/badfish-gallery/badfish%20reverse%20coast%20%2B%20chelan.emh%20%286%20of%206%29.jpg", w: 3000, h: 2002, c: "#d0c0b5" },
    ],
    images: [
      { src: "/images/badfish-gallery/badfish%20flyweight%20glacier.emh%20%2810%20of%2012%29.jpg", w: 3000, h: 2002, c: "#c0b9b2" },
      { src: "/images/badfish-gallery/lunchcounterreverse.emh%20%2836%20of%2061%29.jpg", w: 3000, h: 2002, c: "#4f5547" },
      { src: "/images/badfish-gallery/badfish%20flyweight%20jh.emh%20%2811%20of%2011%29.jpg", w: 2002, h: 3000, c: "#7e8d8f" },
      { src: "/images/badfish-gallery/badfish%20flyweight%20glacier.emh%20%2812%20of%2012%29.jpg", w: 3000, h: 2002, c: "#908b86" },
      { src: "/images/badfish-gallery/lunchcounterreverse.emh%20%2846%20of%2061%29.jpg", w: 3000, h: 2002, c: "#4b5754" },
      { src: "/images/badfish-gallery/badfish%20reverse%20coast%20%2B%20chelan.emh%20%286%20of%206%29.jpg", w: 3000, h: 2002, c: "#d0c0b5" },
      { src: "/images/badfish-gallery/badfish%20flyweight%20glacier.emh%20%283%20of%2012%29.jpg", w: 3000, h: 2002, c: "#878688" },
      { src: "/images/badfish-gallery/lunchcounterreverse.emh%20%289%20of%2061%29.jpg", w: 3000, h: 2002, c: "#778176" },
      { src: "/images/badfish-gallery/badfish%20flyweight%20glacier.emh%20%284%20of%2012%29.jpg", w: 3000, h: 2002, c: "#b3afa8" },
    ],
  },
  {
    slug: "marin-moto-ranch",
    hand: "Built for the brand launch.",
    coord: "38.05° N, 122.75° W",
    name: "Marin Moto Ranch",
    client: "Marin Moto Ranch",
    tag: "Photo + Video",
    location: "Marin County, CA",
    desc: "Built a full content package for the brand launch of MMR. Lifestyle and brand video for a fast moving startup out of Marin County.",
    feature: [
      { src: "/images/marin-gallery/ROUTEEMH-3.jpg", w: 3000, h: 2001, c: "#959394" },
      { src: "/images/marin-gallery/ROUTEEMH-58.jpg", w: 2001, h: 3000, c: "#9d9d8c" },
      { src: "/images/marin-gallery/ROUTEEMH-67.jpg", w: 2001, h: 3000, c: "#849198" },
    ],
    images: [
      { src: "/images/marin-gallery/ROUTEEMH-3.jpg", w: 3000, h: 2001, c: "#959394" },
      { src: "/images/marin-gallery/ROUTEEMH-58.jpg", w: 2001, h: 3000, c: "#9d9d8c" },
      { src: "/images/marin-gallery/ROUTEEMH-20.jpg", w: 3000, h: 2001, c: "#969a98" },
      { src: "/images/marin-gallery/ROUTEEMH-61.jpg", w: 2001, h: 3000, c: "#aa9f81" },
      { src: "/images/marin-gallery/ROUTEEMH-67.jpg", w: 2001, h: 3000, c: "#849198" },
    ],
  },
  {
    slug: "personal",
    hand: "The work I do for myself.",
    name: "Personal",
    client: "Aiden Urbine",
    tag: "Photo",
    location: "The West",
    desc: "My favorite frames from the past few years. The work I do for myself.",
    feature: [
      { src: "/images/personal-gallery/not%20images.jpg", w: 3000, h: 2000, c: "#595859" },
      { src: "/images/personal-gallery/honest%20story.JPG", w: 3000, h: 2001, c: "#959da1" },
      { src: "/images/personal-gallery/DSC00372.JPG", w: 3000, h: 2000, c: "#a4886f" },
    ],
    images: [
      { src: "/images/personal-gallery/AIDEN%20URBINE%20TRUCK-12.jpg", w: 2000, h: 3000, c: "#332f23" },
      { src: "/images/personal-gallery/AIDEN%20URBINE%20TRUCK-3.jpg", w: 2000, h: 3000, c: "#4c3d2c" },
      { src: "/images/personal-gallery/AIDEN%20URBINE%20TRUCK-25.jpg", w: 2000, h: 3000, c: "#a19988" },
      { src: "/images/personal-gallery/not%20images.jpg", w: 3000, h: 2000, c: "#595859" },
      { src: "/images/personal-gallery/honest%20story.JPG", w: 3000, h: 2001, c: "#959da1" },
      { src: "/images/personal-gallery/DSC00372.JPG", w: 3000, h: 2000, c: "#a4886f" },
      { src: "/images/personal-gallery/garb2022images-4.JPG", w: 2000, h: 3000, c: "#888984" },
      { src: "/images/personal-gallery/FLAG%20NOR%20FAIL%20-%20DAY%201%20-%20EXPORT4-31.JPG", w: 2000, h: 3000, c: "#86837f" },
      { src: "/images/personal-gallery/6195AF7A-117F-4DF7-9017-664EE5CA020A.JPG", w: 1687, h: 3000, c: "#766458" },
      { src: "/images/personal-gallery/Full%20size-01.jpg", w: 2000, h: 3000, c: "#745a52" },
      { src: "/images/personal-gallery/de.JPG", w: 3000, h: 1999, c: "#898964" },
      { src: "/images/personal-gallery/hero.JPG", w: 3000, h: 2000, c: "#72777b" },
      { src: "/images/personal-gallery/IMG_4968.jpg", w: 1386, h: 3000, c: "#767472" },
      { src: "/images/personal-gallery/ocean%20surf%20emh-2.jpg", w: 3000, h: 2000, c: "#7b8787" },
      { src: "/images/personal-gallery/John%20parc-0%202.JPG", w: 2000, h: 3000, c: "#736a63" },
      { src: "/images/personal-gallery/Full%20size-0.JPG", w: 2000, h: 3000, c: "#6c432b" },
      { src: "/images/personal-gallery/AT%20THE%20ROCK-109.jpg", w: 2000, h: 3000, c: "#a7a39c" },
      { src: "/images/personal-gallery/IMG_5092.JPG", w: 2026, h: 3000, c: "#82b2c3" },
      { src: "/images/personal-gallery/winnebago%20hero.JPG", w: 3000, h: 2001, c: "#827d73" },
      { src: "/images/personal-gallery/IMG_0267.JPG", w: 2000, h: 3000, c: "#675d58" },
      { src: "/images/personal-gallery/Full%20size-2.JPG", w: 2001, h: 3000, c: "#605e5c" },
      { src: "/images/personal-gallery/nicole%20senior-13.jpg", w: 2000, h: 3000, c: "#5f5853" },
      { src: "/images/personal-gallery/hero%20image.JPG", w: 3000, h: 2000, c: "#544741" },
      { src: "/images/personal-gallery/AT%20THE%20ROCK-111.jpg", w: 2000, h: 3000, c: "#89867d" },
      { src: "/images/personal-gallery/real%20light.JPG", w: 3000, h: 2024, c: "#857b5d" },
      { src: "/images/personal-gallery/IMG_0265.JPG", w: 2000, h: 3000, c: "#a3a6a6" },
      { src: "/images/personal-gallery/FLAG%20NOR%20FAIL%20-%20DAY%201%20-%20EXPORT%201-13.JPG", w: 2000, h: 3000, c: "#372a22" },
      { src: "/images/personal-gallery/R1-06737-0035.JPG", w: 2006, h: 3000, c: "#91928b" },
      { src: "/images/personal-gallery/Full%20size-4.JPG", w: 2000, h: 3000, c: "#5d4338" },
      { src: "/images/personal-gallery/nicole%20senior-34.jpg", w: 3000, h: 2000, c: "#7d6e5c" },
      { src: "/images/personal-gallery/AT%20THE%20ROCK-107.jpg", w: 2000, h: 3000, c: "#9b968a" },
      { src: "/images/personal-gallery/IMG_0260.JPG", w: 2000, h: 3000, c: "#3f3632" },
      { src: "/images/personal-gallery/John%20parc-0.JPG", w: 2000, h: 3000, c: "#918f8a" },
      { src: "/images/personal-gallery/FLAG%20NOR%20FAIL%20-%20DAY%201%20-%20EXPORT4-28.JPG", w: 2000, h: 3000, c: "#92897f" },
      { src: "/images/personal-gallery/IMG_0268.JPG", w: 2000, h: 3000, c: "#545554" },
      { src: "/images/personal-gallery/nicole%20senior-38.jpg", w: 3000, h: 2000, c: "#57483d" },
      { src: "/images/personal-gallery/FLAG%20NOR%20FAIL%20-%20DAY%201%20-%20EXPORT%203-4.JPG", w: 2000, h: 3000, c: "#afa298" },
      { src: "/images/personal-gallery/AT%20THE%20ROCK-110.jpg", w: 2000, h: 3000, c: "#898c89" },
      { src: "/images/personal-gallery/sickest%20shit%20ever-1.JPG", w: 2001, h: 3000, c: "#635a55" },
      { src: "/images/CV/hometown.jpg", w: 3000, h: 2001, c: "#605e54" },
      { src: "/images/CV/half%20dome%20scenic.JPG", w: 2000, h: 3000, c: "#4a4845" },
    ],
  },
];

const CATEGORIES: Record<string, Category[]> = { mkc: mkcCollections as Category[] };

export const projects: Project[] = RAW.map((p) => {
  const categories = CATEGORIES[p.slug];
  if (!categories) return p;
  const media = categories.flatMap((c) => [...c.items, ...c.shoots.flatMap((s) => s.items)]);
  return { ...p, categories, images: media.filter((m) => m.type !== "video") };
});

// a category made only of videos lives in the Video section, not with the photos
export const isVideoCategory = (c: Category) =>
  c.shoots.length === 0 && c.items.length > 0 && c.items.every((m) => m.type === "video");

export const photoCategories = (p: Project) => (p.categories ?? []).filter((c) => !isVideoCategory(c));

// video side of the site: one group per client
export type VideoCat = { name: string; href: string; items: Media[]; desc: string };
export type VideoGroup = { slug: string; name: string; href: string; youtube?: string; desc?: string; cats: VideoCat[] };

const VIDEO_NAMES: Record<string, string> = { mkc: "Montana Knife Company" };

export function videoGroups(): VideoGroup[] {
  const out: VideoGroup[] = [];
  for (const p of projects) {
    const cats = (p.categories ?? []).filter(isVideoCategory).map((c) => ({
      name: c.name,
      href: `/work/${p.slug}/${c.slug}`,
      items: c.items,
      desc: c.desc,
    }));
    if (p.youtube) out.push({ slug: p.slug, name: p.name, href: `/work/${p.slug}`, youtube: p.youtube, desc: p.desc, cats });
    else if (cats.length) out.push({ slug: p.slug, name: VIDEO_NAMES[p.slug] ?? p.name, href: `/video/${p.slug}`, cats });
  }
  // full edits first
  return [...out.filter((g) => g.youtube), ...out.filter((g) => !g.youtube)];
}

export const getVideoGroup = (slug: string) => videoGroups().find((g) => g.slug === slug && !g.youtube);

export function getCategory(slug: string, category: string) {
  return getProject(slug)?.categories?.find((c) => c.slug === category);
}

export function getShoot(slug: string, category: string, shoot: string) {
  return getCategory(slug, category)?.shoots.find((s) => s.slug === shoot);
}

export function coversFor(p: Project, only?: Category) {
  return (only ? [only] : photoCategories(p)).flatMap((c) =>
    c.shoots.length
      ? c.shoots.map((s) => ({ href: `/work/${p.slug}/${c.slug}/${s.slug}`, name: s.name, cover: s.cover }))
      : [{ href: `/work/${p.slug}/${c.slug}`, name: c.name, cover: c.cover }]
  );
}

export const prints: (Photo & { note: string })[] = [
  { src: "/images/CV/hometown.jpg", w: 3000, h: 2001, c: "#605e54", note: "hometown" },
  { src: "/images/CV/aiden%20kayaking.JPG", w: 2000, h: 3000, c: "#4e4a45", note: "me, kayaking" },
  { src: "/images/CV/mexico%20dirtbag%20camp.JPG", w: 2000, h: 3000, c: "#675d58", note: "mexico dirtbag camp" },
  { src: "/images/CV/car%20loaded%20down%20with%20surfboards.JPG", w: 2000, h: 3000, c: "#4e4638", note: "loaded down w/ boards" },
  { src: "/images/CV/Mt%20Whitney%201.JPG", w: 2000, h: 3000, c: "#a0a29c", note: "Mt. Whitney" },
  { src: "/images/CV/half%20dome%20scenic.JPG", w: 2000, h: 3000, c: "#4a4845", note: "Half Dome" },
];

export const portrait: Photo = { src: "/images/aiden-portrait.jpg", w: 2000, h: 3000, c: "#898275" };

export const EMAIL = "aiden@aidenurbine.com";
export const INSTAGRAM = "urbineaiden";

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

// home page photos: [project, file]
const FAVORITES: [string, string][] = [
  ["personal", "not%20images.jpg"],
  ["mkc", "field-work/mkc-x-maria-lovely/001-00-cover-maria-lovely-467.jpg"],
  ["personal", "AIDEN%20URBINE%20TRUCK-25.jpg"],
  ["personal", "de.JPG"],
  ["personal", "AIDEN%20URBINE%20TRUCK-12.jpg"],
  ["personal", "half%20dome%20scenic.JPG"],
  ["personal", "ocean%20surf%20emh-2.jpg"],
  ["mkc", "field-work/mkc-x-maria-lovely/014-13-maria-lovely-450.jpg"],
  ["personal", "Full%20size-2.JPG"],
  ["personal", "hometown.jpg"],
];

export const favorites = FAVORITES.map(([slug, file]) => {
  const project = getProject(slug)!;
  const photo = project.images.find((p) => decodeURIComponent(p.src).endsWith("/" + decodeURIComponent(file)));
  if (!photo) throw new Error(`Favorite not found: ${slug}/${file}`);
  return { ...photo, project };
});

