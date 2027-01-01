type Theme = import("./themes").Theme;
type Mode = import("./themes").Mode;
// Opaque to this plugin. T3's parser creates them and T3's functions use them.
type ThemeDefinition = Theme & { syntax?: unknown; css?: string };
type ThemeColors = { readonly __colors: unique symbol };

declare module "~/hooks/useTheme" {
  export function refreshTheme(): void;
  export function useRenderedAppearance(): Mode;
  export function useTheme(): {
    theme: string;
    themeHalves: { light?: string; dark?: string } | null;
    appearanceMode: Mode | "system";
    setTheme: (id: string) => boolean;
    setThemeHalf: (mode: Mode, id: string | null) => boolean;
  };
}
declare module "~/themePalette" {
  export function parseThemeFile(value: unknown): ThemeDefinition;
  export function getThemeModes(theme: ThemeDefinition): readonly Mode[];
  export function getThemeColorsForMode(theme: ThemeDefinition, mode: Mode): ThemeColors | null;
  export function applyThemeColorPreview(
    colors: ThemeColors,
    mode: Mode,
    syntax: ThemeDefinition["syntax"],
    css?: string,
  ): void;
  export function getCustomThemes(): readonly ThemeDefinition[];
  export function installCustomTheme(theme: ThemeDefinition): ThemeDefinition;
  export function subscribeToCustomThemes(listener: () => void): () => void;
}
declare module "~/components/settings/themeEditorStore" {
  export function useThemeEditorStore<T>(select: (store: { session: object | null }) => T): T;
}
