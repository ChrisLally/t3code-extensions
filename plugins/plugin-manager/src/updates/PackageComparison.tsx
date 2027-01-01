import { Suspense, useState } from "react";
import { Spinner } from "~/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { preparedToPackage } from "~/plugins/inspectablePackage";
import type { Prepared, Snapshot } from "~/plugins/installSource";
import { PluginPackagePreview } from "../shared/PluginPackagePreview";
import PluginDiffView from "./PluginDiffView";

/** Compares a reviewed package with the copy in use. */
export function PackageComparison({
  current,
  currentFormat,
  next,
}: {
  current: Snapshot;
  currentFormat: "html" | undefined;
  next: Prepared;
}) {
  const [tab, setTab] = useState<"Changes" | "Preview">("Changes");
  return (
    <section aria-label="Plugin changes" className="flex min-h-0 flex-1 flex-col gap-3">
      <ToggleGroup
        aria-label="Review view"
        className="shrink-0"
        value={[tab]}
        onValueChange={([next]) => {
          if (next === "Changes" || next === "Preview") setTab(next);
        }}
      >
        <ToggleGroupItem value="Changes">Changes</ToggleGroupItem>
        <ToggleGroupItem value="Preview">Preview</ToggleGroupItem>
      </ToggleGroup>
      {tab === "Changes" ? (
        <Suspense
          fallback={
            <div className="flex flex-1 items-center justify-center gap-2 rounded-lg border text-muted-foreground">
              <Spinner className="size-4" />
              Preparing diff…
            </div>
          }
        >
          <PluginDiffView
            current={current}
            {...(currentFormat ? { currentFormat } : {})}
            next={next}
          />
        </Suspense>
      ) : (
        <PluginPackagePreview
          key={next.item.revision}
          item={next.item}
          pkg={preparedToPackage(next)}
          origin={next.snapshot.origin}
        />
      )}
    </section>
  );
}
