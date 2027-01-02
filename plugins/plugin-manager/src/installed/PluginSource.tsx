import type { ComponentProps } from "react";
import { Spinner } from "~/components/ui/spinner";
import type { Installed } from "~/plugins/catalog";
import type { Snapshot } from "~/plugins/installSource";
import { PluginSourceFiles } from "../shared/PluginPackagePreview";
import type { useInspectablePackage } from "./useInspectablePackage";

export function PluginSource({
  item,
  snapshot,
  inspectable,
  note,
  ...editor
}: {
  item: Pick<Installed, "id" | "repository" | "source">;
  snapshot: Snapshot | undefined;
  inspectable: ReturnType<typeof useInspectablePackage>;
  note?: string;
} & Pick<ComponentProps<typeof PluginSourceFiles>, "editing" | "onEditing" | "onReview">) {
  if (inspectable.loading)
    return (
      <div
        role="status"
        className="flex flex-1 items-center justify-center gap-2 text-muted-foreground"
      >
        <Spinner aria-hidden className="size-4" />
        Loading plugin files…
      </div>
    );
  if (inspectable.error)
    return (
      <p role="alert" className="text-destructive wrap-anywhere">
        {inspectable.error}
      </p>
    );
  if (!inspectable.pkg?.files.length)
    return <p className="text-muted-foreground">No source files are available for this plugin.</p>;
  return (
    <>
      {note && <p className="mb-3 text-xs text-muted-foreground">{note}</p>}
      <PluginSourceFiles
        item={item}
        snapshot={snapshot}
        root={item.id}
        files={inspectable.pkg.files}
        {...editor}
      />
    </>
  );
}
