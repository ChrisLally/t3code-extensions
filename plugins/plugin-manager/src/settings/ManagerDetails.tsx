import { SettingsIcon } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { environmentDirectory } from "~/plugins/installSource";
import type { ManagerInfo } from "~/plugins/managerSession";
import { LogoPicker } from "../installed/LogoPicker";
import { PluginSourceText } from "../shared/PluginPackagePreview";

export function ManagerDetails({ manager }: { manager: ManagerInfo }) {
  const { origin, state, fallback } = manager.development;
  const sourceLabel = manager.builtIn ? "Update source" : "Source";
  return (
    <div className={manager.review ? "space-y-4" : "mx-auto w-full max-w-3xl space-y-4"}>
      {!manager.review && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <LogoPicker id="plugin-manager" title="Plugin Manager">
              <SettingsIcon aria-hidden className="size-10 text-muted-foreground" />
            </LogoPicker>
            <h3 className="ml-2 text-lg font-semibold">Plugin Manager</h3>
            {manager.builtIn && (
              <Badge size="sm" variant="outline">
                Built-in
              </Badge>
            )}
            {state !== "off" && (
              <Badge size="sm" variant="secondary">
                Development
              </Badge>
            )}
          </div>
          <p>{manager.description} Plugin Manager is required and always enabled.</p>
          <p className="text-muted-foreground">
            {origin && !fallback
              ? "To see its source code, open the development folder listed below."
              : `To see its source code, open the ${sourceLabel} link below.`}
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="text-muted-foreground">Version</dt>
            <dd>{manager.version}</dd>
            <dt className="text-muted-foreground">{sourceLabel}</dt>
            <dd className="min-w-0">
              <PluginSourceText source={manager.source} />
            </dd>
            {origin && (
              <>
                <dt className="text-muted-foreground">Development folder</dt>
                <dd className="min-w-0 break-all">
                  {origin.label} · {environmentDirectory(origin)}
                </dd>
              </>
            )}
          </dl>
        </>
      )}
      {manager.error && (
        <p role="alert" className="text-destructive">
          {manager.error}
        </p>
      )}
      {manager.notice && <p role="status">{manager.notice}</p>}
      {manager.review}
      {!manager.review && (
        <div className="flex flex-wrap items-center gap-2">{manager.recovery}</div>
      )}
    </div>
  );
}
