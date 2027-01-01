import { useState } from "react";
import type { PluginViewProps } from "t3code-plugins-sdk/types";
import { Gallery } from "./Gallery";
import { loadList, screenshotUrl, type Entry } from "./themes";
import { showTrialBar } from "./trialBar";

// Uses the real list and bar. Trying a theme shows its screenshot, because there is no app here to change.
function Sample(_: PluginViewProps) {
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set());
  const [trying, setTrying] = useState<Entry>();
  const mode = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  if (trying)
    return <img src={screenshotUrl(trying, mode)} alt="" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />;
  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", padding: 16 }}>
      <Gallery
        load={loadList}
        mode={mode}
        saved={saved}
        onUse={() => {}}
        onTry={async (entry) => {
          const end = () => {
            remove();
            setTrying(undefined);
          };
          const remove = showTrialBar(entry.name, entry.modes.length === 1 ? `${entry.modes[0]} theme only` : undefined, {
            keep: () => {
              setSaved(new Set([...saved, entry.id]));
              end();
            },
            undo: end,
            back: end,
          });
          setTrying(entry);
        }}
      />
    </div>
  );
}
export default function activate() {
  return {
    id: "themes",
    contribute: {
      views: [{ id: "gallery", places: ["panel"], needsChat: false, title: "Themes", Component: Sample }],
    },
  };
}
