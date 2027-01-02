import { useState } from "react";
import { SettingsRow, SettingsSection } from "~/components/settings/settingsLayout";
import { Switch } from "~/components/ui/switch";
import {
  useAutomaticChecks,
  useIncludeManager,
  usePluginUpdatesOff,
} from "~/plugins/automaticUpdates";
import { defaultCatalog, setDefaultCatalog } from "~/plugins/savedSources";
import { CatalogSelect } from "./CatalogSelect";
import { PluginSources, libraryList } from "./PluginSources";

export function ManagerSettings({ installation }: { installation: string }) {
  const [libraries, setLibraries] = useState(() => libraryList(installation));
  const off = usePluginUpdatesOff();
  const [automatic, setAutomatic] = useAutomaticChecks(installation);
  const [included, setIncluded] = useIncludeManager(installation);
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
        <SettingsRow
          title="Include Plugin Manager in Update everything"
          description="Update it when you confirm Update everything in the sidebar, without reviewing the changes first."
          control={
            <Switch
              aria-label="Include Plugin Manager in Update everything"
              checked={!off && included}
              disabled={off}
              onCheckedChange={setIncluded}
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
