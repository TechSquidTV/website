export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export function parseStoredTheme(
  value: string | null | undefined,
): Theme | null {
  return value === "light" || value === "dark" ? value : null;
}

export function resolveTheme(
  explicitTheme: string | null | undefined,
  prefersDark: boolean,
): Theme {
  return parseStoredTheme(explicitTheme) ?? (prefersDark ? "dark" : "light");
}

export function getNextTheme(current: Theme): Theme {
  return current === "dark" ? "light" : "dark";
}
