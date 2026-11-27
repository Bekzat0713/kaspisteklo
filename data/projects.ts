import { images, type MediaImage } from "@/config/media";

export type ProjectCategory = "showers" | "partitions" | "doors" | "mirrors" | "railings";

export const projectFilters: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "Все проекты" },
  { id: "showers", label: "Душевые" },
  { id: "partitions", label: "Перегородки" },
  { id: "doors", label: "Двери" },
  { id: "mirrors", label: "Зеркала" },
  { id: "railings", label: "Ограждения" },
];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  /** Photograph — see `config/media.ts` for source and license. */
  image: MediaImage;
  /**
   * `true` while the entry is a stock demonstration photo. Demonstration
   * entries are labelled in the UI so they are never presented as completed
   * company work. Set to `false` for real KASPI СТЕКЛО projects.
   */
  isDemo: boolean;
  /** Grid footprint in the editorial layout. */
  size: "large" | "tall" | "wide" | "regular";
};

/**
 * DEMONSTRATION DATA (stock photography). Replace with real projects from
 * instagram.com/kaspi_steklo and instagram.com/kaspi_steklo_ast: add the photo
 * to `config/media.ts`, point `image` at it and set `isDemo` to `false`.
 */
export const projects: Project[] = [
  { id: "p1", title: "Душевая walk-in", category: "showers", image: images.projects.walkInShower, isDemo: true, size: "large" },
  { id: "p2", title: "Офисные перегородки", category: "partitions", image: images.projects.officePartitions, isDemo: true, size: "regular" },
  { id: "p3", title: "Зеркало над туалетным столиком", category: "mirrors", image: images.projects.vanityMirror, isDemo: true, size: "regular" },
  { id: "p4", title: "Ограждение лестницы", category: "railings", image: images.projects.staircaseRailing, isDemo: true, size: "tall" },
  { id: "p5", title: "Дверь в металлическом профиле", category: "doors", image: images.projects.framedGlassDoor, isDemo: true, size: "wide" },
  { id: "p6", title: "Душевая в мраморной ванной", category: "showers", image: images.projects.marbleShower, isDemo: true, size: "wide" },
  { id: "p7", title: "Стеклянная стена в коридоре", category: "partitions", image: images.projects.glassCorridor, isDemo: true, size: "wide" },
  { id: "p8", title: "Цельностеклянные двери", category: "doors", image: images.projects.framelessDoors, isDemo: true, size: "regular" },
  { id: "p9", title: "Овальные зеркала", category: "mirrors", image: images.projects.ovalMirrors, isDemo: true, size: "regular" },
  { id: "p10", title: "Ограждение лестничного пролёта", category: "railings", image: images.projects.glassBalustrade, isDemo: true, size: "wide" },
];
