import { create } from "zustand";
import { clampSize, defaultsFor, initialConfig, type Config } from "@/lib/configurator";

type ConfiguratorState = {
  config: Config;
  update: <K extends keyof Config>(key: K, value: Config[K]) => void;
};

/**
 * Shared so other parts of the page (product cards, dialog) can open the
 * calculator with a product already selected.
 * Changing the product resets the size to that product's defaults.
 */
export const useConfiguratorStore = create<ConfiguratorState>((set) => ({
  config: initialConfig,
  update: (key, value) =>
    set(({ config }) => {
      if (key === "productId") return { config: { ...config, productId: value as string, ...defaultsFor(value as string) } };
      if (key === "width" || key === "height") return { config: { ...config, [key]: clampSize(value as number) } };
      return { config: { ...config, [key]: value } };
    }),
}));
