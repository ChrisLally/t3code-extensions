import {
  CodeIcon,
  LayoutGridIcon,
  SettingsIcon,
  PlusIcon,
  BlocksIcon,
  RefreshCwIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppRouteModalClose } from "~/components/AppRouteModal";

import {
  WorkspaceBreadcrumb,
  WorkspaceBreadcrumbItem,
  WorkspaceBreadcrumbSeparator,
  WorkspaceBreadcrumbText,
} from "~/components/WorkspaceBreadcrumb";
import { SettingsSection } from "~/components/settings/settingsLayout";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "~/components/ui/alert-dialog";
import { Button } from "~/components/ui/button";
import {
  useAvailableUpdates,
  usePluginUpdatesOff,
  checkedUpdate,
  checkInstalledUpdate,
} from "~/plugins/automaticUpdates";
import { Dialog, DialogDescription, DialogTitle } from "~/components/ui/dialog";
import { Switch } from "~/components/ui/switch";
import { toastManager } from "~/components/ui/toast";
import { Tooltip, TooltipTrigger, TooltipPopup } from "~/components/ui/tooltip";
import { DialogSidebar, DialogNavItem } from "~/plugins/DialogSidebar";
import { ToolDetailPopup } from "~/plugins/ToolDetailDialog";
import { InstalledList } from "./installed/InstalledList";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import { useDevelopmentReview } from "~/plugins/PluginDevelopment";
import { PluginLogo } from "./shared/PluginLogo";
import { InstallPluginDialog } from "./install/InstallPluginDialog";
import { type Prepared } from "~/plugins/installSource";
import { pluginCompatibilityError, pluginManagement, usePluginState } from "~/plugins/managerHost";

import type { ManagerInfo } from "~/plugins/managerSession";
import type { Row as PluginRow } from "~/plugins/registry";
import { UpdateReview } from "./updates/UpdateReview";
import { UpdateButton, PluginUpdateButton } from "./updates/UpdateButton";
import { ManagerDialog } from "./settings/ManagerDialog";
import { PluginDetails } from "./installed/PluginDetails";
import { EnableReview } from "./installed/EnableReview";
import { PluginSource } from "./installed/PluginSource";
import { PluginSettings } from "./installed/PluginSettings";
import { AgentTask } from "./installed/AgentTask";
import { useInspectablePackage } from "./installed/useInspectablePackage";

type Panel = "install" | "manager" | { id: string; confirmRevision?: string };
type DetailTab = "Overview" | "Source" | "Settings";

function canToggle(row: PluginRow) {
  return row.enabled || !pluginCompatibilityError(row);
}

export default function PluginsPanel({ manager }: { manager: ManagerInfo }) {
  const { updates, failures, managerNotice } = useAvailableUpdates();
  const updatesOff = usePluginUpdatesOff();
  const { rows, busy, catalog, error, rejected } = usePluginState();
  const [removal, setRemoval] = useState<{
    id: string;
    name: string;
    current: PluginRow | undefined;
    savesData?: boolean;
  } | null>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const selected =
    panel && typeof panel === "object" ? rows.find((row) => row.id === panel.id) : undefined;
  const confirming =
    selected &&
    !selected.enabled &&
    typeof panel === "object" &&
    panel?.confirmRevision === selected.revision;
  const [editingSource, setEditingSource] = useState(false);
  const [detailTab, setDetailTab] = useState<DetailTab>("Overview");
  const [pendingUpdate, setPendingUpdate] = useState<(Prepared & { baseRevision: string }) | null>(
    null,
  );
  const [checkingUpdate, setCheckingUpdate] = useState<string | null>(null);
  const updateController = useRef<AbortController | null>(null);

  const resetUpdateState = () => {
    updateController.current?.abort();
    setCheckingUpdate(null);
    setPendingUpdate(null);
  };

  const show = (next: Panel | null) => {
    setFailure("");
    setTask("");
    setDetailTab("Overview");
    resetUpdateState();
    setPanel(next);
  };
  const [failure, setFailure] = useState("");
  const [task, setTask] = useState("");
  const [saving, setSaving] = useState(false);
  const inspectable = useInspectablePackage(selected);
  const clientSnapshot = selected?.clientInstalled
    ? pluginManagement.installedCopy(selected.id)
    : undefined;

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- cancel in-flight update checks if the panel unmounts
  useEffect(() => () => updateController.current?.abort(), []);

  const run = async (action: () => Promise<unknown>) => {
    setSaving(true);
    setFailure("");
    try {
      await action();
    } catch (e) {
      setFailure(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  };
  const disabled = busy || saving || checkingUpdate !== null;
  const requestRemoval = (id: string, name: string, savesData = false) => {
    setFailure("");
    setRemoval({ id, name, savesData, current: rows.find((row) => row.id === id) });
  };
  const confirmRemoval = async () => {
    if (!removal || disabled) return;
    await run(async () => {
      await pluginManagement.remove(removal.id, removal.current);
      toastManager.add({ type: "success", title: `Uninstalled ${removal.name}` });
      setRemoval(null);
      show(null);
    });
  };
  const requestToggle = (row: PluginRow) => {
    if (!row.enabled) {
      show({ id: row.id, confirmRevision: row.revision });
    } else {
      void run(() => pluginManagement.toggle(row));
    }
  };
  const renderSwitch = (row: PluginRow) => (
    <Switch
      aria-label={displayName(row) + " plugin"}
      checked={row.enabled}
      disabled={disabled || editingSource || !canToggle(row)}
      onCheckedChange={() => requestToggle(row)}
    />
  );
  const startUpdateReview = (row: PluginRow, prepared: Prepared) => {
    if (!panel) setPanel({ id: row.id });
    setFailure("");
    setPendingUpdate({ ...prepared, baseRevision: row.revision });
  };

  useDevelopmentReview(
    panel === "manager" ||
      editingSource ||
      pendingUpdate ||
      checkingUpdate ||
      saving ||
      removal ||
      task ||
      confirming
      ? (selected?.id ?? checkingUpdate ?? "*")
      : null,
    (row, next) => {
      show({ id: row.id });
      startUpdateReview(row, next);
    },
    () => {
      toastManager.add({
        type: "error",
        title: "Finish your current changes and check for updates again.",
      });
    },
  );

  const checkForUpdates = async (row: PluginRow, files?: File[]) => {
    if (disabled || editingSource) return;
    updateController.current?.abort();
    const controller = new AbortController();
    updateController.current = controller;
    setCheckingUpdate(row.id);
    setFailure("");
    try {
      const next = await checkInstalledUpdate(row.id, row.revision, controller.signal, files);
      if (controller.signal.aborted) return;
      if (!next) {
        toastManager.add({ type: "success", title: `${displayName(row)} is up to date` });
      } else {
        startUpdateReview(row, next);
      }
    } catch (cause) {
      if (!controller.signal.aborted)
        setFailure(
          displayName(row) + ": " + (cause instanceof Error ? cause.message : String(cause)),
        );
    } finally {
      if (updateController.current === controller) setCheckingUpdate(null);
    }
  };

  const renderActions = (row: PluginRow, compact: boolean) => (
    <div className="flex shrink-0 items-center gap-2">
      <PluginUpdateButton
        row={row}
        compact={compact}
        disabled={disabled || editingSource || updatesOff}
        checking={checkingUpdate === row.id}
        onCheck={(files) => void checkForUpdates(row, files)}
      />
      {renderSwitch(row)}
    </div>
  );

  const managerUpdate = (compact: boolean) =>
    !manager.staged &&
    !manager.review && (
      <UpdateButton
        name="Plugin Manager"
        compact={compact}
        disabled={!!manager.task || disabled || updatesOff}
        checking={manager.task === "checking"}
        label={manager.task === "checking" ? "Checking…" : "Check for updates"}
        onClick={() => {
          if (compact) show("manager");
          manager.check();
        }}
      />
    );

  const applyPendingUpdate = async (commit: () => Promise<void>) => {
    if (!pendingUpdate || !selected) return;
    await run(async () => {
      await commit();
      toastManager.add({ type: "success", title: `Updated ${displayName(selected)}` });
      resetUpdateState();
    });
  };

  const hasSourceFiles = Boolean(inspectable.pkg?.files.length);
  const activeDetailTab: DetailTab =
    detailTab === "Source" && !hasSourceFiles ? "Overview" : detailTab;
  const managing = selected && !confirming && !task && !pendingUpdate;

  return (
    <>
      <SettingsSection
        id="frontend-plugins"
        title="Installed plugins"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    size="icon-sm"
                    variant="outline"
                    aria-label="Refresh plugins"
                    disabled={disabled}
                    onClick={() => void run(() => pluginManagement.refresh())}
                  />
                }
              >
                <RefreshCwIcon
                  aria-hidden
                  className={busy ? "motion-safe:animate-spin" : undefined}
                />
              </TooltipTrigger>
              <TooltipPopup side="top">Refresh plugins</TooltipPopup>
            </Tooltip>
            <Button size="sm" onClick={() => show("install")}>
              <PlusIcon aria-hidden />
              Install plugin
            </Button>
          </div>
        }
      >
        {(error || (!panel && !removal && failure)) && (
          <p className="px-4 py-2 text-sm text-destructive" role="alert">
            {error || failure}
          </p>
        )}
        {!!rejected?.length && (
          <p className="px-4 py-2 text-sm">
            Use Install plugin to review a new copy with the same ID. You can replace a stored copy
            without uninstalling it first.
          </p>
        )}
        {rejected?.map((id) => (
          <div key={id} className="px-4 py-2">
            <Button
              size="sm"
              variant="destructive-outline"
              disabled={disabled}
              onClick={() => requestRemoval(id, id)}
            >
              Uninstall stored copy of {id}
            </Button>
          </div>
        ))}
        {managerNotice && !manager.staged && (
          <p className="px-4 py-2 text-xs text-muted-foreground" role="status">
            Plugin Manager: {managerNotice}
          </p>
        )}
        {failures.map((reason) => (
          <p key={reason} className="px-4 py-2 text-xs text-destructive" role="alert">
            {reason}
          </p>
        ))}
        <InstalledList
          updates={updates}
          manager={{
            version: manager.version,
            description: manager.description,
            builtIn: manager.builtIn,
            staged: manager.staged,
            open: () => {
              show("manager");
              if (
                !manager.staged &&
                !manager.task &&
                updates.some((o) => o.id === "plugin-manager")
              )
                manager.reviewChecked();
            },
            actions: managerUpdate(true),
          }}
          rows={rows}
          open={(id) => {
            show({ id });
            const row = rows.find((r) => r.id === id);
            if (!row || !updates.some((o) => o.id === id)) return;
            const next = checkedUpdate(id, row.revision);
            if (next) startUpdateReview(row, next);
          }}
          renderLogo={(row) => <PluginLogo row={row} />}
          renderActions={(row) => renderActions(row, true)}
        />
      </SettingsSection>
      {rows.some((r) => r.pending) && (
        <Button className="self-start" onClick={() => window.location.reload()}>
          Reload frontend
        </Button>
      )}

      {panel === "manager" && (
        <ManagerDialog
          manager={manager}
          updateButton={managerUpdate(false)}
          onClose={() => show(null)}
        />
      )}

      {panel === "install" && <InstallPluginDialog onClose={() => show(null)} />}

      <Dialog
        open={Boolean(panel && typeof panel === "object")}
        onOpenChange={(value) => {
          if (!value && !saving && !editingSource) show(null);
        }}
      >
        <ToolDetailPopup>
          <div className="flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row">
            {managing && (
              <DialogSidebar
                title="Plugin"
                icon={<BlocksIcon aria-hidden className="size-5 shrink-0" />}
                description={selected.description ?? "Inspect and configure this frontend plugin."}
              >
                <nav
                  inert={editingSource}
                  aria-label="Plugin section"
                  className="flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap"
                >
                  <DialogNavItem
                    active={activeDetailTab === "Overview"}
                    icon={<LayoutGridIcon aria-hidden />}
                    label="Overview"
                    onSelect={() => setDetailTab("Overview")}
                  />
                  {hasSourceFiles && (
                    <DialogNavItem
                      active={activeDetailTab === "Source"}
                      icon={<CodeIcon aria-hidden />}
                      label="Source"
                      onSelect={() => setDetailTab("Source")}
                    />
                  )}
                  <DialogNavItem
                    active={activeDetailTab === "Settings"}
                    icon={<SettingsIcon aria-hidden />}
                    label="Settings"
                    onSelect={() => setDetailTab("Settings")}
                  />
                </nav>
              </DialogSidebar>
            )}
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <header className="flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b ps-4 pe-2">
                {!managing && (
                  <>
                    <DialogTitle className="sr-only">
                      {selected
                        ? pendingUpdate
                          ? `Update ${displayName(selected)}`
                          : confirming
                            ? `Enable ${displayName(selected)}?`
                            : displayName(selected)
                        : "Plugin unavailable"}
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                      {selected?.description ?? "Inspect and configure this frontend plugin."}
                    </DialogDescription>
                  </>
                )}
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  {selected ? (
                    <PluginLogo row={selected} />
                  ) : (
                    <BlocksIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                  )}
                  <WorkspaceBreadcrumb ariaLabel="Plugin breadcrumb" className="min-w-0 flex-1">
                    <WorkspaceBreadcrumbItem current={!pendingUpdate && !managing}>
                      {pendingUpdate && selected ? (
                        <button
                          type="button"
                          className="cursor-pointer hover:text-foreground hover:underline"
                          disabled={saving}
                          onClick={resetUpdateState}
                        >
                          {displayName(selected)}
                        </button>
                      ) : (
                        <WorkspaceBreadcrumbText>
                          {selected
                            ? confirming
                              ? `Enable ${displayName(selected)}?`
                              : displayName(selected)
                            : "Unavailable"}
                        </WorkspaceBreadcrumbText>
                      )}
                    </WorkspaceBreadcrumbItem>
                    {managing && (
                      <>
                        <WorkspaceBreadcrumbSeparator />
                        <WorkspaceBreadcrumbItem current>{activeDetailTab}</WorkspaceBreadcrumbItem>
                      </>
                    )}
                    {pendingUpdate && (
                      <>
                        <WorkspaceBreadcrumbSeparator />
                        <WorkspaceBreadcrumbItem current>
                          <WorkspaceBreadcrumbText>Update</WorkspaceBreadcrumbText>
                        </WorkspaceBreadcrumbItem>
                      </>
                    )}
                  </WorkspaceBreadcrumb>
                </div>
                {managing && renderActions(selected, false)}
                <div className="flex h-11 shrink-0 items-center">
                  {!saving && !editingSource && <AppRouteModalClose />}
                </div>
              </header>

              <div
                key={activeDetailTab}
                className="scrollbar-gutter-both flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-5 md:px-8 md:py-6"
              >
                {!removal && (failure || error) && (
                  <p role="alert" className="mb-4 text-destructive">
                    {failure || error}
                  </p>
                )}

                {task ? (
                  <AgentTask
                    task={task}
                    clientSnapshot={clientSnapshot}
                    disabled={disabled}
                    saving={saving}
                    run={run}
                    onClose={() => show(null)}
                    onBack={() => {
                      setTask("");
                      setFailure("");
                    }}
                  />
                ) : !selected ? (
                  <p className="text-muted-foreground">
                    Refresh the list to check installed plugins.
                  </p>
                ) : pendingUpdate && clientSnapshot ? (
                  <UpdateReview
                    key={pendingUpdate.item.revision}
                    selected={selected}
                    pendingUpdate={pendingUpdate}
                    clientSnapshot={clientSnapshot}
                    disabled={disabled || updatesOff}
                    saving={saving}
                    applyPendingUpdate={applyPendingUpdate}
                    resetUpdateState={resetUpdateState}
                  />
                ) : confirming ? (
                  <EnableReview
                    selected={selected}
                    clientSnapshot={clientSnapshot}
                    inspectable={inspectable}
                    disabled={disabled}
                    saving={saving}
                    run={run}
                    onClose={() => show(null)}
                  />
                ) : activeDetailTab === "Source" && inspectable.pkg ? (
                  <PluginSource
                    selected={selected}
                    clientSnapshot={clientSnapshot}
                    pkg={inspectable.pkg}
                    editingSource={editingSource}
                    setEditingSource={setEditingSource}
                    checkingUpdate={checkingUpdate}
                    startUpdateReview={startUpdateReview}
                  />
                ) : activeDetailTab === "Overview" ? (
                  <PluginDetails
                    selected={selected}
                    clientSnapshot={clientSnapshot}
                    inspectable={inspectable}
                    disabled={disabled}
                  />
                ) : (
                  <PluginSettings
                    selected={selected}
                    clientSnapshot={clientSnapshot}
                    disabled={disabled}
                    run={run}
                    requestRemoval={requestRemoval}
                    setTask={setTask}
                  />
                )}
              </div>
            </div>
          </div>
        </ToolDetailPopup>
      </Dialog>
      <AlertDialog
        open={removal !== null}
        onOpenChange={(open) => {
          if (!open && !saving) {
            setRemoval(null);
            setFailure("");
          }
        }}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Uninstall {removal?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              This deletes the stored copy of {removal?.name} from this client and clears its
              approval. The original source files stay intact.
              {removal?.savesData &&
                " Data it saved on this device also stays. Check its README first if you want to remove that data."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {failure && (
            <p role="alert" className="px-6 text-xs text-destructive">
              {failure}
            </p>
          )}
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" disabled={saving} />}>
              Cancel
            </AlertDialogClose>
            <Button variant="destructive" disabled={disabled} onClick={() => void confirmRemoval()}>
              {saving ? "Uninstalling…" : "Uninstall"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
