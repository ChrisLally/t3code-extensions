import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import type { Installed } from "~/plugins/catalog";
import type { Prepared, Snapshot } from "~/plugins/installSource";
import { ApproveDevelopment, pluginCompatibilityError, type Run } from "~/plugins/managerHost";
import { useEnvironmentConnectedWithConfig } from "~/state/environments";
import { PluginReviewLayout } from "../shared/PluginPackagePreview";
import { PluginUses } from "../shared/PluginUses";
import { PackageComparison } from "../updates/PackageComparison";

export function DevelopmentReview({
  name,
  review,
  installed,
  disabled,
  saving,
  run,
  onBack,
}: {
  name: string;
  review: Prepared;
  installed: { item: Installed; snapshot: Snapshot };
  disabled: boolean;
  saving: boolean;
  run: Run;
  onBack: () => void;
}) {
  const { item, snapshot } = review;
  const incompatible = pluginCompatibilityError(item);
  const origin = snapshot.origin;
  const connected = useEnvironmentConnectedWithConfig(
    origin?.kind === "environment" ? origin.environmentId : null,
  );
  return (
    <PluginReviewLayout
      preview={
        <PackageComparison
          current={installed.snapshot}
          currentFormat={installed.item.format}
          next={review}
        />
      }
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-medium">Run {name} from this folder</h3>
          <Badge size="sm" variant="outline">
            {item.format === "html" ? "HTML view" : "JavaScript"}
          </Badge>
        </div>
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground">
          <dt>Folder</dt>
          <dd className="break-all">{snapshot.source}</dd>
          <dt>Version</dt>
          <dd>{item.version ?? "None"}</dd>
          {installed && (
            <>
              <dt>Installed</dt>
              <dd>{installed.item.version ?? "None"}</dd>
            </>
          )}
          {item.format === "html" && (
            <>
              <dt>API origins</dt>
              <dd className="break-all">{item.connect?.join(", ") || "None (offline)"}</dd>
            </>
          )}
        </dl>
        <PluginUses item={item} previous={installed.item} />
        <p className="text-xs text-muted-foreground">
          The original installation stays unchanged and returns when you turn development mode off.
        </p>
        {!connected && (
          <p role="alert" className="text-sm text-destructive">
            Reconnect to the selected environment to continue.
          </p>
        )}
        {incompatible && (
          <p role="alert" className="text-sm text-destructive">
            {incompatible}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <ApproveDevelopment
            prepared={review}
            disabled={disabled || !!incompatible || !connected}
            run={run}
          />
          <Button size="sm" variant="ghost" disabled={saving} onClick={onBack}>
            Back
          </Button>
        </div>
      </div>
    </PluginReviewLayout>
  );
}
