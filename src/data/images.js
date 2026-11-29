const slot = (file, ratio, width, alt) => ({ file, type: "image", ratio, width, alt });
const videoSlot = (file, ratio, duration, alt) => ({ file, type: "video", ratio, duration, alt });

export const IMAGE_EXTENSIONS = [".webp", ".jpg", ".png"];
export const VIDEO_MAX_BYTES = 8 * 1024 * 1024;
export const IMAGE_MAX_BYTES = 500 * 1024;

export const IMAGES = {
  hero: videoSlot(
    "hero",
    "16 / 9",
    "5–15 s",
    {
      en: "Coastal property in Oman — hero video",
      ar: "عقار ساحلي في عُمان — فيديو الواجهة",
    },
  ),
  heroPoster: slot(
    "hero-poster",
    "16 / 9",
    1600,
    {
      en: "Coastal property in Oman — poster shown while the video loads",
      ar: "عقار ساحلي في عُمان — صورة بديلة أثناء تحميل الفيديو",
    },
  ),
  about1: slot(
    "a-propos-1",
    "4 / 3",
    1200,
    {
      en: "Vantage office — image to be supplied",
      ar: "مكتب فانتيج — صورة مطلوبة",
    },
  ),
  about2: slot(
    "a-propos-2",
    "4 / 3",
    1200,
    {
      en: "Viewing with a Vantage advisor — image to be supplied",
      ar: "زيارة مع مستشار فانتيج — صورة مطلوبة",
    },
  ),
  properties: {
    "bien-1-1": slot("bien-1-1", "3 / 2", 1200, {
      en: "[EXEMPLE] Villa exterior, Al Mouj Muscat",
      ar: "[مثال] واجهة فيلا، الموج مسقط",
    }),
    "bien-1-2": slot("bien-1-2", "3 / 2", 1200, {
      en: "[EXEMPLE] Villa living room, Al Mouj Muscat",
      ar: "[مثال] غرفة معيشة فيلا، الموج مسقط",
    }),
    "bien-1-3": slot("bien-1-3", "3 / 2", 1200, {
      en: "[EXEMPLE] Villa terrace, Al Mouj Muscat",
      ar: "[مثال] شرفة فيلا، الموج مسقط",
    }),
    "bien-2-1": slot("bien-2-1", "3 / 2", 1200, {
      en: "[EXEMPLE] Penthouse interior, Shatti Al Qurum",
      ar: "[مثال] داخل بنتهاوس، شاطئ القرم",
    }),
    "bien-2-2": slot("bien-2-2", "3 / 2", 1200, {
      en: "[EXEMPLE] Penthouse view, Shatti Al Qurum",
      ar: "[مثال] إطلالة بنتهاوس، شاطئ القرم",
    }),
    "bien-2-3": slot("bien-2-3", "3 / 2", 1200, {
      en: "[EXEMPLE] Penthouse bedroom, Shatti Al Qurum",
      ar: "[مثال] غرفة نوم بنتهاوس، شاطئ القرم",
    }),
    "bien-3-1": slot("bien-3-1", "3 / 2", 1200, {
      en: "[EXEMPLE] Townhouse exterior, Muscat Hills",
      ar: "[مثال] واجهة تاون هاوس، تلال مسقط",
    }),
    "bien-3-2": slot("bien-3-2", "3 / 2", 1200, {
      en: "[EXEMPLE] Townhouse kitchen, Muscat Hills",
      ar: "[مثال] مطبخ تاون هاوس، تلال مسقط",
    }),
    "bien-3-3": slot("bien-3-3", "3 / 2", 1200, {
      en: "[EXEMPLE] Townhouse garden, Muscat Hills",
      ar: "[مثال] حديقة تاون هاوس، تلال مسقط",
    }),
    "bien-4-1": slot("bien-4-1", "3 / 2", 1200, {
      en: "[EXEMPLE] Apartment living room, Jebel Sifah",
      ar: "[مثال] غرفة معيشة شقة، جبل صيفا",
    }),
    "bien-4-2": slot("bien-4-2", "3 / 2", 1200, {
      en: "[EXEMPLE] Apartment balcony, Jebel Sifah",
      ar: "[مثال] شرفة شقة، جبل صيفا",
    }),
    "bien-4-3": slot("bien-4-3", "3 / 2", 1200, {
      en: "[EXEMPLE] Apartment bedroom, Jebel Sifah",
      ar: "[مثال] غرفة نوم شقة، جبل صيفا",
    }),
    "bien-5-1": slot("bien-5-1", "3 / 2", 1200, {
      en: "[EXEMPLE] Villa exterior, Salalah",
      ar: "[مثال] واجهة فيلا، صلالة",
    }),
    "bien-5-2": slot("bien-5-2", "3 / 2", 1200, {
      en: "[EXEMPLE] Villa courtyard, Salalah",
      ar: "[مثال] فناء فيلا، صلالة",
    }),
    "bien-5-3": slot("bien-5-3", "3 / 2", 1200, {
      en: "[EXEMPLE] Villa pool, Salalah",
      ar: "[مثال] مسبح فيلا، صلالة",
    }),
    "bien-6-1": slot("bien-6-1", "3 / 2", 1200, {
      en: "[EXEMPLE] Apartment interior, Al Mouj Muscat",
      ar: "[مثال] داخل شقة، الموج مسقط",
    }),
    "bien-6-2": slot("bien-6-2", "3 / 2", 1200, {
      en: "[EXEMPLE] Apartment kitchen, Al Mouj Muscat",
      ar: "[مثال] مطبخ شقة، الموج مسقط",
    }),
    "bien-6-3": slot("bien-6-3", "3 / 2", 1200, {
      en: "[EXEMPLE] Apartment view, Al Mouj Muscat",
      ar: "[مثال] إطلالة شقة، الموج مسقط",
    }),
  },
  zones: [
    slot("zone-1", "4 / 5", 1000, {
      en: "Muscat coast — image to be supplied",
      ar: "ساحل مسقط — صورة مطلوبة",
    }),
    slot("zone-2", "4 / 5", 1000, {
      en: "Al Mouj Muscat — image to be supplied",
      ar: "الموج مسقط — صورة مطلوبة",
    }),
    slot("zone-3", "4 / 5", 1000, {
      en: "Salalah — image to be supplied",
      ar: "صلالة — صورة مطلوبة",
    }),
  ],
};

export const VIDEO_SLOTS = [IMAGES.hero];

export const IMAGE_SLOTS = [
  IMAGES.heroPoster,
  IMAGES.about1,
  IMAGES.about2,
  ...Object.values(IMAGES.properties),
  ...IMAGES.zones,
];

export const MEDIA_SLOTS = [...VIDEO_SLOTS, ...IMAGE_SLOTS];

export const TOTAL_IMAGES = IMAGE_SLOTS.length;

export function imagePath(slot, extension = ".webp") {
  return `/images/${slot.file}${extension}`;
}

export function getPropertyImage(key) {
  return IMAGES.properties[key];
}
