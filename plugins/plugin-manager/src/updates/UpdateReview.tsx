import { ownerChange } from "~/plugins/installSource";
import { Suspense, useState } from "react";

import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { ApproveInstall } from "~/plugins/managerHost";
import { Spinner } from "~/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import {
  PluginPackagePreview,
  PluginReviewLayout,
  PluginSourceText,
} from "../shared/PluginPackagePreview";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import { preparedToPackage } from "~/plugins/inspectablePackage";
import { PluginUses } from "../shared/PluginUses";
import { type Prepared, type Snapshot } from "~/plugins/installSource";
import { pluginCompatibilityError } from "~/plugins/managerHost";

import PluginDiffView from "../updates/PluginDiffView";

import type { Row as PluginRow } from "~/plugins/registry";
type UpdateViewTab = "Changes" | "Preview";

export function UpdateReview({
  selected,
  pendingUpdate,
  clientSnapshot,
  disabled,
  saving,
  applyPendingUpdate,
  resetUpdateState,
}: {
  selected: PluginRow;
  pendingUpdate: Prepared & { baseRevision: string };
  clientSnapshot: Snapshot;
  disabled: boolean;
  saving: boolean;
  applyPendingUpdate: (commit: () => Promise<void>) => Promise<void>;
  resetUpdateState: () => void;
}) {
  const [updateTab, setUpdateTab] = useState<UpdateViewTab>("Changes");
  const incompatibleUpdate = pluginCompatibilityError(pendingUpdate.item);
  const transfer = ownerChange(clientSnapshot.origin, pendingUpdate.snapshot.origin);
  const connectChanged =
    JSON.stringify(selected.connect ?? []) !== JSON.stringify(pendingUpdate.item.connect ?? []);
  return (
    <PluginReviewLayout
      preview={
        <section aria-label="Plugin update review" className="flex min-h-0 flex-1 flex-col gap-3">
          <ToggleGroup
            aria-label="Update view"
            className="shrink-0"
            value={[updateTab]}
            onValueChange={([next]) => {
              if (next === "Changes" || next === "Preview") setUpdateTab(next);
            }}
          >
            <ToggleGroupItem value="Changes">Changes</ToggleGroupItem>
            <ToggleGroupItem value="Preview">Preview</ToggleGroupItem>
          </ToggleGroup>
          {updateTab === "Changes" ? (
            <Suspense
              fallback={
                <div className="flex flex-1 items-center justify-center gap-2 rounded-lg border text-muted-foreground">
                  <Spinner className="size-4" />
                  Preparing diff…
                </div>
              }
            >
              <PluginDiffView
                current={clientSnapshot}
                {...(selected.format ? { currentFormat: selected.format } : {})}
                next={pendingUpdate}
              />
            </Suspense>
          ) : (
            <PluginPackagePreview
              key={pendingUpdate.item.revision}
              item={pendingUpdate.item}
              pkg={preparedToPackage(pendingUpdate)}
              origin={pendingUpdate.snapshot.origin}
            />
          )}
        </section>
      }
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-medium">Update {displayName(selected)}</h3>
          <div className="flex flex-wrap gap-1.5">
            {(selected.version || pendingUpdate.item.version) && (
              <Badge size="sm" variant="outline">
                {selected.version &&
                pendingUpdate.item.version &&
                selected.version !== pendingUpdate.item.version
                  ? `v${selected.version} → v${pendingUpdate.item.version}`
                  : `v${pendingUpdate.item.version ?? selected.version}`}
              </Badge>
            )}
            <Badge size="sm" variant="outline">
              {pendingUpdate.item.format === "html" ? "HTML view" : "JavaScript"}
            </Badge>
          </div>
        </div>

        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground">
          <dt>Current</dt>
          <dd className="break-all font-mono">{selected.revision.slice(0, 12)}</dd>
          <dt>Incoming</dt>
          <dd className="break-all font-mono">{pendingUpdate.item.revision.slice(0, 12)}</dd>
          <dt>Source</dt>
          <dd className="break-all">
            {pendingUpdate.item.source ? (
              <PluginSourceText source={pendingUpdate.item.source} />
            ) : null}
          </dd>
          {pendingUpdate.item.repository &&
            pendingUpdate.item.repository !== pendingUpdate.item.source && (
              <>
                <dt>Repository</dt>
                <dd className="break-all">
                  <PluginSourceText source={pendingUpdate.item.repository} />
                </dd>
              </>
            )}
          {pendingUpdate.item.format === "html" && (
            <>
              <dt>API origins</dt>
              <dd className="break-all">
                {pendingUpdate.item.connect?.join(", ") || "None (offline)"}
              </dd>
            </>
          )}
        </dl>

        {transfer && (
          <p role="alert">{transfer} Review the new owner before trusting this update.</p>
        )}
        {connectChanged && (
          <p
            role="alert"
            className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs text-warning-foreground"
          >
            Requested API origins changed from {selected.connect?.join(", ") || "None (offline)"} to{" "}
            {pendingUpdate.item.connect?.join(", ") || "None (offline)"}.
          </p>
        )}

        <PluginUses item={pendingUpdate.item} previous={selected} />
        {incompatibleUpdate && (
          <p role="alert" className="text-sm text-destructive">
            {incompatibleUpdate}
          </p>
        )}
        <p className="rounded-lg border bg-muted/20 p-3 text-xs leading-relaxed text-muted-foreground">
          {!selected.enabled
            ? "This plugin is off and stays off after the update. You can review it again when you turn it on."
            : pendingUpdate.item.format === "html"
              ? "HTML views reload immediately on update. Review the diff before applying."
              : "JavaScript updates run with full frontend privileges. Review every changed line before applying."}
        </p>

        <div className="flex flex-wrap gap-2">
          <ApproveInstall
            prepared={pendingUpdate}
            current={selected}
            baseRevision={pendingUpdate.baseRevision}
            disabled={disabled || !!incompatibleUpdate}
            run={applyPendingUpdate}
            label={saving ? "Updating…" : "Apply update"}
          />

          <Button size="sm" variant="ghost" disabled={saving} onClick={resetUpdateState}>
            Cancel
          </Button>
        </div>
      </div>
    </PluginReviewLayout>
  );
}
