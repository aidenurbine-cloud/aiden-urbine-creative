// media kit numbers. pulled from the platforms on Dec 30, 2026.
// instagram and facebook cover Nov 30 to Dec 29. update these by hand when you refresh the kit.

export const PULLED = "Dec 30, 2026";

// the four big ones on the home page
export const HOME_STATS: [string, string][] = [
  ["131K", "Followers"],
  ["101K", "New in 30 days"],
  ["4.3M", "Reached in 30 days"],
  ["2.2M", "Top reel views"],
];

export const KIT_TOTALS: [string, string][] = [
  ["131K", "followers on Instagram, Facebook, TikTok and YouTube"],
  ["4.3M", "accounts reached in the last 30 days"],
  ["5.6M", "video views in the last 30 days"],
  ["500K", "likes, comments and shares in the last 30 days"],
];

export type Platform = { name: string; handle: string; href?: string; followers: string; note?: string; reach?: string; views: string };

export const PLATFORMS: Platform[] = [
  { name: "Instagram", handle: "@urbineaiden", href: "https://instagram.com/urbineaiden", followers: "33.9K", reach: "923K", views: "1.2M reel plays, 30 days" },
  { name: "Facebook", handle: "Aiden Urbine Creative", followers: "91.2K", note: "up 89.7K this month", reach: "3.4M", views: "4.4M video views, 30 days" },
  { name: "TikTok", handle: "@urbineaiden5", href: "https://www.tiktok.com/@urbineaiden5", followers: "6K", note: "started Dec 8", views: "24.9K likes, 11 videos" },
  { name: "YouTube", handle: "@urbineaiden", href: "https://www.youtube.com/@urbineaiden", followers: "551", views: "113K views, all time" },
];

export const PROOF = { top: "2.2M", over100k: "19" };

export const GENDER_MEN = 88;
export const AGES: [string, number][] = [
  ["18 to 24", 9.8],
  ["25 to 34", 26.3],
  ["35 to 44", 26],
  ["45 to 54", 17.5],
  ["55 to 64", 12.1],
  ["65+", 6.8],
];
export const COUNTRIES: [string, number][] = [
  ["United States", 74],
  ["Canada", 5.4],
  ["Argentina", 5.4],
  ["United Kingdom", 2.5],
];
export const CITIES = ["Missoula", "Bozeman", "Los Angeles", "New York", "Denver", "Phoenix", "Boise"];

export const BRANDS = ["The Common Uniform", "Montana Knife Co.", "Rough Country", "Immersion Research", "Badfish SUP", "Marin Moto Ranch", "LaCrosse Footwear", "Turtlebox Audio"];

export const MAKES: [string, string][] = [
  ["Monthly content", "Reels on my feed, UGC, story sets and photos, every month"],
  ["UGC for ads", "Raw and edited cuts, with paid usage if you need it"],
  ["Photo days", "Product in the field, lifestyle and action"],
  ["Video", "Short films, YouTube integrations, drone and FPV"],
];
