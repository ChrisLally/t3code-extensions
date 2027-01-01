export type Mode = "light" | "dark";
export type Entry = {
  id: string;
  name: string;
  author: string;
  description?: string;
  modes: Mode[];
  /** The theme includes its own CSS, so it can change more than colors. */
  css: boolean;
  commit: string;
};
/** The parts of T3's theme that this plugin reads. */
export type Theme = { id: string; label: string };

const listUrl = "https://raw.githubusercontent.com/ChrisLally/t3code-plugin-catalog/main/themes/themes.json";

export const pageUrl = ({ id }: Entry) => `https://t3themes.com/themes/${id}/`;
export const screenshotUrl = (entry: Entry, mode: Mode) =>
  `https://t3themes.com/shots/${entry.id}-${modeFor(entry.modes, mode)}.png`;
// The list records the version that passed T3's parser.
const themeUrl = ({ id, commit }: Entry) =>
  `https://raw.githubusercontent.com/SunkenInTime/t3-themes/${commit}/themes/${id}.json`;

/** The current mode if the theme supports it, otherwise the only mode it has. */
export function modeFor(modes: readonly Mode[], current: Mode): Mode {
  return modes.includes(current) ? current : modes[0]!;
}

async function readJson(url: string, signal: AbortSignal, get: typeof fetch): Promise<unknown> {
  let response;
  try {
    response = await get(url, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(20_000)]),
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
  } catch (error) {
    signal.throwIfAborted();
    throw Error("Could not reach GitHub. Check your connection.", { cause: error });
  }
  if (!response.ok) throw Error(`GitHub returned an error (${response.status}).`);
  return response.json();
}

// IDs and commits go into URLs, so check them before use.
function isEntry(item: unknown): item is Entry {
  if (!item || typeof item !== "object") return false;
  const value = item as Partial<Record<keyof Entry, unknown>>;
  const matches = (text: unknown, pattern: RegExp) => typeof text === "string" && pattern.test(text);
  return (
    matches(value.id, /^[a-z0-9][a-z0-9-]*$/) &&
    matches(value.commit, /^[0-9a-f]{40}$/) &&
    matches(value.author, /^[a-zA-Z0-9-]+$/) &&
    typeof value.name === "string" &&
    (value.description === undefined || typeof value.description === "string") &&
    typeof value.css === "boolean" &&
    Array.isArray(value.modes) &&
    value.modes.length > 0 &&
    value.modes.every((mode: unknown) => mode === "light" || mode === "dark")
  );
}

export async function loadList(signal: AbortSignal, get: typeof fetch = fetch): Promise<Entry[]> {
  const data = (await readJson(listUrl, signal, get)) as { themes?: unknown } | null;
  const themes: unknown = data?.themes;
  if (!Array.isArray(themes) || !themes.every(isEntry))
    throw Error("The theme list has an unexpected format. Check for a Themes plugin update.");
  return themes;
}

export async function loadTheme<T extends Theme>(
  entry: Entry,
  parse: (value: unknown) => T,
  signal: AbortSignal,
  get: typeof fetch = fetch,
): Promise<T> {
  const theme = parse(await readJson(themeUrl(entry), signal, get));
  if (theme.id !== entry.id) throw Error(`The file for ${entry.name} contains a different theme.`);
  return theme;
}

export function search(entries: readonly Entry[], query: string, mode: Mode | "all"): Entry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter(
    ({ name, author, modes }) =>
      (mode === "all" || modes.includes(mode)) &&
      words.every((word) => (name + " " + author).toLowerCase().includes(word)),
  );
}

type Select = {
  setTheme: (id: string) => boolean;
  setThemeHalf: (mode: Mode, id: string) => boolean;
};

/** Selects a saved theme as T3's import does. A theme with one mode leaves the other mode alone. */
export function select({ id, label }: Theme, modes: readonly Mode[], { setTheme, setThemeHalf }: Select): string {
  const [only] = modes;
  if (!(modes.length === 1 ? setThemeHalf(only!, id) : setTheme(id)))
    throw Error(`${label} is saved, but T3 could not select it. Choose it in Settings → Appearance.`);
  return modes.length === 1 ? `It’s now your ${only} theme.` : "It’s now active.";
}
