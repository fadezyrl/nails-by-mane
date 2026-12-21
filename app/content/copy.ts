import { sqPhotoAlts } from "./photoAlts";

export const locales = ["en", "sq"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeStorageKey = "mane-lang";

type ServiceCopy = {
  name: string;
  detail: string;
};

type SiteCopy = {
  navHome: string;
  navServices: string;
  navJournal: string;
  navHours: string;
  navBook: string;
  navMenu: string;
  navClose: string;
  language: string;
  heroLine1: string;
  heroLine2: string;
  heroLine3: string;
  heroKicker: string;
  heroBody: string;
  heroCta: string;
  philosophyKicker: string;
  philosophyTitleBefore: string;
  philosophyTitleEm: string;
  philosophyTitleAfter: string;
  philosophyBody1: string;
  philosophyBody2: string;
  servicesKicker: string;
  servicesTitleBefore: string;
  servicesTitleEm: string;
  servicesTitleAfter: string;
  services: Record<string, ServiceCopy>;
  journalTitleBefore: string;
  journalTitleEm: string;
  journalTitleAfter: string;
  journalKicker: string;
  signatureTitleBefore: string;
  signatureTitleEm: string;
  signatureTags: readonly string[];
  experienceTitleBefore: string;
  experienceTitleEm: string;
  experienceTitleAfter: string;
  experienceLead: string;
  experienceKicker: string;
  experienceSteps: readonly string[];
  hoursTitleBefore: string;
  hoursTitleEm: string;
  hoursDays: readonly string[];
  hoursClosed: string;
  bookingKicker: string;
  bookingTitleBefore: string;
  bookingTitleEm: string;
  bookingCta: string;
  bookingInstagram: string;
  bookingPhone: string;
  bookingStudio: string;
  footerServices: string;
  footerJournal: string;
  footerBook: string;
};

export const copy: Record<Locale, SiteCopy> = {
  en: {
    navHome: "MANE NAILS home",
    navServices: "Services",
    navJournal: "Journal",
    navHours: "Hours",
    navBook: "Book",
    navMenu: "Menu",
    navClose: "Close",
    language: "Language",
    heroLine1: "Beauty,",
    heroLine2: "down to every",
    heroLine3: "detail.",
    heroKicker: "Nails by Mane",
    heroBody:
      "Thoughtfully crafted nail experiences, where precision meets personal expression.",
    heroCta: "Discover the experience",
    philosophyKicker: "The Mane philosophy",
    philosophyTitleBefore: "An eye for ",
    philosophyTitleEm: "every",
    philosophyTitleAfter: " detail.",
    philosophyBody1:
      "Nails are the smallest canvas and the most personal one. Each set begins with listening, then care, then precision.",
    philosophyBody2:
      "Attention to detail, a steady hand and room for individual expression: that is the whole idea.",
    servicesKicker: "The art of nails",
    servicesTitleBefore: "Your style, ",
    servicesTitleEm: "beautifully",
    servicesTitleAfter: " defined.",
    services: {
      "01": {
        name: "Manicure",
        detail: "Shape, cuticle care and a clean finish · 45 min",
      },
      "02": {
        name: "Gel Nails",
        detail: "Long-wear colour with a high-gloss seal · 60 min",
      },
      "03": {
        name: "Nail Extensions",
        detail: "Soft gel length, balanced and lightweight · 90 min",
      },
      "04": {
        name: "Nail Art",
        detail: "Fine details, accents and custom motifs · from 20 min",
      },
      "05": {
        name: "French Manicure",
        detail: "Classic tips in nude, white or colour · 60 min",
      },
      "06": {
        name: "Nail Maintenance",
        detail: "Infills, reshaping and refresh appointments · 60 min",
      },
    },
    journalTitleBefore: "A collection of ",
    journalTitleEm: "little",
    journalTitleAfter: " masterpieces.",
    journalKicker: "The nail journal",
    signatureTitleBefore: "Made to be ",
    signatureTitleEm: "noticed.",
    signatureTags: [
      "French tips",
      "Nude & milky",
      "Elegant shapes",
      "Glossy finishes",
      "Detailed art",
      "Statement red",
    ],
    experienceTitleBefore: "A little time, ",
    experienceTitleEm: "entirely",
    experienceTitleAfter: " yours.",
    experienceLead: "Unhurried, personal and exact.",
    experienceKicker: "The experience",
    experienceSteps: [
      "Personal attention from start to finish.",
      "Close care for every nail.",
      "Your own style, at the centre.",
      "A welcoming, professional appointment.",
    ],
    hoursTitleBefore: "Opening ",
    hoursTitleEm: "hours.",
    hoursDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    hoursClosed: "Closed",
    bookingKicker: "Appointments",
    bookingTitleBefore: "Your next appointment ",
    bookingTitleEm: "awaits.",
    bookingCta: "Book via WhatsApp",
    bookingInstagram: "Instagram",
    bookingPhone: "Phone / WhatsApp",
    bookingStudio: "Studio",
    footerServices: "Services",
    footerJournal: "Journal",
    footerBook: "Book",
  },
  sq: {
    navHome: "Ballina MANE NAILS",
    navServices: "Shërbimet",
    navJournal: "Ditari",
    navHours: "Orari",
    navBook: "Rezervo",
    navMenu: "Menyja",
    navClose: "Mbyll",
    language: "Gjuha",
    heroLine1: "Bukuria,",
    heroLine2: "deri në çdo",
    heroLine3: "detaj.",
    heroKicker: "Nails by Mane",
    heroBody:
      "Përvoja thonjsh të punuara me kujdes, ku saktësia takohet me shprehjen personale.",
    heroCta: "Zbulo përvojën",
    philosophyKicker: "Filozofia Mane",
    philosophyTitleBefore: "Një sy për ",
    philosophyTitleEm: "çdo",
    philosophyTitleAfter: " detaj.",
    philosophyBody1:
      "Thonjtë janë kanavaca më e vogël dhe më personale. Çdo set fillon me dëgjim, pastaj kujdes, pastaj saktësi.",
    philosophyBody2:
      "Vëmendje ndaj detajit, dorë e qëndrueshme dhe hapësirë për shprehje individuale: kjo është e gjithë ideja.",
    servicesKicker: "Arti i thonjve",
    servicesTitleBefore: "Stili yt, ",
    servicesTitleEm: "bukur",
    servicesTitleAfter: " i përcaktuar.",
    services: {
      "01": {
        name: "Manikyr",
        detail: "Formë, kujdes i kutikulave dhe përfundim i pastër · 45 min",
      },
      "02": {
        name: "Thonj me xhel",
        detail: "Ngjyrë që zgjat, me shtresë me shkëlqim të lartë · 60 min",
      },
      "03": {
        name: "Zgjatime thonjsh",
        detail: "Gjatësi me xhel të butë, e ekuilibruar dhe e lehtë · 90 min",
      },
      "04": {
        name: "Art thonjsh",
        detail: "Detaje të holla, thekse dhe motive të personalizuara · nga 20 min",
      },
      "05": {
        name: "Manikyr francez",
        detail: "Maja klasike në nude, të bardhë ose ngjyrë · 60 min",
      },
      "06": {
        name: "Mirëmbajtje thonjsh",
        detail: "Mbushje, riformim dhe takime rifreskimi · 60 min",
      },
    },
    journalTitleBefore: "Një koleksion ",
    journalTitleEm: "kryeveprash të vogla",
    journalTitleAfter: ".",
    journalKicker: "Ditari i thonjve",
    signatureTitleBefore: "Të bëra për t'u ",
    signatureTitleEm: "vënë re.",
    signatureTags: [
      "Maja franceze",
      "Nude dhe qumështore",
      "Forma elegante",
      "Përfundime me shkëlqim",
      "Art i detajuar",
      "E kuqe e theksuar",
    ],
    experienceTitleBefore: "Pak kohë, ",
    experienceTitleEm: "tërësisht",
    experienceTitleAfter: " e jotja.",
    experienceLead: "Pa nxitim, personale dhe e saktë.",
    experienceKicker: "Përvoja",
    experienceSteps: [
      "Vëmendje personale nga fillimi deri në fund.",
      "Kujdes i afërt për çdo thua.",
      "Stili yt, në qendër.",
      "Një takim mikpritës dhe profesional.",
    ],
    hoursTitleBefore: "Orari ",
    hoursTitleEm: "i hapjes.",
    hoursDays: [
      "E Hënë",
      "E Martë",
      "E Mërkurë",
      "E Enjte",
      "E Premte",
      "E Shtunë",
      "E Diel",
    ],
    hoursClosed: "Pushim",
    bookingKicker: "Takimet",
    bookingTitleBefore: "Takimi yt i radhës ",
    bookingTitleEm: "të pret.",
    bookingCta: "Rezervo në WhatsApp",
    bookingInstagram: "Instagram",
    bookingPhone: "Telefon / WhatsApp",
    bookingStudio: "Studio",
    footerServices: "Shërbimet",
    footerJournal: "Ditari",
    footerBook: "Rezervo",
  },
};

export function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "sq";
}

export function localizedAlt(
  locale: Locale,
  src: string,
  englishAlt: string,
): string {
  if (locale === "en") {
    return englishAlt;
  }

  return sqPhotoAlts[src] ?? englishAlt;
}
