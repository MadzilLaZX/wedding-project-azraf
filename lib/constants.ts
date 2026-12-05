export const SITE_URL = "https://wedding-project-esham.vercel.app";

export const COUPLE = {
  groom: {
    full: "Meraj Hassan Esham",
    short: "Meraj",
    lineage: "Son of Late Mohammad Hasan Uddin & Humaira Parveen",
  },
  bride: {
    full: "Raisa Khan Mahin",
    short: "Mahin", // the couple go by Meraj & Mahin, hence the M & M monogram
    lineage: "Daughter of Rafiqul Islam Khan & Mohsen Ara Khan",
  },
  monogram: "M & M",
} as const;

/** Wording taken verbatim from the printed reception card. */
export const INVITATION = {
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahTranslation: "In the name of Almighty Allah, the Most Beneficent, the Most Merciful",
  request:
    "With the blessings of our beloved families, we cordially request the honour of your gracious presence & prayers to the",
} as const;

export const EVENT = {
  opening: "Assalamu Alaikum",
  occasion: "Wedding Reception",
  day: "Tuesday",
  date: "December 29, 2026",
  time: "7:00 PM",
  timeZone: "Asia/Dhaka",
  // 7:00 PM Bangladesh Standard Time (UTC+6, no DST). No end time is published,
  // so none is invented anywhere (calendar entries carry a start time only).
  isoDateTime: "2026-12-29T19:00:00+06:00",
  venue: {
    name: "Purbachal Club Limited",
    addressLines: ["Rajuk, Plot-04, Road-203, Sector-12,", "Purbachal New Town Project 1229."],
    // Search-by-name-and-address so Google resolves the listing itself. The
    // exact pin has not been verified against the club; see README.
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Purbachal+Club+Limited%2C+Plot-04%2C+Road-203%2C+Sector-12%2C+Purbachal+New+Town%2C+Dhaka+1229",
  },
  /**
   * RSVP numbers exactly as printed on the card. The first has 12 digits (a
   * Bangladeshi mobile number has 11), so it is shown as printed but never
   * linked for calling or WhatsApp until the family confirms it.
   */
  rsvpContacts: [
    { display: "019124878726", verified: false },
    { display: "01715130430", verified: true, international: "8801715130430" },
  ],
  closing: "Your presence is the greatest blessing as we celebrate the beginning of our forever.",
} as const;
