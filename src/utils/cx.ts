import { extendTailwindMerge } from "tailwind-merge";

// BoardUI uses these font sizes alongside text color utilities.
export const cx = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["headline-medium", "body-regular"] }],
    },
  },
});

/**
 * Identity helper that gives the Tailwind IntelliSense extension a hook for
 * sorting classes inside style objects (the extension doesn't sort inside
 * plain object literals otherwise).
 */
export function sortCx<
  T extends Record<
    string,
    string | number | Record<string, string | number | Record<string, string | number>>
  >,
>(classes: T): T {
  return classes;
}

