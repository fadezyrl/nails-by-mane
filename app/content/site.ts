export const instagramUrl = "https://www.instagram.com/nailsby.mane/";
export const instagramHandle = "@nailsby.mane";

export const phoneDisplay = "+383 49 577 852";
export const phoneHref = "tel:+38349577852";
export const whatsappUrl = "https://wa.me/38349577852";

export const studioAddress = "Gurra E Bardhë, Prizren 20000";
export const studioMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Gurra%20E%20Bardh%C3%AB%2C%20Prizren%2020000";

export const navLinks = [
  { href: "#services", key: "navServices" },
  { href: "#journal", key: "navJournal" },
  { href: "#hours", key: "navHours" },
] as const;

export const services = [
  { number: "01" },
  { number: "02" },
  { number: "03" },
  { number: "04" },
  { number: "05" },
  { number: "06" },
] as const;

export const heroPhoto = {
  src: "/assets/red-french-tips.jpg",
  alt: "Red French tip almond nails with gold rings",
} as const;

export const philosophyPhotos = {
  portrait: {
    src: "/assets/pink-hands.jpg",
    alt: "Stacked hands with baby pink almond nails",
  },
  detail: {
    src: "/assets/blush-almond.jpg",
    alt: "Close-up of glossy blush almond nails",
  },
} as const;

export const journalFeatured = [
  {
    className: "a",
    src: "/assets/burgundy-gold-art.jpg",
    alt: "Burgundy French tips with gold star nail art",
  },
  {
    className: "b",
    src: "/assets/pink-floral-french.jpg",
    alt: "Pink French tips with 3D flowers and gold accents",
  },
  {
    className: "c",
    src: "/assets/polka-dot-french.jpg",
    alt: "Stiletto nails with cream polka-dot French tips",
  },
  {
    className: "d",
    src: "/assets/lime-crystal-french.jpg",
    alt: "Lime French tips with crystal details",
  },
  {
    className: "e",
    src: "/assets/red-floral-french.jpg",
    alt: "Red French tips with a red floral accent nail",
  },
  {
    className: "f",
    src: "/assets/chocolate-french.jpg",
    alt: "Almond nails with chocolate outline French tips",
  },
] as const;

export const journalMore = [
  {
    src: "/assets/red-french-lily.jpg",
    alt: "Red French tips with a lily accent nail",
  },
  { src: "/assets/milky-ombre.jpg", alt: "Milky white ombre almond nails" },
  {
    src: "/assets/white-french-gold.jpg",
    alt: "White French tips with gold flower details",
  },
  { src: "/assets/classic-red.jpg", alt: "Glossy classic red almond nails" },
  { src: "/assets/mocha-almond.jpg", alt: "Mocha almond nails" },
  {
    src: "/assets/red-polka-bow.jpg",
    alt: "Red polka-dot French tips with bows",
  },
] as const;

export const signaturePhotos = {
  wide: {
    src: "/assets/classic-french.jpg",
    alt: "Classic white French tip almond nails",
  },
  tall: {
    src: "/assets/glossy-red.jpg",
    alt: "Glossy red almond nails",
  },
} as const;

export const openingHours = [
  { hours: "09:00 – 18:00" },
  { hours: "09:00 – 18:00" },
  { hours: "09:00 – 18:00" },
  { hours: "09:00 – 18:00" },
  { hours: "09:00 – 18:00" },
  { hours: "09:00 – 18:00" },
  { hours: null },
] as const;
