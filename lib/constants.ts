export const COUPLE = {
  groom: {
    full: "Meraj Hassan Esham",
    parents: { father: "Mr. Mohammad Hasan Uddin", mother: "Mrs. Humaira Parveen" },
  },
  bride: {
    full: "Raisa Khan Mahin",
    parents: { father: "Mr. Rafiqul Islam Khan", mother: "Mrs. Mala Khan" },
  },
  monogram: "M & R",
} as const;

export const EVENT = {
  opening: "Assalamu Alaikum",
  occasion: "Engagement Ceremony",
  hostedBy: "Hosted by the Groom's Family",
  day: "Friday",
  date: "September 4, 2026",
  // ISO used by the countdown — time is a placeholder (6:00 PM) pending client confirmation
  isoDateTime: "2026-09-04T18:00:00+06:00",
  venue: {
    name: "Le Méridien Dhaka",
    address: "79/A Commercial Area Road, Dhaka 1229",
    mapsUrl:
      "https://www.google.com/maps?q=Le+M%C3%A9ridien+Dhaka,+79/A+Commercial+Area+Road,+Dhaka+1229&ftid=0x3755c700023fd427:0x641522159780e7e2",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Le+M%C3%A9ridien+Dhaka,+79%2FA+Commercial+Area+Road,+Dhaka+1229",
  },
  dressCode: {
    gentlemen: "Sherwani",
    ladies: "Saree",
    theme: ["Baby Blue", "Beige"],
  },
  closing: "We can't wait to celebrate this beginning with you.",
} as const;
