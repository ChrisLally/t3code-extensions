import { useEffect, useEffectEvent, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import type { PluginViewProps } from "t3code-plugins-sdk/types";
import { useThemeEditorStore } from "~/components/settings/themeEditorStore";
import { Dialog, DialogHeader, DialogPanel, DialogPopup, DialogTitle } from "~/components/ui/dialog";
import { toastManager } from "~/components/ui/toast";
import { refreshTheme, useTheme } from "~/hooks/useTheme";
import {
  applyThemeColorPreview,
  getCustomThemes,
  getThemeColorsForMode,
  getThemeModes,
  installCustomTheme,
  parseThemeFile,
  subscribeToCustomThemes,
} from "~/themePalette";
import { Gallery } from "./Gallery";
import { loadList, loadTheme, modeFor, select, type Entry } from "./themes";
import { showTrialBar } from "./trialBar";

/** `view` is the window showing the bar. A chat can have its own. */
type Trial = { theme: ReturnType<typeof parseThemeFile>; place: PluginViewProps["place"]; view: Window };
type State = { trial?: Trial; reopened?: boolean };

// The trial outlives the gallery: the dialog closes when it starts, and a panel tab can close at any time.
let state: State = {};
// The theme loading in any open gallery. Starting or ending a trial cancels it, so it can't appear afterwards.
let pending: AbortController | undefined;
const listeners = new Set<() => void>();
function setState(next: State) {
  pending?.abort();
  state = next;
  for (const listener of listeners) listener();
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Ends the trial and shows the user's saved theme again. */
function restore(next: State = {}) {
  setState(next);
  refreshTheme();
}
function failed(title: string, error: unknown) {
  toastManager.add({ type: "error", title, description: error instanceof Error ? error.message : String(error) });
}

/** `close` is missing in the panel, where the gallery stays open. */
function ThemeGallery({ close }: { close?: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const { trial } = useSyncExternalStore(subscribe, () => state);
  // The saved theme's mode, because a trial can show the other one.
  const { resolvedTheme: mode, setTheme, setThemeHalf } = useTheme();
  const saved = useSyncExternalStore(subscribeToCustomThemes, getCustomThemes);
  const editing = useThemeEditorStore((store) => store.session !== null);
  return (
    <div ref={root} style={{ display: "flex", flex: 1, minHeight: 0, padding: close ? 0 : "12px 12px 0" }}>
      <Gallery
        load={loadList}
        mode={mode}
        saved={new Set(saved.map(({ id }) => id))}
        trying={trial?.theme.id}
        blocked={editing ? "Close T3’s theme editor to try a theme." : undefined}
        onTry={async (entry: Entry, closed) => {
          pending?.abort();
          pending = new AbortController();
          const signal = AbortSignal.any([closed, pending.signal]);
          const theme = await loadTheme(entry, parseThemeFile, signal);
          signal.throwIfAborted();
          setState({ trial: { theme, place: close ? "dialog" : "panel", view: root.current!.ownerDocument.defaultView! } });
          close?.();
        }}
        onUse={(entry) => {
          const theme = saved.find(({ id }) => id === entry.id)!;
          const description = select(theme, getThemeModes(theme), { setTheme, setThemeHalf });
          toastManager.add({ type: "success", title: `Using ${theme.label}`, description });
          // Choosing the theme that was already selected must still end a trial of another one.
          restore();
          close?.();
        }}
      />
    </div>
  );
}

function Runtime() {
  const { trial, reopened } = useSyncExternalStore(subscribe, () => state);
  const { theme, themeHalves, appearanceMode, resolvedTheme, setTheme, setThemeHalf } = useTheme();
  const editing = useThemeEditorStore((store) => store.session !== null);

  const keep = useEffectEvent((shown: Trial) => {
    // The bar can briefly still name the last theme after another one replaces it.
    if (trial !== shown) return;
    try {
      installCustomTheme(trial.theme);
      const description = select(trial.theme, getThemeModes(trial.theme), { setTheme, setThemeHalf });
      toastManager.add({ type: "success", title: `${trial.theme.label} added`, description });
    } catch (error) {
      failed(`Couldn’t keep ${trial.theme.label}`, error);
    }
    // Selecting a theme doesn't end T3's preview.
    restore();
  });

  // Follows the system when it switches between light and dark, which T3 doesn't do during a preview.
  const trying = trial?.theme;
  useLayoutEffect(() => {
    if (!trying) return;
    const mode = modeFor(getThemeModes(trying), resolvedTheme);
    applyThemeColorPreview(getThemeColorsForMode(trying, mode)!, mode, trying.syntax, trying.css);
  }, [trying, resolvedTheme]);

  useEffect(() => {
    if (!trial) return;
    const { theme, place, view } = trial;
    const modes = getThemeModes(theme);
    const remove = showTrialBar(
      theme.label,
      modes.length === 1 ? `${modes[0]} theme only` : undefined,
      {
        keep: () => keep(trial),
        undo: () => restore(),
        back: place === "dialog" ? () => restore({ reopened: true }) : undefined,
      },
      view,
    );
    // Closing a chat's own window moves the bar to the main one.
    const moveToMain = () => setState({ trial: { ...trial, view: window } });
    if (view !== window) view.addEventListener("pagehide", moveToMain);
    return () => {
      view.removeEventListener("pagehide", moveToMain);
      remove();
    };
  }, [trial]);

  // The editor applies its own preview in a later effect, once it has loaded.
  useLayoutEffect(() => {
    if (!editing) return;
    if (state.trial) restore();
    else pending?.abort();
  }, [editing]);

  // A theme picked elsewhere stays hidden behind the preview, so let it win. Turning the plugin off also ends the trial.
  const choice = JSON.stringify([theme, themeHalves, appearanceMode]);
  useEffect(
    () => () => {
      if (state.trial) restore();
      else setState({});
    },
    [choice],
  );

  const close = () => setState({});
  if (!reopened) return null;
  return (
    <Dialog open onOpenChange={(open) => !open && close()}>
      <DialogPopup style={{ width: "90vw", maxWidth: "56rem" }}>
        <DialogHeader>
          <DialogTitle>Themes</DialogTitle>
        </DialogHeader>
        <DialogPanel style={{ display: "flex", flexDirection: "column", height: "70dvh", minHeight: 0 }}>
          {/* Starting a trial replaces the state, which also closes this dialog. */}
          <ThemeGallery close={() => state.reopened && close()} />
        </DialogPanel>
      </DialogPopup>
    </Dialog>
  );
}

function GalleryView(props: PluginViewProps) {
  return props.place === "dialog" ? <ThemeGallery close={props.close} /> : <ThemeGallery />;
}

function PaletteIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
      <circle cx="13.5" cy="6.5" r=".5" />
      <circle cx="17.5" cy="10.5" r=".5" />
      <circle cx="6.5" cy="12.5" r=".5" />
      <circle cx="8.5" cy="7.5" r=".5" />
    </svg>
  );
}

export default function activate() {
  return {
    id: "themes",
    Runtime,
    contribute: {
      views: [
        {
          id: "gallery",
          title: "Themes",
          icon: PaletteIcon,
          Component: GalleryView,
          places: ["panel", "dialog"],
          needsChat: false,
          defaults: { sidebar: true, sidebarOpens: "dialog" },
          dialogSize: "wide",
        },
      ],
    },
  };
}
