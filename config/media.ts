/**
 * Centralised media: hero video + every photograph on the site, with its
 * source, author and license (the media manifest).
 *
 * All photos are TEMPORARY stock images, stored locally in /public/images.
 * To switch to company photography, drop the new file in the same folder,
 * point `src` at it and replace `credit` with `{ source: "KASPI СТЕКЛО" }`.
 * Nothing else in the codebase needs to change.
 */

/* ------------------------------------------------------------------ */
/* Hero video                                                          */
/* ------------------------------------------------------------------ */

export type VideoSource = { src: string; type: string; media?: string };

export const heroVideo = {
  sources: [{ src: "/videos/hero-glass.mp4", type: "video/mp4" }] as VideoSource[],
  poster: "/images/hero-glass-poster.webp",
  aspectRatio: 16 / 9,
  label: "Architectural glass for homes and offices",
};

/* ------------------------------------------------------------------ */
/* Photography                                                         */
/* ------------------------------------------------------------------ */

const UNSPLASH_LICENSE = { license: "Unsplash License", licenseUrl: "https://unsplash.com/license" } as const;
const PEXELS_LICENSE = { license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" } as const;

export type MediaCredit =
  | {
      source: "Unsplash" | "Pexels";
      author: string;
      authorUrl: string;
      sourceUrl: string;
      license: string;
      licenseUrl: string;
    }
  | { source: "KASPI СТЕКЛО" };

export type MediaImage = {
  /** Path under /public */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for `object-fit: cover` crops. Defaults to centre. */
  position?: string;
  credit: MediaCredit;
};

const unsplash = (author: string, handle: string, slug: string) => ({
  source: "Unsplash" as const,
  author,
  authorUrl: `https://unsplash.com/@${handle}`,
  sourceUrl: `https://unsplash.com/photos/${slug}`,
  ...UNSPLASH_LICENSE,
});

const pexels = (author: string, handle: string, slug: string) => ({
  source: "Pexels" as const,
  author,
  authorUrl: `https://www.pexels.com/@${handle}/`,
  sourceUrl: `https://www.pexels.com/photo/${slug}/`,
  ...PEXELS_LICENSE,
});

export const images = {
  products: {
    showers: {
      src: "/images/products/showers.webp",
      alt: "Душевое ограждение из прозрачного стекла в светлой ванной комнате",
      width: 1600,
      height: 2133,
      credit: unsplash("Cindy Fogg", "clcfogg", "a-bathroom-with-a-glass-shower-door-and-a-sink-PnnmrN0ZWno"),
    },
    partitions: {
      src: "/images/products/partitions.webp",
      alt: "Матовая стеклянная перегородка в чёрном профиле",
      width: 1600,
      height: 2400,
      credit: unsplash("Marina Nazina", "nazinamari", "modern-frosted-glass-room-divider-with-black-frame-o0aygXDzegs"),
    },
    doors: {
      src: "/images/products/doors.webp",
      alt: "Открытая цельностеклянная дверь в переговорную",
      width: 1600,
      height: 2133,
      credit: pexels("Shuaizhi Tian", "shuaizhi-tian-485596", "open-door-to-the-conference-room-6008847"),
    },
    railings: {
      src: "/images/products/railings.webp",
      alt: "Лестница со стеклянным ограждением в светлом интерьере",
      width: 1600,
      height: 2000,
      credit: pexels("Alef Morais", "alef-morais-336305364", "modern-staircase-in-luxurious-villa-interior-40808307"),
    },
    mirrors: {
      src: "/images/products/mirrors.webp",
      alt: "Арочное зеркало над бетонной раковиной",
      width: 1600,
      height: 2400,
      credit: unsplash("Peter Muniz", "petepxl", "modern-bathroom-with-concrete-sink-and-arched-mirror-Vwx0KlHCUTU"),
    },
    custom: {
      src: "/images/products/custom.webp",
      alt: "Круглая стеклянная столешница с полированной кромкой",
      width: 1600,
      height: 2133,
      credit: pexels("Caio Mantovani", "caio-mantovani-97605853", "elegant-floral-arrangement-on-glass-table-28678989"),
    },
    triplex: {
      src: "/images/products/triplex.webp",
      alt: "Стопка листов прозрачного стекла с зеленоватыми кромками",
      width: 1600,
      height: 1067,
      credit: pexels("Noah Wilke", "noahdwilke", "clear-glass-panels-on-white-surface-68724"),
    },
    storefront: {
      src: "/images/products/storefront.webp",
      alt: "Витражное остекление входной группы современного здания",
      width: 1600,
      height: 2400,
      credit: pexels("Miff Ibra", "miff-ibra-387362143", "modern-building-entrance-with-glass-and-steel-design-32674963"),
    },
  },

  about: {
    main: {
      src: "/images/about/glass-architecture.webp",
      alt: "Светлый интерьер со стеклянными перегородками и плавными линиями",
      width: 1800,
      height: 2700,
      credit: unsplash("何青蓝", "heqinglan0602_tianya", "modern-white-reception-area-with-curved-lines-and-glass-partitions-ECBg5FQkBXI"),
    },
  },

  manufacturing: {
    cutting: {
      src: "/images/manufacturing/glass-cutting.webp",
      alt: "Резка листового стекла стеклорезом по направляющей",
      width: 2000,
      height: 3000,
      position: "center 35%",
      credit: pexels("cottonbro studio", "cottonbro", "a-person-glass-cutting-7219192"),
    },
    equipment: {
      src: "/images/manufacturing/equipment.webp",
      alt: "Станки с ЧПУ в производственном цехе",
      width: 1400,
      height: 1050,
      credit: unsplash("Orbitol Intelligence", "orbitolintelligence", "cnc-machines-in-industrial-manufacturing-workshop-O6YIDLs4AZE"),
    },
    sheets: {
      src: "/images/manufacturing/glass-sheets.webp",
      alt: "Стопка стеклянных листов крупным планом",
      width: 1400,
      height: 2100,
      credit: pexels("cottonbro studio", "cottonbro", "close-up-shot-of-glass-7219191"),
    },
  },

  /** Demonstration gallery — NOT completed KASPI СТЕКЛО projects. */
  projects: {
    walkInShower: {
      src: "/images/projects/walk-in-shower.webp",
      alt: "Душевая walk-in со стеклянной перегородкой и мраморными стенами",
      width: 2000,
      height: 1334,
      credit: unsplash("Smart Renovations", "smartrenovationscanada", "modern-bathroom-with-glass-enclosed-shower-and-marble-walls-Ies-rhvusTs"),
    },
    officePartitions: {
      src: "/images/projects/office-partitions.webp",
      alt: "Коридор между стеклянными офисными перегородками",
      width: 1600,
      height: 1067,
      credit: pexels("Gustavo Galeano Maz", "fotografiagmazg", "hallway-in-between-glass-offices-8477485"),
    },
    vanityMirror: {
      src: "/images/projects/vanity-mirror.webp",
      alt: "Большое зеркало над туалетным столиком",
      width: 1600,
      height: 1067,
      credit: unsplash("Franco Debartolo", "francotheshooter", "a-modern-vanity-table-with-a-large-mirror-and-decor-iJzFeQfP6hI"),
    },
    staircaseRailing: {
      src: "/images/projects/staircase-railing.webp",
      alt: "Стеклянное ограждение лестницы у каменной стены",
      width: 1600,
      height: 2000,
      credit: pexels("Alef Morais", "alef-morais-336305364", "modern-indoor-staircase-with-stone-wall-40808119"),
    },
    framedGlassDoor: {
      src: "/images/projects/framed-glass-door.webp",
      alt: "Стеклянная дверь в чёрном металлическом профиле",
      width: 2000,
      height: 1333,
      credit: pexels("Burak The Weekender", "weekendplayer", "black-metal-framed-glass-door-1098982"),
    },
    marbleShower: {
      src: "/images/projects/marble-shower.webp",
      alt: "Стеклянная душевая кабина в мраморной ванной",
      width: 2000,
      height: 1335,
      credit: pexels("Max Vakhtbovych", "artbovich", "luxury-bathroom-8082223"),
    },
    glassCorridor: {
      src: "/images/projects/glass-corridor.webp",
      alt: "Стеклянная стена вдоль офисного коридора",
      width: 2000,
      height: 1333,
      credit: unsplash("Craig Lovelidge", "craigology", "a-hallway-with-glass-walls-and-a-clock-on-the-wall--2Khf-1qoCA"),
    },
    framelessDoors: {
      src: "/images/projects/frameless-doors.webp",
      alt: "Цельностеклянные двери и перегородка в холле",
      width: 1600,
      height: 1200,
      credit: unsplash("Monaco Fenêtres", "monacofenetres", "a-room-with-a-glass-door-and-a-mirror-FICzwb9Ls9w"),
    },
    ovalMirrors: {
      src: "/images/projects/oval-mirrors.webp",
      alt: "Два овальных зеркала над деревянными тумбами",
      width: 1600,
      height: 1067,
      credit: unsplash("Clay Banks", "claybanks", "two-wooden-vanities-with-oval-mirrors-and-gold-fixtures-7Z2OTozIY_0"),
    },
    glassBalustrade: {
      src: "/images/projects/glass-balustrade.webp",
      alt: "Стеклянные ограждения лестничного пролёта",
      width: 2000,
      height: 1500,
      credit: pexels("pierre matile", "open-borders", "modern-indoor-staircase-with-glass-railing-35699360"),
    },
  },
} satisfies Record<string, Record<string, MediaImage>>;
