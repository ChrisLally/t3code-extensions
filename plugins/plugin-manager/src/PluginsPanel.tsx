import { PluginBoundary } from "~/plugins/PluginBoundary";
import { ownerChange } from "~/plugins/installSource";
import {
  ChevronRightIcon,
  CodeIcon,
  FolderOpenIcon,
  LayoutGridIcon,
  SettingsIcon,
  PlusIcon,
  BlocksIcon,
  RefreshCwIcon,
} from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import { AppRouteModalClose } from "~/components/AppRouteModal";
import { SettingsGroup } from "~/components/settings/SettingsGroup";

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
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  useAvailableUpdates,
  usePluginUpdatesOff,
  checkedUpdate,
  clearPluginUpdate,
} from "~/plugins/automaticUpdates";
import { IncludeInUpdates, ApproveInstall, ApproveEnable } from "~/plugins/managerHost";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "~/components/ui/collapsible";
import {
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogPopup,
  DialogHeader,
  DialogPanel,
} from "~/components/ui/dialog";
import { Spinner } from "~/components/ui/spinner";
import { Switch } from "~/components/ui/switch";
import { toastManager } from "~/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { useNewThreadHandler } from "~/hooks/useHandleNewThread";
import { useProjects } from "~/state/entities";
import { useEnvironmentConnectedWithConfig } from "~/state/environments";
import { Tooltip, TooltipTrigger, TooltipPopup } from "~/components/ui/tooltip";
import { DialogSidebar, DialogNavItem } from "~/plugins/DialogSidebar";
import { ToolDetailPopup } from "~/plugins/ToolDetailDialog";
import { checkoutProject } from "~/plugins/checkout";
import { ManagerSettings } from "./PluginSources";
import { InstalledList, status } from "./InstalledList";
import { PluginAppearanceRows } from "./PluginAppearanceRows";
import { pluginViews } from "~/plugins/views";
import { PluginSurfaceRows } from "./PluginSurfaceRows";
import {
  PluginOverview,
  PluginPackagePreview,
  PluginReviewLayout,
  PluginSourceFiles,
  PluginSourceText,
} from "./PluginPackagePreview";
import { listUses, pluginDisplayName as displayName } from "~/plugins/catalog";
import { preparedToPackage, type InspectablePackage } from "~/plugins/inspectablePackage";
import { DevelopmentSetting } from "./DevelopmentSetting";
import { useDevelopmentReview } from "~/plugins/PluginDevelopment";
import { PluginLogo } from "./PluginLogo";
import { PluginUses } from "./PluginUses";
import { InstallPluginDialog } from "./InstallPlugin";
import {
  clientEditSource,
  environmentDirectory,
  checkPluginUpdate,
  type Prepared,
  type Snapshot,
} from "~/plugins/installSource";
import {
  workspaceRelativeFilePath,
  useLocalEnvironmentId,
  pluginCompatibilityError,
  pluginManagement,
  runningPlugin,
  usePlugins,
  usePluginState,
} from "~/plugins/managerHost";

import PluginDiffView from "./PluginDiffView";

import type { ManagerInfo } from "~/plugins/managerSession";

type Panel = "install" | "manager" | { id: string; confirmRevision?: string };
type PluginRow = ReturnType<typeof usePluginState>["rows"][number];
type DetailTab = "Overview" | "Source" | "Settings";
type UpdateViewTab = "Changes" | "Preview";

function canToggle(row: PluginRow) {
  return row.enabled || !pluginCompatibilityError(row);
}

function formatOrigin(snapshot: Snapshot | undefined) {
  const origin = snapshot?.origin;
  if (!origin) return null;
  if (origin.kind === "environment") return origin.label + " · " + environmentDirectory(origin);
  if (origin.kind === "github")
    return "Original URL · " + origin.url + (origin.entry ? " (" + origin.entry + ")" : "");
  return `Local folder · ${origin.name}`;
}

function useInspectablePackage(row: PluginRow | undefined) {
  const [loaded, setLoaded] = useState<{
    key: string;
    pkg: InspectablePackage | null;
    error?: string;
  }>();
  const key = row ? `${row.id}:${row.revision}:${row.clientInstalled ? "client" : "checkout"}` : "";

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- loads read-only plugin source files when a plugin dialog opens
  useEffect(() => {
    if (!row) return;
    let active = true;
    void pluginManagement
      .read(row.id)
      .then((pkg) => {
        if (active) setLoaded({ key, pkg });
      })
      .catch((cause) => {
        if (active) {
          setLoaded({
            key,
            pkg: null,
            error: cause instanceof Error ? cause.message : String(cause),
          });
        }
      });
    return () => {
      active = false;
    };
  }, [key, row]);

  if (!row) return { loading: false, pkg: null, error: undefined };
  if (loaded?.key !== key) return { loading: true, pkg: null, error: undefined };
  return { loading: false, pkg: loaded.pkg, error: loaded.error };
}

function UpdateButton({
  name,
  disabled,
  compact,
  checking,
  label,
  hint = label,
  Icon = RefreshCwIcon,
  onClick,
}: {
  name: string;
  disabled: boolean;
  compact: boolean;
  checking: boolean;
  label: string;
  hint?: string;
  Icon?: typeof RefreshCwIcon;
  onClick: () => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger render={<span className="inline-flex" />}>
        <Button
          size={compact ? "icon-sm" : "sm"}
          variant={compact ? "ghost" : "outline"}
          aria-label={hint + " · " + name}
          disabled={disabled}
          onClick={onClick}
        >
          <Icon aria-hidden className={checking ? "motion-safe:animate-spin" : undefined} />
          {!compact && <span className="hidden sm:inline">{label}</span>}
        </Button>
      </TooltipTrigger>
      <TooltipPopup side="top">{hint}</TooltipPopup>
    </Tooltip>
  );
}

function PluginUpdateButton({
  row,
  disabled,
  checking,
  compact,
  onCheck,
}: {
  row: PluginRow;
  disabled: boolean;
  checking: boolean;
  compact: boolean;
  onCheck: (files?: File[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const origin = row.clientInstalled ? pluginManagement.installedCopy(row.id)?.origin : undefined;
  const remote = origin?.kind === "environment" ? origin : null;
  const connected = useEnvironmentConnectedWithConfig(remote?.environmentId ?? null);
  if (!origin) return null;
  const folder = origin.kind === "folder";
  const label = checking ? "Checking…" : folder ? "Update from folder…" : "Check for updates";
  const offline = remote && !connected;
  const hint = offline ? `Reconnect to ${remote.label} to check for updates` : label;
  const Icon = folder && !checking ? FolderOpenIcon : RefreshCwIcon;
  return (
    <>
      <UpdateButton
        name={displayName(row)}
        disabled={disabled || !!offline}
        compact={compact}
        checking={checking}
        label={label}
        hint={hint}
        Icon={Icon}
        onClick={() => (folder ? input.current?.click() : onCheck())}
      />
      {folder && (
        <input
          type="file"
          hidden
          multiple
          ref={input}
          {...{ webkitdirectory: "" }}
          onChange={(event) => {
            const files = Array.from(event.currentTarget.files ?? []);
            event.currentTarget.value = "";
            if (files.length) onCheck(files);
          }}
        />
      )}
    </>
  );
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
  const plugins = usePlugins();
  const active = selected && runningPlugin(selected, plugins);
  const SettingsPanel = active?.SettingsPanel;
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
  const [updateTab, setUpdateTab] = useState<UpdateViewTab>("Changes");
  const incompatibleUpdate = pendingUpdate && pluginCompatibilityError(pendingUpdate.item);
  const [checkingUpdate, setCheckingUpdate] = useState<string | null>(null);
  const updateController = useRef<AbortController | null>(null);

  const resetUpdateState = () => {
    updateController.current?.abort();
    setCheckingUpdate(null);
    setPendingUpdate(null);
    setUpdateTab("Changes");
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
  const local = useLocalEnvironmentId();
  const connected = useEnvironmentConnectedWithConfig(local);
  const projects = useProjects();
  const registered = projects.some(
    (p) => p.environmentId === local && p.workspaceRoot === catalog?.root,
  );
  const open = useNewThreadHandler();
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
  const prepare = (action: string) =>
    setTask(
      `In this T3 frontend checkout, follow AGENTS.md for plugins. ${action} Inspect local changes first. Preserve edits, do not activate code, and report the resulting revision for review.`,
    );

  const startUpdateReview = (row: PluginRow, prepared: Prepared) => {
    if (!panel) setPanel({ id: row.id });
    setFailure("");
    setUpdateTab("Changes");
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
    const snapshot = pluginManagement.installedCopy(row.id);
    if (!snapshot || disabled || editingSource) return;
    updateController.current?.abort();
    const controller = new AbortController();
    updateController.current = controller;
    setCheckingUpdate(row.id);
    setFailure("");
    try {
      const check = await checkPluginUpdate(row, snapshot, controller.signal, files);
      if (controller.signal.aborted) return;
      clearPluginUpdate(row.id);
      if (check.status === "up-to-date") {
        toastManager.add({ type: "success", title: `${displayName(row)} is up to date` });
      } else {
        startUpdateReview(row, check.prepared);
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
  const origin = clientSnapshot?.origin;
  const remote = origin?.kind === "environment" ? origin : null;
  const remoteConnected = useEnvironmentConnectedWithConfig(remote?.environmentId ?? null);
  const remoteProject =
    remote &&
    projects
      .filter(
        (p) =>
          p.environmentId === remote.environmentId &&
          workspaceRelativeFilePath(environmentDirectory(remote), p.workspaceRoot) !== null,
      )
      .sort((a, b) => b.workspaceRoot.length - a.workspaceRoot.length)[0];
  const transfer = ownerChange(clientSnapshot?.origin, pendingUpdate?.snapshot.origin);
  const connectChanged =
    pendingUpdate && selected
      ? JSON.stringify(selected.connect ?? []) !== JSON.stringify(pendingUpdate.item.connect ?? [])
      : false;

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
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open && !manager.task) {
              manager.dismiss();
              show(null);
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
                      {managerUpdate(false)}
                      {manager.recovery}
                    </div>
                  )}
                </>
              )}
            </DialogPanel>
          </DialogPopup>
        </Dialog>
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
                  <div className="mx-auto w-full max-w-2xl space-y-4">
                    <p className="text-xs text-muted-foreground">
                      {remote
                        ? "Review the draft before sending. Check for updates after the agent finishes."
                        : "Review the task before sending it. Refresh plugins after the agent finishes."}
                    </p>
                    <div className="space-y-3 rounded-xl border p-4">
                      <p className="wrap-anywhere">{task}</p>
                      <p className="break-all text-xs text-muted-foreground">
                        {remote
                          ? remote.label + " · " + environmentDirectory(remote)
                          : connected
                            ? catalog?.root
                            : "Local environment unavailable. Copy this task to the agent on the desktop."}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          disabled={
                            disabled ||
                            (remote ? !remoteConnected || !remoteProject : !catalog || !connected)
                          }
                          onClick={() =>
                            void run(async () => {
                              if (!catalog) return;
                              const project = remote
                                ? remoteProject && {
                                    environmentId: remote.environmentId,
                                    projectId: remoteProject.id,
                                  }
                                : await checkoutProject(catalog, !registered);
                              if (!project)
                                throw Error("Open the source folder as a T3 project first.");
                              if (
                                !(await open(project, {
                                  prompt: task,
                                  envMode: "local",
                                  branch: null,
                                  worktreePath: null,
                                  startFromOrigin: false,
                                }))
                              )
                                throw Error("Unable to open the project draft.");
                              show(null);
                            })
                          }
                        >
                          {remote || registered
                            ? "Open agent draft"
                            : "Add local project and open draft"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => void run(() => navigator.clipboard.writeText(task))}
                        >
                          Copy task
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={saving}
                          onClick={() => {
                            setTask("");
                            setFailure("");
                          }}
                        >
                          Back
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : !selected ? (
                  <p className="text-muted-foreground">
                    Refresh the list to check installed plugins.
                  </p>
                ) : pendingUpdate && clientSnapshot ? (
                  <PluginReviewLayout
                    preview={
                      <section
                        aria-label="Plugin update review"
                        className="flex min-h-0 flex-1 flex-col gap-3"
                      >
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
                        <dd className="break-all font-mono">
                          {pendingUpdate.item.revision.slice(0, 12)}
                        </dd>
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
                        <p role="alert">
                          {transfer} Review the new owner before trusting this update.
                        </p>
                      )}
                      {connectChanged && (
                        <p
                          role="alert"
                          className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs text-warning-foreground"
                        >
                          Requested API origins changed from{" "}
                          {selected.connect?.join(", ") || "None (offline)"} to{" "}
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
                          disabled={disabled || updatesOff || !!incompatibleUpdate}
                          run={applyPendingUpdate}
                          label={saving ? "Updating…" : "Apply update"}
                        />

                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={saving}
                          onClick={resetUpdateState}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </PluginReviewLayout>
                ) : confirming ? (
                  <PluginReviewLayout
                    preview={
                      inspectable.loading ? (
                        <div className="flex flex-1 items-center justify-center gap-2 rounded-lg border text-muted-foreground">
                          <Spinner className="size-4" />
                          Loading plugin files…
                        </div>
                      ) : inspectable.pkg ? (
                        <PluginPackagePreview
                          item={selected}
                          pkg={inspectable.pkg}
                          origin={origin}
                        />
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
                          {selected.source ? (
                            <PluginSourceText source={selected.source} />
                          ) : (
                            "Local build"
                          )}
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
                            <dd className="break-all">
                              {selected.connect?.join(", ") || "None (offline)"}
                            </dd>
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
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={saving}
                          onClick={() => show(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </PluginReviewLayout>
                ) : activeDetailTab === "Source" && inspectable.pkg ? (
                  <PluginSourceFiles
                    item={selected}
                    snapshot={clientSnapshot}
                    root={selected.id}
                    files={inspectable.pkg.files}
                    editing={editingSource}
                    onEditing={setEditingSource}
                    onReview={
                      clientSnapshot && !selected.pending && !checkingUpdate
                        ? async (path, text) => {
                            startUpdateReview(
                              selected,
                              await pluginManagement.proposeEdit(
                                selected.id,
                                selected.revision,
                                path,
                                text,
                              ),
                            );
                          }
                        : undefined
                    }
                  />
                ) : activeDetailTab === "Overview" ? (
                  <div className="mx-auto w-full max-w-3xl space-y-6">
                    <PluginOverview item={selected} pkg={inspectable.pkg} origin={origin}>
                      <PluginUses item={selected} />
                    </PluginOverview>
                    {inspectable.loading && (
                      <p role="status" className="text-sm text-muted-foreground">
                        Loading plugin details…
                      </p>
                    )}
                    {inspectable.error && (
                      <p role="alert" className="text-destructive">
                        {inspectable.error}
                      </p>
                    )}
                    {selected.failures && (
                      <div className="text-sm text-warning" role="status">
                        <p>Failed during this session: {selected.failures.join(", ")}.</p>
                        <p>Reload the frontend to retry, or disable the plugin.</p>
                      </div>
                    )}
                    {selected.error && (
                      <p
                        role="alert"
                        className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-destructive"
                      >
                        {selected.error}
                      </p>
                    )}

                    {selected.pending && (
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 p-3">
                        <p className="text-xs text-muted-foreground">
                          Reload the frontend to apply this plugin change.
                        </p>
                        <Button
                          size="sm"
                          disabled={disabled}
                          onClick={() => window.location.reload()}
                        >
                          Reload frontend
                        </Button>
                      </div>
                    )}

                    {selected.format === "html" && (
                      <div className="space-y-1.5 rounded-lg border bg-muted/20 p-4 text-sm">
                        <p className="font-medium">HTML view</p>
                        <p className="text-xs text-muted-foreground">
                          Open it from the right panel menu or add a sidebar shortcut in this
                          plugin’s settings.
                        </p>
                        <p className="break-all text-xs text-muted-foreground">
                          Requested API origins: {selected.connect?.join(", ") || "None (offline)"}
                        </p>
                      </div>
                    )}
                    <Collapsible
                      key={`details-${selected.id}-${Boolean(selected.error || selected.pending)}`}
                      defaultOpen={Boolean(selected.error || selected.pending)}
                      render={<SettingsGroup divided={false} className="overflow-hidden" />}
                    >
                      <CollapsibleTrigger className="group/details flex min-h-11 w-full items-center gap-2 px-4 py-3 text-left text-sm font-medium outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:transition-none">
                        <ChevronRightIcon
                          aria-hidden
                          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-aria-expanded/details:rotate-90 motion-reduce:transition-none"
                        />
                        Installation details
                      </CollapsibleTrigger>
                      <CollapsiblePanel>
                        <dl className="grid border-t border-border/50 p-4 grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-sm [&_dt]:text-muted-foreground">
                          <dt>ID</dt>
                          <dd className="break-all font-mono text-xs">{selected.id}</dd>
                          <dt>Status</dt>
                          <dd>{status(selected)}</dd>
                          {selected.version && (
                            <>
                              <dt>Version</dt>
                              <dd>{selected.version}</dd>
                            </>
                          )}
                          <dt>Minimum frontend</dt>
                          <dd>{selected.minFrontendVersion}</dd>
                          <dt>Format</dt>
                          <dd>{selected.format === "html" ? "HTML view" : "JavaScript"}</dd>
                          <dt>Source</dt>
                          <dd className="break-all">
                            {selected.source ? (
                              <PluginSourceText source={selected.source} />
                            ) : (
                              "Local build"
                            )}
                          </dd>
                          {selected.repository && selected.repository !== selected.source && (
                            <>
                              <dt>Repository</dt>
                              <dd className="break-all">
                                <PluginSourceText source={selected.repository} />
                              </dd>
                            </>
                          )}
                          {formatOrigin(clientSnapshot) && (
                            <>
                              <dt>Update source</dt>
                              <dd className="break-all">{formatOrigin(clientSnapshot)}</dd>
                            </>
                          )}
                          <dt>Installed revision</dt>
                          <dd className="break-all font-mono text-xs">{selected.revision}</dd>
                          {selected.running &&
                            selected.running !== "source" &&
                            selected.running !== selected.revision && (
                              <>
                                <dt>Running</dt>
                                <dd className="break-all font-mono text-xs">{selected.running}</dd>
                              </>
                            )}
                        </dl>
                      </CollapsiblePanel>
                    </Collapsible>
                  </div>
                ) : (
                  <div className="mx-auto w-full max-w-3xl space-y-4">
                    {active && (
                      <PluginBoundary
                        pluginId={selected.id}
                        part="Plugin settings"
                        key={`settings-${active.id}`}
                        fallback={<p role="alert">Could not load plugin settings.</p>}
                      >
                        <Suspense fallback={<p role="status">Loading settings…</p>}>
                          {SettingsPanel && (
                            <section className="space-y-3 rounded-lg border p-4">
                              <h3 className="text-sm font-medium">Preferences</h3>
                              <SettingsPanel />
                            </section>
                          )}
                          {Boolean(pluginViews(active).length) && (
                            <section className="space-y-3 rounded-lg border p-4">
                              <h3 className="text-sm font-medium">Views</h3>
                              <p className="text-xs text-muted-foreground">
                                Choose how to access each view.
                              </p>
                              <PluginSurfaceRows plugin={active} />
                            </section>
                          )}
                          {Boolean(active.contribute?.appearanceToggles?.length) && (
                            <section className="space-y-3 rounded-lg border p-4">
                              <h3 className="text-sm font-medium">Appearance</h3>
                              <PluginAppearanceRows plugin={active} />
                            </section>
                          )}
                        </Suspense>
                      </PluginBoundary>
                    )}

                    {selected.clientInstalled &&
                      origin &&
                      origin.kind !== "folder" &&
                      !selected.development &&
                      clientSnapshot?.source !== clientEditSource && (
                        <IncludeInUpdates row={selected} disabled={disabled} run={run} />
                      )}
                    {remote && clientSnapshot?.source !== clientEditSource && (
                      <DevelopmentSetting
                        key={selected.id}
                        row={selected}
                        origin={remote}
                        connected={remoteConnected}
                        disabled={disabled}
                        run={run}
                      />
                    )}
                    {selected.clientInstalled && clientSnapshot && (
                      <div className="space-y-3 border-t border-border/50 pt-4">
                        {!origin && (
                          <p className="text-xs text-muted-foreground">
                            Reinstall once from Install plugin to record its update source and
                            enable update checks here.
                          </p>
                        )}
                        <Button
                          size="sm"
                          variant="destructive-outline"
                          disabled={disabled}
                          onClick={() =>
                            requestRemoval(
                              selected.id,
                              displayName(selected),
                              listUses(selected)?.includes("saves-on-device"),
                            )
                          }
                        >
                          Uninstall plugin
                        </Button>
                      </div>
                    )}

                    {remote && (
                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={disabled}
                          onClick={() =>
                            setTask(
                              "Customize the " +
                                selected.id +
                                " plugin in " +
                                JSON.stringify(environmentDirectory(remote)) +
                                " on " +
                                remote.label +
                                ". Inspect the existing files and ask what changes I want. Preserve local edits, rebuild if needed and leave installation to me.",
                            )
                          }
                        >
                          Customize with agent…
                        </Button>
                        {!remoteConnected ? (
                          <p>Reconnect to the source environment to update or open a draft.</p>
                        ) : (
                          !remoteProject && (
                            <p>
                              Open the source folder as a T3 project to start a draft, or copy the
                              task.
                            </p>
                          )
                        )}
                      </div>
                    )}
                    {!selected.clientInstalled && (
                      <div className="space-y-2 border-t border-border/50 pt-4">
                        <h3 className="font-medium">Manage with an agent</h3>
                        <div className="flex flex-wrap gap-2">
                          {["Customize", "Update", "Uninstall"].map((action) => (
                            <Button
                              key={action}
                              variant={action === "Uninstall" ? "destructive-outline" : "outline"}
                              size="sm"
                              disabled={disabled}
                              onClick={() => prepare(action + " the " + selected.id + " plugin.")}
                            >
                              {action}…
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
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
