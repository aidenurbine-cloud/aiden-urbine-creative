// the rate card. server only: never import this from a "use client" file, or the prices
// end up in the site's public javascript. brands only get these by email, after they ask
// with their email on the media kit page. these are starting prices: usage rights, exclusivity and travel
// get quoted per project.

export type Rate = { name: string; what: string; price: string };

export const RATES: Rate[] = [
  { name: "Monthly partner", what: "Reels on my feed, UGC, story sets and photos, every month", price: "From $1,200 / month" },
  { name: "Integrated reel", what: "One reel on my Instagram and Facebook, your product in it", price: "$600" },
  { name: "UGC video", what: "Raw and edited cut for your ads", price: "$350, or 3 for $900" },
  { name: "Story set", what: "A set of Instagram stories with your link", price: "$200" },
  { name: "Photo day", what: "Product in the field, lifestyle and action", price: "$1,500, half day $850" },
  { name: "Video production day", what: "Short films, YouTube integrations, drone and FPV", price: "From $2,500, edit included" },
];

// extra lines under the prices, on the page and in the email.
export const RATE_NOTES: string[] = [
  "These are starting prices. Paid usage, exclusivity and travel get quoted per project.",
];

export const rateCardReady = () => RATES.every((r) => r.price.trim().length > 0);
