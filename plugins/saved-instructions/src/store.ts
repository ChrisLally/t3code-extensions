import { useSyncExternalStore } from "react";
import { key, read, type Instruction } from "./instructions";

/** An instruction being added or edited. `original` has an empty name and text when adding. */
export type Draft = { original: Instruction; name: string; text: string };

// The host unmounts the view when its dialog closes or the chat changes, so the draft lives here.
let draft: Draft | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export function subscribe(listener: () => void) {
  listeners.add(listener);
  // Other windows change the same saved list.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const getDraft = () => draft;
export function setDraft(next: Draft | null) {
  draft = next;
  notify();
}
export const useDraft = () => useSyncExternalStore(subscribe, getDraft);

export function change(apply: (storage: Storage) => void) {
  apply(localStorage);
  notify();
}

function savedText() {
  try {
    return localStorage.getItem(key);
  } catch {
    return undefined;
  }
}

/** The saved instructions, kept current everywhere they are shown. Null when they can't be read. */
export function useInstructions(): Instruction[] | null {
  useSyncExternalStore(subscribe, savedText);
  try {
    return read(localStorage);
  } catch {
    return null;
  }
}
