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

// the big disclaimer at the top of the emailed card. shown in short form on the page too.
export const RATE_DISCLAIMER = [
  "HEADS UP: THESE ARE NOT FIXED RATES.",
  "Every project is different. Final pricing depends on the scope, paid usage, exclusivity and travel, so treat these as a starting point, not a quote.",
  "Getting this rate card also doesn't mean we're booked or that I've said yes to working together. I only take on brands that fit what I do, and I'll let you know if it's a match.",
];

// extra lines under the prices in the email. optional.
export const RATE_NOTES: string[] = [];

export const rateCardReady = () => RATES.every((r) => r.price.trim().length > 0);
