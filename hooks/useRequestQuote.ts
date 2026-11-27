"use client";

import { useCallback } from "react";
import { useLeadStore } from "@/store/leadStore";

export const CONTACT_SECTION_ID = "contact";

/** Preselects a product in the contact form and brings the form into view. */
export function useRequestQuote() {
  const setProductType = useLeadStore((s) => s.setProductType);

  return useCallback(
    (productType?: string) => {
      if (productType) setProductType(productType);
      const section = document.getElementById(CONTACT_SECTION_ID);
      if (!section) return;
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      // Move focus to the form for keyboard and screen-reader users.
      window.setTimeout(() => section.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true }), 700);
    },
    [setProductType],
  );
}
