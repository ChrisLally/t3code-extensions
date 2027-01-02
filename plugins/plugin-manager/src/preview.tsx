import { ViewIconPicker } from "./views/ViewIconPicker";
import { useState } from "react";
import { BlocksIcon } from "lucide-react";
import { Switch } from "~/components/ui/switch";
import type { Row } from "~/plugins/registry";
import manifest from "../plugin.json";
import { ColumnsMenu, useColumns } from "./installed/columns";
import type { SourceLabel } from "./installed/SourceText";
import { InstalledList } from "./installed/InstalledList";
import { ViewControls } from "./views/ViewControls";
import "~/index.css";
import type { ViewPlace } from "~/plugins/types";

const rows: Row[] = ["Counter", "Live activity", "Project notes"].map((title, index) => ({
  id: title.toLowerCase().replaceAll(" ", "-"),
  title,
  version: "0.0.0-20270101.1",
  minFrontendVersion: "0.0.0-20270101.26",
  files: [],
  revision: "preview",
  enabled: index !== 1,
}));
const outside: SourceLabel = { kind: "github", label: "someone/their-plugins" };

function Preview() {
  const optional = useColumns();
  const [scenario, setScenario] = useState("Installed");
  const [items, setItems] = useState(rows);
  const [selected, select] = useState("counter");
  const [options, setOptions] = useState<
    Record<string, { panel: boolean; sidebar: boolean; sidebarOpens: ViewPlace }>
  >({});
  const busy = scenario === "Loading";
  const visible =
    busy || scenario === "Empty"
      ? []
      : items.map((row, index) => {
          if (index !== 0) return row;
          if (scenario === "Failed")
            return { ...row, failures: ["View failed"], error: "View failed" };
          if (scenario === "Incompatible")
            return { ...row, enabled: false, error: "Update the frontend to enable this plugin." };
          return row;
        });
  const current = visible.find((row) => row.id === selected);
  const controls = options[selected] ?? {
    panel: true,
    sidebar: false,
    sidebarOpens: "panel" as const,
  };
  return (
    <div className="space-y-4 p-4">
      <label>
        Preview state{" "}
        <select value={scenario} onChange={(e) => setScenario(e.target.value)}>
          {["Installed", "Empty", "Loading", "Offline", "Incompatible", "Failed"].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <h2>Installed plugins</h2>
      {scenario === "Offline" && (
        <p role="alert">Cannot reach GitHub. Installed plugins are still available.</p>
      )}
      {busy && <p>Loading plugins…</p>}
      {current?.error && <p role="alert">{current.error}</p>}
      <ColumnsMenu {...optional} />
      <InstalledList
        columns={optional.columns}
        manager={{
          logo: <BlocksIcon className="size-5" />,
          version: manifest.version,
          description: manifest.description,
          source: { source: { label: "Built-in" } },
          staged: false,
          development: "running",
        }}
        rows={visible}
        updates={[{ id: "project-notes", included: false }]}
        open={select}
        review={select}
        renderSource={(row) =>
          row.id === "project-notes"
            ? { source: outside, note: outside }
            : { source: { kind: "github", label: "ChrisLally/t3code-plugin-catalog" } }
        }
        renderLogo={() => <BlocksIcon className="size-5" />}
        renderSwitch={(item) => (
          <Switch
            aria-label={item.title}
            checked={item.enabled}
            disabled={!!item.error}
            onCheckedChange={(enabled) =>
              setItems(items.map((row) => (row.id === item.id ? { ...row, enabled } : row)))
            }
          />
        )}
      />
      {selected === manifest.name && <p>Plugin Manager is required and always enabled.</p>}
      {current?.enabled && (
        <ViewControls
          rows={[
            {
              id: selected,
              iconPicker: (
                <ViewIconPicker
                  installation="preview"
                  id={`plugin:${selected}/main`}
                  title={current.title ?? selected}
                />
              ),
              view: { title: current.title ?? selected, places: ["panel", "dialog"] },
              ...controls,
              update: (patch) =>
                setOptions({ ...options, [selected]: { ...controls, ...patch } }),
            },
          ]}
        />
      )}
    </div>
  );
}
export default function activate() {
  return {
    id: "plugin-manager",
    contribute: {
      views: [
        { id: "manager", title: "Plugin Manager", places: ["panel", "dialog"], Component: Preview },
      ],
    },
  };
}
