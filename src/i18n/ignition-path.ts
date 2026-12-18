export const ignitionPath = "/design-partners";

export function ignitionPathForLocale(locale: string) {
  return locale === "es" ? ignitionPath : `/en${ignitionPath}`;
}
