import { Spinner } from "~/components/ui/spinner";
import { type Prepared, type Snapshot } from "~/plugins/installSource";
import { pluginManagement } from "~/plugins/managerHost";
import type { Row as PluginRow } from "~/plugins/registry";
import { PluginSourceFiles } from "../shared/PluginPackagePreview";
import type { useInspectablePackage } from "./useInspectablePackage";

export function PluginSource({
  selected,
  clientSnapshot,
  inspectable,
  editingSource,
  setEditingSource,
  checkingUpdate,
  startUpdateReview,
}: {
  selected: PluginRow;
  clientSnapshot: Snapshot | undefined;
  inspectable: ReturnType<typeof useInspectablePackage>;
  editingSource: boolean;
  setEditingSource: (editing: boolean) => void;
  checkingUpdate: string | null;
  startUpdateReview: (row: PluginRow, prepared: Prepared) => void;
}) {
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
    <PluginSourceFiles
      item={selected}
      snapshot={clientSnapshot}
      root={selected.id}
      files={inspectable.pkg.files}
      editing={editingSource}
      onEditing={setEditingSource}
      onReview={
        clientSnapshot && !selected.development && !selected.pending && !checkingUpdate
          ? async (path, text) => {
              startUpdateReview(
                selected,
                await pluginManagement.proposeEdit(selected.id, selected.revision, path, text),
              );
            }
          : undefined
      }
    />
  );
}
