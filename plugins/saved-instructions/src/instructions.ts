export type Instruction = { id: string; name: string; text: string };
export type DraftTarget = { environmentId: string; threadId: string } | string;

export const key = "saved-instructions";

const example: Instruction = {
  id: "example",
  name: "Plan first",
  text: "Before changing anything, tell me your plan in a few short bullets and wait for my OK.",
};

/** Starts with the example until something is saved. An empty list means everything was deleted. */
export function read(storage: Storage): Instruction[] {
  const raw = storage.getItem(key);
  if (raw === null) return [example];
  const data: unknown = JSON.parse(raw);
  if (!Array.isArray(data) || !data.every(isInstruction)) throw Error("Invalid saved instructions.");
  if (new Set(data.map(({ id }) => id)).size !== data.length)
    throw Error("Saved instructions share an ID.");
  return data;
}

function isInstruction(row: unknown): row is Instruction {
  const { id, name, text } = (row ?? {}) as Record<string, unknown>;
  return [id, name, text].every((value) => typeof value === "string" && value.trim() !== "");
}

// Both changes read first, so invalid data throws before anything is written.
export function save(storage: Storage, instruction: Instruction) {
  const before = read(storage);
  const next = before.some(({ id }) => id === instruction.id)
    ? before.map((item) => (item.id === instruction.id ? instruction : item))
    : [...before, instruction];
  storage.setItem(key, JSON.stringify(next));
}

export function remove(storage: Storage, id: string) {
  const next = read(storage).filter((item) => item.id !== id);
  storage.setItem(key, JSON.stringify(next));
}

/** The host appends text exactly as given, so an empty draft must not get leading blank lines. */
export function textToAppend(draft: string | null, text: string) {
  if (!draft?.trim()) return text;
  const newlines = /\n*$/.exec(draft)![0].length;
  return "\n".repeat(Math.max(0, 2 - newlines)) + text;
}
