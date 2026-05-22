import { createContext, useContext } from "react";

/** False while loading splash is visible; defer below-fold media until true. */
export const SiteLoadContext = createContext(true);

export function useSiteLoadReady(): boolean {
  return useContext(SiteLoadContext);
}
