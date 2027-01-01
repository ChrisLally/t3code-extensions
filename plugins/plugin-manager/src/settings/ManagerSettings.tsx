import { useState } from "react";
import { Switch } from "~/components/ui/switch";
import { SettingsRow, SettingsSection } from "~/components/settings/settingsLayout";
import { setDefaultCatalog, defaultCatalog } from "~/plugins/savedSources";

import { useAutomaticChecks, usePluginUpdatesOff } from "~/plugins/automaticUpdates";

import { CatalogSelect } from "./CatalogSelect";
import { PluginSources, libraryList } from "./PluginSources";

export function ManagerSettings({ installation }: { installation: string }) {
  const [libraries, setLibraries] = useState(() => libraryList(installation));
  const off = usePluginUpdatesOff();
  const [automatic, setAutomatic] = useAutomaticChecks(installation);
  const [error, setError] = useState("");
  return (
    <>
      <SettingsSection title="Preferences">
        <SettingsRow
          title="Check for plugin updates automatically"
          description={
            off
              ? "Updates are disabled by your organization."
              : "Check Plugin Manager, GitHub plugins and connected environments hourly. Use the sidebar update button to review available updates."
          }
          control={
            <Switch
              aria-label="Check for plugin updates automatically"
              checked={!off && automatic}
              disabled={off}
              onCheckedChange={setAutomatic}
            />
          }
        />
        {!libraries.error && (
          <SettingsRow
            title="Default catalog"
            description="Choose what Browse shows when you open Install plugin."
            control={
              <CatalogSelect
                label="Default catalog"
                libraries={libraries.items}
                value={defaultCatalog(installation, libraries.items)}
                onChange={(id) => {
                  try {
                    setDefaultCatalog(installation, id);
                    setLibraries(libraryList(installation));
                    setError("");
                  } catch (cause) {
                    setError(String(cause));
                  }
                }}
              />
            }
          />
        )}
        {error && (
          <p className="px-4 py-2 text-destructive" role="alert">
            {error}
          </p>
        )}
      </SettingsSection>
      <PluginSources
        installation={installation}
        libraries={libraries.items}
        readError={libraries.error}
        onChange={(items) => {
          setLibraries({ items, error: "" });
          setError("");
        }}
      />
    </>
  );
}
