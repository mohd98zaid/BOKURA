function readPublicEnv(key: string): string | undefined {
  if (typeof process !== "undefined" && process.env) {
    const val = process.env[key];
    if (val && val.trim().length > 0) return val.trim();
  }
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  if (metaEnv) {
    const val = metaEnv[key] ?? metaEnv[`VITE_${key}`];
    if (val && val.trim().length > 0) return val.trim();
  }
  return undefined;
}

function parseList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.startsWith("https://"));
}

export interface BusinessConfig {
  brandName: string;
  legalName: string;
  arabicLegalName: string;
  category: string;
  location: {
    district: string;
    arabicDistrict: string;
    city: string;
    arabicCity: string;
    country: string;
    arabicCountry: string;
    countryCode: "AE";
    regionCode: "AE-DU";
  };
  contact: {
    phone: string | null;
    whatsappDigits: string | null;
    email: string | null;
    streetAddress: string | null;
    postalCode: string | null;
    googleMapsUrl: string | null;
    openingHoursDisplayEn: string | null;
    openingHoursDisplayAr: string | null;
    openingHoursSchema: string[] | null;
  };
  socialProfiles: string[];
  languages: readonly ["en", "ar"];
  serviceDeliveryModes: {
    inPersonArea: string;
    remoteCoverage: string;
  };
  regulatorySources: ReadonlyArray<{
    id: string;
    nameEn: string;
    nameAr: string;
    url: string;
  }>;
}

export function getBusinessConfig(): BusinessConfig {
  const phone = readPublicEnv("PUBLIC_PHONE") ?? "+971 55 566 0189";
  const whatsappRaw = readPublicEnv("PUBLIC_WHATSAPP") ?? null;
  const whatsappDigits = whatsappRaw ? whatsappRaw.replace(/[^\d]/g, "") : null;
  const email = readPublicEnv("PUBLIC_EMAIL") ?? "accounts@bokura.org";
  const streetAddress = readPublicEnv("PUBLIC_STREET_ADDRESS") ?? null;
  const postalCode = readPublicEnv("PUBLIC_POSTAL_CODE") ?? null;
  const googleMapsUrl = readPublicEnv("PUBLIC_MAPS_URL") ?? null;
  const openingHoursDisplayEn = readPublicEnv("PUBLIC_HOURS_EN") ?? null;
  const openingHoursDisplayAr = readPublicEnv("PUBLIC_HOURS_AR") ?? null;
  const openingHoursRaw = readPublicEnv("PUBLIC_HOURS_SCHEMA");
  const openingHoursSchema = openingHoursRaw
    ? openingHoursRaw
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean)
    : null;

  return {
    brandName: "BOKURA",
    legalName: "BOKURA Accounting and Bookkeeping L.L.C",
    arabicLegalName: "بوكورا للمحاسبة ومسك الدفاتر ذ.م.م",
    category: "Accounting and Bookkeeping Services",
    location: {
      district: "Deira",
      arabicDistrict: "ديرة",
      city: "Dubai",
      arabicCity: "دبي",
      country: "United Arab Emirates",
      arabicCountry: "الإمارات العربية المتحدة",
      countryCode: "AE",
      regionCode: "AE-DU",
    },
    contact: {
      phone,
      whatsappDigits: whatsappDigits && whatsappDigits.length >= 7 ? whatsappDigits : null,
      email,
      streetAddress,
      postalCode,
      googleMapsUrl,
      openingHoursDisplayEn,
      openingHoursDisplayAr,
      openingHoursSchema,
    },
    socialProfiles: parseList(readPublicEnv("PUBLIC_SOCIAL_URLS")),
    languages: ["en", "ar"],
    serviceDeliveryModes: {
      inPersonArea: "Deira, Dubai, United Arab Emirates",
      remoteCoverage: "Remote and cloud-supported accounting services across all UAE Emirates",
    },
    regulatorySources: [
      {
        id: "fta",
        nameEn: "UAE Federal Tax Authority (FTA)",
        nameAr: "الهيئة الاتحادية للضرائب في الإمارات",
        url: "https://tax.gov.ae/",
      },
      {
        id: "mof",
        nameEn: "UAE Ministry of Finance",
        nameAr: "وزارة المالية الإماراتية",
        url: "https://mof.gov.ae/",
      },
      {
        id: "uae-gov",
        nameEn: "Official Portal of the UAE Government",
        nameAr: "البوابة الرسمية لحكومة دولة الإمارات",
        url: "https://u.ae/",
      },
      {
        id: "mohre",
        nameEn: "Ministry of Human Resources & Emiratisation (MoHRE)",
        nameAr: "وزارة الموارد البشرية والتوطين",
        url: "https://www.mohre.gov.ae/",
      },
    ],
  };
}
