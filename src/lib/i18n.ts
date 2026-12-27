export const locales = ["az", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "az";

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

/** A string in both languages. EN falls back to AZ when empty. */
export type L = { az: string; en?: string | null };

export function t(value: L | string | null | undefined, lang: Locale): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return (lang === "en" && value.en) || value.az;
}

/**
 * Public URL for a path in a given language.
 * AZ lives at the root (/about/), EN under /en/ (/en/about/).
 * AZ must stay at the root: printed certificate QR codes point to /experts/<slug>/.
 */
export function href(path: string, lang: Locale): string {
  const clean = "/" + path.replace(/^\/+|\/+$/g, "");
  const withSlash = clean === "/" ? "/" : clean + "/";
  return lang === "az" ? withSlash : withSlash === "/" ? "/en/" : "/en" + withSlash;
}

export const ui = {
  nav: {
    about: { az: "Haqqımızda", en: "About" },
    forYouth: { az: "Gənclər üçün", en: "For Youth" },
    byYouth: { az: "Gənclərin Səsi", en: "Youth Voices" },
    withYouth: { az: "Gənclər ilə", en: "With Youth" },
    partners: { az: "Tərəfdaşlarımız", en: "Partners" },
    events: { az: "Tədbirlər", en: "Events" },
    login: { az: "Daxil ol", en: "Log in" },
    apply: { az: "Müraciət et", en: "Apply" },
    menu: { az: "Menyu", en: "Menu" },
    close: { az: "Bağla", en: "Close" },
  },
  footer: {
    tagline: {
      az: "Gənclərdə cəsarət və liderliyi inkişaf etdirməyə həsr olunmuş qlobal hərəkat. Gələcəyə aparan körpüləri birlikdə qururuq.",
      en: "A global movement dedicated to building courage and leadership in young people. Together we build bridges to the future.",
    },
    navigation: { az: "Naviqasiya", en: "Navigation" },
    legal: { az: "Hüquqi məlumatlar", en: "Legal" },
    privacy: { az: "Məxfilik Siyasəti", en: "Privacy Policy" },
    terms: { az: "İstifadə Şərtləri", en: "Terms of Use" },
    cookies: { az: "Kuki Siyasəti", en: "Cookie Policy" },
    portal: { az: "Üzv Portalı", en: "Member Portal" },
    portalText: { az: "Mentorluq panelinizə və proqram resurslarına daxil olun.", en: "Access your mentorship panel and program resources." },
    copyright: { az: "BeBrave Gənclər Təşkilatı. Güclənmə və İnkişaf Naminə.", en: "BeBrave Youth Organization. For Empowerment and Growth." },
  },
  common: {
    galleryPrev: { az: "Əvvəlki şəkillər", en: "Previous photos" },
    galleryNext: { az: "Növbəti şəkillər", en: "Next photos" },
    photoOpen: { az: "Şəkli böyüt", en: "View photo" },
    photoClose: { az: "Bağla", en: "Close" },
    photoPrev: { az: "Əvvəlki şəkil", en: "Previous photo" },
    photoNext: { az: "Növbəti şəkil", en: "Next photo" },
    joinUs: { az: "Bizə Qoşul", en: "Join Us" },
    contactUs: { az: "Bizimlə Əlaqə", en: "Contact Us" },
    learnMore: { az: "Daha Ətraflı", en: "Learn More" },
    viewProfile: { az: "Profilə bax", en: "View Profile" },
    allExperts: { az: "Bütün ekspertlərimiz", en: "All experts" },
    faq: { az: "Tez-tez Verilən Suallar", en: "Frequently Asked Questions" },
    verifiedExpert: { az: "Təsdiqlənmiş Ekspert", en: "Verified Expert" },
    openForApplications: { az: "Müraciətə Açıqdır", en: "Open for Applications" },
    closed: { az: "Müraciət bağlıdır", en: "Applications closed" },
    whatYouGain: { az: "Nə qazanacaqsan", en: "What you'll gain" },
    duration: { az: "Müddət", en: "Duration" },
    whoFor: { az: "Kimlər üçündür", en: "Who it's for" },
    upcoming: { az: "Qarşıdakı tədbirlər", en: "Upcoming events" },
    past: { az: "Keçmiş tədbirlər", en: "Past events" },
    register: { az: "Qeydiyyat", en: "Register" },
    noEvents: { az: "Hazırda planlaşdırılmış tədbir yoxdur.", en: "No events scheduled right now." },
    backToExperts: { az: "← Bütün ekspertlər", en: "← All experts" },
    stories: { az: "İcmamızdan Hekayələr", en: "Voices from our Community" },
    readMore: { az: "Oxu", en: "Read" },
    all: { az: "Hamısı", en: "All" },
    trainings: { az: "Təlimlər", en: "Trainings" },
    mentorship: { az: "Mentorluq", en: "Mentorship" },
  },
} satisfies Record<string, Record<string, L>>;
