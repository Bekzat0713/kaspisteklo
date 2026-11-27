import { create } from "zustand";

/** Values another part of the page wants pre-filled in the contact form. */
export type LeadDraft = { productType?: string; comment?: string; city?: string };

type LeadState = {
  /** Product type preselected in the contact form (e.g. from a catalog card). */
  productType: string;
  setProductType: (value: string) => void;
  /** Full pre-fill (configurator). `stamp` changes on every request so repeats re-apply. */
  draft: (LeadDraft & { stamp: number }) | null;
  setDraft: (draft: LeadDraft) => void;
};

export const useLeadStore = create<LeadState>((set) => ({
  productType: "",
  setProductType: (productType) => set({ productType }),
  draft: null,
  setDraft: (draft) => set({ draft: { ...draft, stamp: Date.now() } }),
}));
