import { useSyncExternalStore } from "react";
import type { Checkout } from "./host";
import { everything, type Ticks } from "./repositories";

/** What someone has prepared for one checkout. */
export interface Draft {
  readonly message: string;
  readonly ticks: Ticks;
}

const empty: Draft = { message: "", ticks: everything };
const drafts = new Map<string, Draft>();
const listeners = new Set<() => void>();
const keyOf = (c: Checkout) => JSON.stringify([c.environmentId, c.cwd]);

export const readDraft = (checkout: Checkout) => drafts.get(keyOf(checkout)) ?? empty;

export function updateDraft(checkout: Checkout, change: (draft: Draft) => Draft) {
  drafts.set(keyOf(checkout), change(readDraft(checkout)));
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Only the ticks, so typing a message does not draw every file again. */
export const useTicks = (checkout: Checkout) =>
  useSyncExternalStore(subscribe, () => readDraft(checkout).ticks);

/** Kept outside the panel, which unmounts on a tab or thread switch. */
export const useDraft = (checkout: Checkout) =>
  useSyncExternalStore(subscribe, () => readDraft(checkout));
