import { useEffect, useEffectEvent, useSyncExternalStore } from "react";
import type { PluginViewProps } from "t3code-plugins-sdk/types";
import { useThemeEditorStore } from "~/components/settings/themeEditorStore";
import { Dialog, DialogHeader, DialogPanel, DialogPopup, DialogTitle } from "~/components/ui/dialog";
import { toastManager } from "~/components/ui/toast";
import { refreshTheme, useRenderedAppearance, useTheme } from "~/hooks/useTheme";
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
import { loadList, loadTheme, modeFor, select, type Entry, type Mode } from "./themes";
import { showTrialBar } from "./trialBar";

type Trial = { theme: ReturnType<typeof parseThemeFile>; mode: Mode; oneMode: boolean };
type State = { trial?: Trial; reopened?: boolean };

// The gallery's dialog closes when a trial starts, so the trial lives outside it.
let state: State = {};
const listeners = new Set<() => void>();
function setState(next: State) {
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

function ThemeGallery({ close }: { close: () => void }) {
  const mode = useRenderedAppearance();
  const { setTheme, setThemeHalf } = useTheme();
  const saved = useSyncExternalStore(subscribeToCustomThemes, getCustomThemes);
  const editing = useThemeEditorStore((store) => store.session !== null);
  return (
    <Gallery
      load={loadList}
      mode={mode}
      saved={new Set(saved.map(({ id }) => id))}
      blocked={editing ? "Close T3’s theme editor to try a theme." : undefined}
      onTry={async (entry: Entry, signal) => {
        const theme = await loadTheme(entry, parseThemeFile, signal);
        signal.throwIfAborted();
        const modes = getThemeModes(theme);
        const shown = modeFor(modes, mode);
        applyThemeColorPreview(getThemeColorsForMode(theme, shown)!, shown, theme.syntax, theme.css);
        setState({ trial: { theme, mode: shown, oneMode: modes.length === 1 } });
        close();
      }}
      onUse={(entry) => {
        const theme = saved.find(({ id }) => id === entry.id)!;
        const description = select(theme, getThemeModes(theme), { setTheme, setThemeHalf });
        toastManager.add({ type: "success", title: `Using ${theme.label}`, description });
        close();
      }}
    />
  );
}

function Runtime() {
  const { trial, reopened } = useSyncExternalStore(subscribe, () => state);
  const { theme, themeHalves, appearanceMode, setTheme, setThemeHalf } = useTheme();
  const editing = useThemeEditorStore((store) => store.session !== null);

  const keep = useEffectEvent(() => {
    if (!trial) return;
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

  useEffect(() => {
    if (!trial) return;
    return showTrialBar(trial.theme.label, trial.oneMode ? `${trial.mode} theme only` : undefined, {
      keep,
      undo: () => restore(),
      back: () => restore({ reopened: true }),
    });
  }, [trial]);

  // The editor shows its own preview and restores the saved theme when it closes.
  useEffect(() => {
    if (editing && state.trial) setState({});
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
  return props.place === "dialog" ? <ThemeGallery close={props.close} /> : null;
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
          places: ["dialog"],
          needsChat: false,
          dialogSize: "wide",
        },
      ],
    },
  };
}
