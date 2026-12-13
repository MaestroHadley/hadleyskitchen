export type BakeryEvent = {
  title: string;
  startsAt: string;
  endsAt: string;
  location?: string;
  preorderSchedule?: { opensOn: string; pickupOn: string };
  description?: string;
  preorderUrl?: string;
  preorderPickup?: boolean;
};

export const eventTimeZone = "America/Los_Angeles";

// Use ISO timestamps with the Eugene UTC offset (-07:00 PDT or -08:00 PST).
export const bakeryEvents: readonly BakeryEvent[] = [
  {
    title: "Christmas Preorders: Cookie Pickup",
    startsAt: "2026-12-20T17:00:00-08:00",
    endsAt: "2026-12-20T19:00:00-08:00",
    location: "527 N Garden Way, Eugene, OR 97401",
    description: "Preorder pickup only. Holiday Cookie Boxes ($18) and salted brown butter chocolate chip cookies by the dozen ($23). Check the shop for availability.",
    preorderPickup: true,
    preorderUrl: "https://app.simply-bread.co/hadleyskitchen/",
  },
  {
    title: "Christmas Preorders: Final Pickup of 2026",
    startsAt: "2026-12-22T17:00:00-08:00",
    endsAt: "2026-12-22T19:00:00-08:00",
    location: "527 N Garden Way, Eugene, OR 97401",
    description: "Preorder pickup only. Rustic sourdough ($8), roasted garlic and jalapeño cheddar sourdough ($13 each), cranberry, jalapeño and aged white cheddar holiday wreaths ($14), plain focaccia ($8), Holiday Cookie Boxes ($18), and salted brown butter chocolate chip cookies by the dozen ($23). Check the shop for availability.",
    preorderPickup: true,
    preorderUrl: "https://app.simply-bread.co/hadleyskitchen/",
  },
  {
    title: "Thanksgiving Preorders",
    startsAt: "2026-11-22T20:00:00-08:00",
    endsAt: "2026-11-22T20:00:00-08:00",
    preorderSchedule: { opensOn: "2026-11-20T09:00:00-08:00", pickupOn: "2026-11-25" },
  },
  {
    title: "2nd Annual Hadley Holiday Market",
    description: "Shop Hadley’s Kitchen, Be Loved Bread, The Sisters Moffenbier, Emerald City Crafter, and Miley’s Stocking Stuffers. We’ll have free baked treats while supplies last, a preview of our holiday cookie boxes, and in-person specials including the cranberry, jalapeño & white cheddar sourdough wreath and chocolate orange twisted buns. Bring new or gently used coats, sweaters, hats, gloves, or other warm clothing for our community clothing drive.",
    startsAt: "2026-12-12T10:00:00-08:00",
    endsAt: "2026-12-12T15:00:00-08:00",
    location: "527 N Garden Way, Eugene, OR 97401",
  },
  {
    title: "HK Pop-Up 9/26",
    startsAt: "2026-09-26T10:00:00-07:00",
    endsAt: "2026-09-26T14:00:00-07:00",
    location: "527 N Garden Way, Eugene, 97401",
  },
  // Simply Bread storefront PDF captured October 4, 2026, pages 1–3.
  // Retain the established pickup address; the storefront lists Eugene, OR 97401.
  {
    title: "Pick-Up ONLY 10/10",
    startsAt: "2026-10-10T10:00:00-07:00",
    endsAt: "2026-10-10T12:00:00-07:00",
    location: "527 N Garden Way, Eugene, 97401",
  },
  {
    title: "Full Pop-Up 10/17",
    startsAt: "2026-10-17T10:00:00-07:00",
    endsAt: "2026-10-17T14:00:00-07:00",
    location: "527 N Garden Way, Eugene, 97401",
  },
];

// Past events retained for reference, separate from the active event list.
export const archivedBakeryEvents: readonly BakeryEvent[] = [
  {
    title: "Anniversary Celebration",
    description: "Join us for our anniversary celebration and a surprise announcement!",
    startsAt: "2026-11-14T10:00:00-08:00",
    endsAt: "2026-11-14T15:00:00-08:00",
    location: "527 N Garden Way, Eugene, 97401",
  },
];

export function upcomingEvents(events: readonly BakeryEvent[], now: number) {
  return events
    .filter((event) => Date.parse(event.endsAt) > now)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: eventTimeZone,
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});
const scheduleDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: eventTimeZone,
  weekday: "long",
  month: "long",
  day: "numeric",
});
const timeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: eventTimeZone,
  hour: "numeric",
  minute: "2-digit",
});

export function eventDate(value: string) {
  return dateFormatter.format(new Date(value));
}

export function scheduleDate(value: string) {
  // A date-only entry is a Pacific calendar day, not a timed appointment.
  return scheduleDateFormatter.format(new Date(value.length === 10 ? `${value}T12:00:00Z` : value));
}

export function eventTime(value: string) {
  return timeFormatter.format(new Date(value)).replace(":00", "");
}
