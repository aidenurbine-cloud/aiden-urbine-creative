// the rate card brands get when they ask for it on the media kit page.
// fill in each price (like "$1,200 / month"). until every price is filled in,
// requests still reach you, but the brand isn't sent anything automatically,
// so you can reply yourself.

export type Rate = { name: string; what: string; price: string };

export const RATES: Rate[] = [
  { name: "Monthly content", what: "Reels on my feed, UGC, story sets and photos, every month", price: "" },
  { name: "UGC for ads", what: "Raw and edited cuts, with paid usage if you need it", price: "" },
  { name: "Photo day", what: "Product in the field, lifestyle and action", price: "" },
  { name: "Video", what: "Short films, YouTube integrations, drone and FPV", price: "" },
];

// extra lines at the bottom of the rate card email (usage, travel, turnaround). optional.
export const RATE_NOTES: string[] = [];

export const rateCardReady = () => RATES.every((r) => r.price.trim().length > 0);
