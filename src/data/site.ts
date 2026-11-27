/**
 * Site-wide settings for Parkar Attorneys Inc.
 *
 * Fields marked `null` with a PLACEHOLDER comment are intentionally empty:
 * they will be activated the moment the firm supplies verified details.
 * Never invent contact details, addresses or hours — fill these in only
 * from information confirmed by the firm.
 */

export const site = {
  name: "Parkar Attorneys Inc.",
  shortName: "Parkar Attorneys",
  eyebrowName: "Parkar Attorneys Inc.",
  description:
    "A solution-based South African law firm assisting with family, corporate and commercial, eviction, civil litigation, wills and estates, criminal, immigration, and labour matters.",
  // PLACEHOLDER: tagline pending firm approval — provisional marketing copy.
  tagline: "A Solution-Based Law Firm.",
  heroSupport:
    "We take a solution-based approach to legal matters, combining careful thinking, clear communication and practical strategies tailored to each client's circumstances.",
  introStatement: "Every legal matter deserves a clear, solution-based strategy.",
  introSupport:
    "We approach each matter with careful attention to its facts, context and the people behind it — explaining options plainly and developing a practical way forward together.",
  firmIntroHeading: "A solution-based approach to legal practice.",
  firmIntroBody:
    "Parkar Attorneys Inc. is a South African solution-based law firm built on careful thinking and clear communication. We take the time to understand each matter properly before advising, then work with clients to identify a practical way forward.",
  // PLACEHOLDER: founding date, membership bodies and office location are
  // withheld until the firm confirms them.
  foundedNote: null as string | null,
  locationNote: null as string | null,

  contact: {
    // Contact details supplied by the firm; click-to-call and email activate
    // automatically when these values are present.
    phone: "+27759360941" as string | null,
    phoneDisplay: "+27 75 936 0941" as string | null,
    email: "admin@parklaw.co.za" as string | null,
    whatsapp: null as string | null,
    whatsappDisplay: null as string | null,
    address: "Unit E1, Century Square, Heron Crescent, Century City, Cape Town 7441" as string | null,
    hours: null as string | null,
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.046299099067!2d18.515741711044523!3d-33.88846141996562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc5db8c4b2fbff%3A0xf639f3cf8e17333c!2sRap%20Tek%20Solutions!5e0!3m2!1sen!2sza!4v1795787903038!5m2!1sen!2sza",
};

export const navLinks = [
  { label: "Our Firm", to: "/about" },
  { label: "Legal Services", to: "/services" },
  { label: "Our Team", to: "/team" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact" },
] as const;

/** Confirmed enquiry categories supplied by the firm. */
export const enquiryCategories = [
  "General enquiry",
  "Family Law",
  "Corporate and Commercial Law",
  "Evictions",
  "Civil Litigation and Dispute Resolution",
  "Wills, Estates, Trusts and Planning",
  "Criminal Law",
  "Immigration Law",
  "Labour and Employment Law",
] as const;
