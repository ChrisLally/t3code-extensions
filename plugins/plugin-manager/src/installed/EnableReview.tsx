import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { ApproveEnable } from "~/plugins/managerHost";
import { Spinner } from "~/components/ui/spinner";
import {
  PluginPackagePreview,
  PluginReviewLayout,
  PluginSourceText,
} from "../shared/PluginPackagePreview";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import { PluginUses } from "../shared/PluginUses";
import { type Snapshot } from "~/plugins/installSource";

import type { Row as PluginRow } from "~/plugins/registry";
import type { Run } from "~/plugins/managerHost";
import type { useInspectablePackage } from "./useInspectablePackage";

export function EnableReview({
  selected,
  clientSnapshot,
  inspectable,
  disabled,
  saving,
  run,
  onClose,
}: {
  selected: PluginRow;
  clientSnapshot: Snapshot | undefined;
  inspectable: ReturnType<typeof useInspectablePackage>;
  disabled: boolean;
  saving: boolean;
  run: Run;
  onClose: () => void;
}) {
  const origin = clientSnapshot?.origin;
  return (
    <PluginReviewLayout
      preview={
        inspectable.loading ? (
          <div className="flex flex-1 items-center justify-center gap-2 rounded-lg border text-muted-foreground">
            <Spinner className="size-4" />
            Loading plugin files…
          </div>
        ) : inspectable.pkg ? (
          <PluginPackagePreview item={selected} pkg={inspectable.pkg} origin={origin} />
        ) : (
          <p className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">
            {inspectable.error ?? "Source preview unavailable for this revision."}
          </p>
        )
      }
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-medium">{displayName(selected)}</h3>
          <div className="flex flex-wrap gap-1.5">
            {selected.version && (
              <Badge size="sm" variant="outline">
                v{selected.version}
              </Badge>
            )}
            <Badge size="sm" variant="outline">
              {selected.format === "html" ? "HTML view" : "JavaScript"}
            </Badge>
          </div>
        </div>
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground">
          <dt>ID</dt>
          <dd className="break-all font-mono">{selected.id}</dd>
          <dt>Source</dt>
          <dd className="break-all">
            {selected.source ? <PluginSourceText source={selected.source} /> : "Local build"}
          </dd>
          {selected.repository && selected.repository !== selected.source && (
            <>
              <dt>Repository</dt>
              <dd className="break-all">
                <PluginSourceText source={selected.repository} />
              </dd>
            </>
          )}
          {selected.format === "html" && (
            <>
              <dt>API origins</dt>
              <dd className="break-all">{selected.connect?.join(", ") || "None (offline)"}</dd>
            </>
          )}
          <dt>Revision</dt>
          <dd className="break-all font-mono">{selected.revision.slice(0, 12)}</dd>
        </dl>
        <PluginUses item={selected} />
        <p className="rounded-lg border bg-muted/20 p-3 text-xs leading-relaxed text-muted-foreground">
          {selected.format === "html"
            ? "Only enable HTML from an author you trust. This view can run scripts in a sandbox. WebRTC may allow network connections beyond the listed APIs."
            : "Only enable code you trust. Plugins can read conversations, access environments and run commands."}
        </p>
        {selected.error && (
          <p role="alert" className="text-xs text-destructive">
            {selected.error}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <ApproveEnable row={selected} disabled={disabled} run={run} />
          <Button size="sm" variant="ghost" disabled={saving} onClick={() => onClose()}>
            Cancel
          </Button>
        </div>
      </div>
    </PluginReviewLayout>
  );
}
