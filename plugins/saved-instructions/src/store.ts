import { useSyncExternalStore } from "react";
import { key, read, type Instruction } from "./instructions";

/** An instruction being added or edited. `original` has an empty name when adding. */
export type Draft = { original: Instruction; name: string; text: string };

/** Selected reply text. It waits while the person is asked about replacing an unfinished edit. */
export type Selected = { text: string; asking: boolean };

// The host unmounts the view when its dialog closes or the chat changes, so the draft lives here.
let draft: Draft | null = null;
let selected: Selected | null = null;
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
  if (!next) selected = null;
  notify();
}
export const useDraft = () => useSyncExternalStore(subscribe, getDraft);

export const newDraft = (text = ""): Draft => ({
  original: { id: `${Date.now()}-${Math.random()}`, name: "", text },
  name: "",
  text,
});
export const isChanged = ({ original, name, text }: Draft) =>
  name !== original.name || text !== original.text;

export const useSelected = () => useSyncExternalStore(subscribe, () => selected);

/** Opens the form with this text, or asks first when that would replace an unfinished edit. */
export function saveSelection(text: string) {
  if (draft && isChanged(draft)) {
    selected = { text, asking: true };
    notify();
  } else replaceDraft(text);
}
export function replaceDraft(text: string) {
  selected = { text, asking: false };
  setDraft(newDraft(text));
}
/** Keeps an edit in progress, like closing the view does. An untouched selection leaves nothing. */
export function closeSelection() {
  if (selected && !selected.asking && draft && !isChanged(draft)) return setDraft(null);
  selected = null;
  notify();
}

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
