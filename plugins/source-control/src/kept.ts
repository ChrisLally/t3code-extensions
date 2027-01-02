import { useState } from "react";

const kept = new Map<string, unknown>();

/** useState that outlives the panel, which unmounts on a tab or thread switch. The key is fixed. */
export function useKept<Value>(key: string, initial: Value) {
  const [value, setValue] = useState(() => (kept.has(key) ? (kept.get(key) as Value) : initial));
  const keep = (next: Value) => {
    kept.set(key, next);
    setValue(next);
  };
  return [value, keep] as const;
}
