import type { CaseStudyCopy } from "./workTranslations";

export const createOtherWorkTranslations = (
  englishCopy: CaseStudyCopy,
): Record<"de" | "sq" | "mk", CaseStudyCopy> => ({
  de: englishCopy,
  sq: englishCopy,
  mk: englishCopy,
});
