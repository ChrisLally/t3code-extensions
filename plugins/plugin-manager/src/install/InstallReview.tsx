import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { preparedToPackage } from "~/plugins/inspectablePackage";
import { type Prepared } from "~/plugins/installSource";
import { ApproveInstall, pluginCompatibilityError, usePluginState } from "~/plugins/managerHost";
import {
  PluginPackagePreview,
  PluginReviewLayout,
  PluginSourceText,
} from "../shared/PluginPackagePreview";
import { PluginUses } from "../shared/PluginUses";

export function InstallReview({
  review,
  disabled,
  installing,
  error,
  install,
  onBack,
}: {
  review: Prepared;
  disabled: boolean;
  installing: boolean;
  error: string;
  install: (commit: () => Promise<void>) => Promise<void>;
  onBack: () => void;
}) {
  const { rows } = usePluginState();
  const { item } = review;
  const incompatible = pluginCompatibilityError(item);
  const existing = rows.find((row) => row.id === item.id);
  const reserved = existing && !existing.clientInstalled;
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8">
      <PluginReviewLayout
        preview={
          <PluginPackagePreview
            key={item.id + ":" + item.revision}
            item={item}
            pkg={preparedToPackage(review)}
            origin={review.snapshot.origin}
          />
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-medium">Review installation</h3>
            <Badge size="sm" variant="outline">
              {item.format === "html" ? "HTML view" : "JavaScript"}
            </Badge>
            {existing && !reserved && (
              <Badge size="sm" variant="secondary">
                Replacing installed copy
              </Badge>
            )}
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground">
            <dt>ID</dt>
            <dd className="break-all font-mono">{item.id}</dd>
            {item.author && (
              <>
                <dt>Author</dt>
                <dd className="break-all">{item.author}</dd>
              </>
            )}
            <dt>Source</dt>
            <dd className="break-all">
              {item.source ? <PluginSourceText source={item.source} /> : null}
            </dd>
            {item.repository && item.repository !== item.source && (
              <>
                <dt>Repository</dt>
                <dd className="break-all">
                  <PluginSourceText source={item.repository} />
                </dd>
              </>
            )}
            {item.format === "html" && (
              <>
                <dt>API origins</dt>
                <dd className="break-all">{item.connect?.join(", ") || "None (offline)"}</dd>
              </>
            )}
            <dt>Revision</dt>
            <dd className="break-all font-mono">{item.revision.slice(0, 12)}</dd>
          </dl>

          {reserved || existing?.development ? (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-xs text-destructive"
            >
              {reserved
                ? "This plugin ID belongs to the frontend checkout. Manage it from Settings → Plugins."
                : "Development mode is on for this plugin. Turn it off in the plugin’s Settings before installing another copy."}
            </p>
          ) : (
            <>
              {existing && (
                <p className="text-xs text-muted-foreground wrap-anywhere">
                  Replaces the stored copy from {existing.source} on this device.
                </p>
              )}
              <PluginUses item={item} />
              {incompatible && (
                <p role="alert" className="text-sm text-destructive">
                  {incompatible}
                </p>
              )}
              <p className="rounded-lg border bg-muted/20 p-3 text-xs leading-relaxed text-muted-foreground">
                {item.format === "html"
                  ? "Scripts run inside a nested sandboxed frame. WebRTC may allow network connections beyond the listed API origins. Only install from an author you trust."
                  : "JavaScript plugins run with full frontend privileges and can read conversations, access connected environments, and run commands."}
              </p>
              {error && (
                <p role="alert" className="text-xs text-destructive wrap-anywhere">
                  {error}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <ApproveInstall
                  prepared={review}
                  current={existing}
                  disabled={disabled || !!incompatible}
                  run={install}
                  label={
                    installing ? "Installing…" : existing ? "Replace plugin" : "Install plugin"
                  }
                />

                <Button size="sm" variant="ghost" disabled={installing} onClick={onBack}>
                  Back
                </Button>
              </div>
            </>
          )}
        </div>
      </PluginReviewLayout>
    </div>
  );
}
