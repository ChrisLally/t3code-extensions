import { PluginSourceFiles } from "../shared/PluginPackagePreview";
import { type InspectablePackage } from "~/plugins/inspectablePackage";
import { type Prepared, type Snapshot } from "~/plugins/installSource";
import { pluginManagement } from "~/plugins/managerHost";

import type { Row as PluginRow } from "~/plugins/registry";

export function PluginSource({
  selected,
  clientSnapshot,
  pkg,
  editingSource,
  setEditingSource,
  checkingUpdate,
  startUpdateReview,
}: {
  selected: PluginRow;
  clientSnapshot: Snapshot | undefined;
  pkg: InspectablePackage;
  editingSource: boolean;
  setEditingSource: (editing: boolean) => void;
  checkingUpdate: string | null;
  startUpdateReview: (row: PluginRow, prepared: Prepared) => void;
}) {
  return (
    <PluginSourceFiles
      item={selected}
      snapshot={clientSnapshot}
      root={selected.id}
      files={pkg.files}
      editing={editingSource}
      onEditing={setEditingSource}
      onReview={
        clientSnapshot && !selected.pending && !checkingUpdate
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
