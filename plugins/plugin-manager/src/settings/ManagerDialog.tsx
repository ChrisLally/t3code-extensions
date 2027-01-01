import { SettingsIcon } from "lucide-react";
import { useState } from "react";

import { Badge } from "~/components/ui/badge";
import {
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogPopup,
  DialogHeader,
  DialogPanel,
} from "~/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { ManagerSettings } from "../settings/ManagerSettings";
import { PluginSourceText } from "../shared/PluginPackagePreview";
import { usePluginState } from "~/plugins/managerHost";

import type { ManagerInfo } from "~/plugins/managerSession";
import type { ReactNode } from "react";

export function ManagerDialog({
  manager,
  updateButton,
  onClose,
}: {
  manager: ManagerInfo;
  updateButton: ReactNode;
  onClose: () => void;
}) {
  const [detailTab, setDetailTab] = useState<"Overview" | "Settings">("Overview");
  const { catalog } = usePluginState();
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !manager.task) {
          manager.dismiss();
          onClose();
        }
      }}
    >
      <DialogPopup className={manager.review ? "sm:max-w-5xl" : "sm:max-w-3xl"}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <SettingsIcon aria-hidden className="size-5" />
            Plugin Manager
            {manager.builtIn && (
              <Badge size="sm" variant="outline">
                Built-in
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            {manager.description} Plugin Manager is required and always enabled.
          </DialogDescription>
        </DialogHeader>
        <DialogPanel className="space-y-4 text-sm">
          {!manager.review && (
            <ToggleGroup
              aria-label="Plugin Manager section"
              value={[detailTab]}
              onValueChange={([next]) => {
                if (next === "Overview" || next === "Settings") setDetailTab(next);
              }}
            >
              <ToggleGroupItem value="Overview">Overview</ToggleGroupItem>
              <ToggleGroupItem value="Settings" disabled={!!manager.task}>
                Settings
              </ToggleGroupItem>
            </ToggleGroup>
          )}
          {detailTab === "Settings" && catalog && !manager.review ? (
            <ManagerSettings installation={catalog.installation} />
          ) : (
            <>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                <dt className="text-muted-foreground">Version</dt>
                <dd>{manager.version}</dd>
                <dt className="text-muted-foreground">
                  {manager.builtIn ? "Update source" : "Source"}
                </dt>
                <dd className="min-w-0">
                  <PluginSourceText source={manager.source} />
                </dd>
              </dl>
              {manager.error && (
                <p role="alert" className="text-destructive">
                  {manager.error}
                </p>
              )}
              {manager.notice && <p role="status">{manager.notice}</p>}
              {manager.review}
              {!manager.review && (
                <div className="flex flex-wrap items-center gap-2">
                  {updateButton}
                  {manager.recovery}
                </div>
              )}
            </>
          )}
        </DialogPanel>
      </DialogPopup>
    </Dialog>
  );
}
