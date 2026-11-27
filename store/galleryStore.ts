import { create } from "zustand";
import type { ProjectCategory } from "@/data/projects";

export type GalleryFilter = ProjectCategory | "all";

type GalleryState = {
  filter: GalleryFilter;
  setFilter: (filter: GalleryFilter) => void;
};

export const useGalleryStore = create<GalleryState>((set) => ({
  filter: "all",
  setFilter: (filter) => set({ filter }),
}));
