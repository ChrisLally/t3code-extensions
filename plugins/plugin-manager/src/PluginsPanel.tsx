import { BlocksIcon, PlusIcon, RefreshCwIcon, SettingsIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
import { Switch } from "~/components/ui/switch";
import { toastManager } from "~/components/ui/toast";
import {
  checkedUpdate,
  checkInstalledUpdate,
  checkPluginUpdates,
  useAvailableUpdates,
  usePluginUpdatesOff,
} from "~/plugins/automaticUpdates";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import { type Prepared } from "~/plugins/installSource";
import { pluginCompatibilityError, pluginManagement, usePluginState } from "~/plugins/managerHost";
import type { ManagerInfo } from "~/plugins/managerSession";
import { useDevelopmentReview } from "~/plugins/PluginDevelopment";
import type { Row as PluginRow } from "~/plugins/registry";
import { useConnectedEnvironmentIds } from "~/state/environments";
import { InstallPluginDialog } from "./install/InstallPluginDialog";
import { AgentTask, type AgentTaskRequest } from "./installed/AgentTask";
import { DevelopmentReview } from "./installed/DevelopmentReview";
import { DevelopmentSetting, type DevelopmentDraft } from "./installed/DevelopmentSetting";
import { DevelopmentSource, PluginDevelopmentSource } from "./installed/DevelopmentSource";
import { EnableReview } from "./installed/EnableReview";
import { ColumnsMenu, useColumns } from "./installed/columns";
import { InstalledList } from "./installed/InstalledList";
import { PluginDetails } from "./installed/PluginDetails";
import { PluginSettings } from "./installed/PluginSettings";
import { PluginSource } from "./installed/PluginSource";
import { managerSource, pluginSource, skipsUpdateCheck } from "./installed/pluginSource";
import { useInspectablePackage } from "./installed/useInspectablePackage";
import { ManagerDetails } from "./settings/ManagerDetails";
import { ManagerSettings } from "./settings/ManagerSettings";
import { ManagerSource } from "./settings/ManagerSource";
import { libraryList } from "./settings/PluginSources";
import { InstalledLogo } from "./shared/ChosenIcon";
import { PluginDialog, type DetailTab } from "./shared/PluginDialog";
import { PluginLogo } from "./shared/PluginLogo";
import { PluginUpdateButton, UpdateButton } from "./updates/UpdateButton";
import { UpdateReview } from "./updates/UpdateReview";

type Panel = "install" | "manager" | { id: string; confirmRevision?: string };

const managerLogo = (
  <InstalledLogo id="plugin-manager">
    <SettingsIcon aria-hidden className="size-5 shrink-0 text-muted-foreground" />
  </InstalledLogo>
);
const installedLogo = (row: PluginRow) => (
  <InstalledLogo id={row.id}>
    <PluginLogo row={row} />
  </InstalledLogo>
);

function canToggle(row: PluginRow) {
  return row.enabled || !pluginCompatibilityError(row);
}

export default function PluginsPanel({ manager }: { manager: ManagerInfo }) {
  const { updates: offers, failures, managerNotice } = useAvailableUpdates();
  const updatesOff = usePluginUpdatesOff();
  const { rows, busy, catalog, error, rejected } = usePluginState();
  // An unreadable catalog list is reported and reset in Plugin Manager’s settings.
  const libraries = libraryList(catalog?.installation).items;
  const managerDeveloping = manager.development.state !== "off";
  const connected = useConnectedEnvironmentIds();
  const optional = useColumns();
  // Development copies have their own checks.
  const canOffer = ({ id }: { id: string }) =>
    id === "plugin-manager"
      ? !managerDeveloping
      : !rows.some((row) => row.id === id && row.development);
  const updates = offers.filter(canOffer);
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
  const [checkingAll, setCheckingAll] = useState(false);
  const updateController = useRef<AbortController | null>(null);

  const resetUpdateState = () => {
    updateController.current?.abort();
    setCheckingUpdate(null);
    setPendingUpdate(null);
  };

  const show = (next: Panel | null) => {
    setFailure("");
    setTask(null);
    setDraft(null);
    setDetailTab("Overview");
    resetUpdateState();
    setPanel(next);
    manager.clearTarget();
  };
  // A link can ask for one plugin's settings. It never replaces a dialog that is already open.
  const [seenTarget, setSeenTarget] = useState<string>();
  if (manager.target !== seenTarget) {
    setSeenTarget(manager.target);
    if (manager.target && !panel) {
      setPanel({ id: manager.target });
      setDetailTab("Settings");
    }
  }
  const [failure, setFailure] = useState("");
  const [task, setTask] = useState<AgentTaskRequest | null>(null);
  const [openDraft, setDraft] = useState<DevelopmentDraft | null>(null);
  // A setup draft must not become a folder change (or vice versa) after a refresh.
  const developing = panel === "manager" ? managerDeveloping : Boolean(selected?.development);
  const draft = developing === !!openDraft?.changing ? openDraft : null;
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
      draft ||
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

  const checkAll = async () => {
    setFailure("");
    setCheckingAll(true);
    try {
      await pluginManagement.refresh();
      if (updatesOff) return;
      const report = await checkPluginUpdates();
      // Failures appear above the list.
      if (report.checkError || report.failures.length) return;
      const skipped = rows.filter((row) =>
        skipsUpdateCheck(row, pluginManagement.installedCopy(row.id), connected),
      );
      toastManager.add({
        type: "success",
        title: report.offers.some(canOffer) ? "Plugin updates found" : "No plugin updates found",
        ...(skipped.length && { description: `Not checked: ${skipped.map(displayName).join(", ")}` }),
      });
    } catch (cause) {
      setFailure(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setCheckingAll(false);
    }
  };
  const openPlugin = (id: string) => show(id === "plugin-manager" ? "manager" : { id });
  const reviewOffer = (id: string) => {
    openPlugin(id);
    if (id === "plugin-manager") return manager.reviewChecked();
    const row = rows.find((r) => r.id === id);
    const next = row && checkedUpdate(id, row.revision);
    if (next) startUpdateReview(row, next);
  };

  const renderActions = (row: PluginRow) => (
    <div className="flex shrink-0 items-center gap-2">
      <PluginUpdateButton
        row={row}
        disabled={disabled || editingSource || updatesOff}
        checking={checkingUpdate === row.id}
        onCheck={(files) => void checkForUpdates(row, files)}
      />
      {renderSwitch(row)}
    </div>
  );

  const managerUpdate =
    !manager.staged &&
    !manager.review &&
    !managerDeveloping && (
      <UpdateButton
        name="Plugin Manager"
        disabled={!!manager.task || disabled || updatesOff}
        checking={manager.task === "checking"}
        label={manager.task === "checking" ? "Checking…" : "Check for updates"}
        onClick={() => {
          setDetailTab("Overview");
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

  const isManager = panel === "manager";
  const developmentReview = draft?.review;
  const developmentBase = isManager
    ? manager.active
    : selected && clientSnapshot && { item: selected, snapshot: clientSnapshot };
  const name = isManager
    ? "Plugin Manager"
    : selected
      ? displayName(selected)
      : "Plugin unavailable";
  const reviewing =
    Boolean(developmentReview) || (isManager ? Boolean(manager.review) : Boolean(pendingUpdate));
  const managing = !reviewing && (isManager || (selected && !confirming));
  const closeDevelopmentReview = () => {
    setFailure("");
    setDraft(
      (current) =>
        current && { environmentId: current.environmentId, changing: !!current.changing },
    );
  };

  return (
    <>
      <SettingsSection
        id="frontend-plugins"
        title="Installed plugins"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <ColumnsMenu {...optional} />
            <Button
              size="sm"
              variant="outline"
              disabled={disabled || checkingAll}
              onClick={() => void checkAll()}
            >
              <RefreshCwIcon
                aria-hidden
                className={busy || checkingAll ? "motion-safe:animate-spin" : undefined}
              />
              {updatesOff ? "Refresh plugins" : checkingAll ? "Checking…" : "Check for updates"}
            </Button>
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
          columns={optional.columns}
          updates={updates}
          manager={{
            logo: managerLogo,
            version: manager.version,
            description: manager.description,
            source: managerSource(manager, libraries),
            staged: manager.staged,
            development: !managerDeveloping
              ? "off"
              : manager.development.fallback
                ? "failed"
                : "running",
          }}
          rows={rows}
          disabled={disabled || !!manager.task}
          open={openPlugin}
          review={reviewOffer}
          renderLogo={installedLogo}
          renderSource={(row) =>
            pluginSource(
              row,
              pluginManagement.installedCopy(row.id),
              libraries,
            )
          }
          renderSwitch={renderSwitch}
        />
      </SettingsSection>
      {rows.some((r) => r.pending) && (
        <Button className="self-start" onClick={() => window.location.reload()}>
          Reload frontend
        </Button>
      )}

      {panel === "install" && <InstallPluginDialog onClose={() => show(null)} />}

      <PluginDialog
        open={isManager || Boolean(panel && typeof panel === "object")}
        name={name}
        description={
          isManager
            ? manager.description
            : (selected?.description ?? "Inspect and configure this frontend plugin.")
        }
        icon={
          isManager ? (
            managerLogo
          ) : selected ? (
            installedLogo(selected)
          ) : (
            <BlocksIcon aria-hidden className="size-4 shrink-0" />
          )
        }
        locked={saving || (isManager ? !!manager.task : editingSource)}
        tab={managing ? detailTab : null}
        onTab={setDetailTab}
        onBack={
          developmentReview
            ? closeDevelopmentReview
            : reviewing
              ? isManager
                ? manager.dismiss
                : resetUpdateState
              : undefined
        }
        step={developmentReview ? "Development mode" : "Update"}
        development={developing}
        confirming={!!confirming}
        actions={
          managing &&
          (isManager ? managerUpdate : selected && renderActions(selected))
        }
        onClose={() => {
          if (isManager) manager.dismiss();
          show(null);
        }}
      >
        {!removal && (failure || (!isManager && error)) && (
          <p role="alert" className="mb-4 text-destructive">
            {failure || error}
          </p>
        )}
        {/* Nested so that closing it leaves the plugin dialog open. */}
        {task && (
          <AgentTask
            task={task}
            origin={isManager ? manager.development.origin : clientSnapshot?.origin}
            development={developing}
            onClose={() => setTask(null)}
            onOpened={() => show(null)}
          />
        )}
        {developmentReview && developmentBase ? (
          <DevelopmentReview
            key={developmentReview.item.revision}
            name={name}
            review={developmentReview}
            installed={developmentBase}
            disabled={disabled}
            saving={saving}
            run={(commit) =>
              run(async () => {
                await commit();
                // Plugin Manager starts after the reload. Only the new session knows the outcome.
                if (isManager) return;
                setDraft(null);
                toastManager.add({
                  type: "success",
                  title: developing
                    ? `Changed the development folder for ${name}`
                    : `Development mode is on for ${name}`,
                });
              })
            }
            onBack={closeDevelopmentReview}
          />
        ) : isManager ? (
          manager.review || detailTab === "Overview" ? (
            <ManagerDetails manager={manager} />
          ) : detailTab === "Source" ? (
            <DevelopmentSource development={manager.development}>
              <ManagerSource manager={manager} />
            </DevelopmentSource>
          ) : (
            catalog && (
              <div className="mx-auto w-full max-w-3xl space-y-4">
                <DevelopmentSetting
                  id="plugin-manager"
                  name={name}
                  development={manager.development}
                  draft={draft}
                  onDraft={setDraft}
                  disabled={disabled || !!manager.task}
                  blocked={updatesOff}
                  run={run}
                  setTask={setTask}
                />
                <ManagerSettings installation={catalog.installation} />
              </div>
            )
          )
        ) : !selected ? (
          <p className="text-muted-foreground">Refresh the list to check installed plugins.</p>
        ) : pendingUpdate && clientSnapshot ? (
          <UpdateReview
            key={pendingUpdate.item.revision}
            selected={selected}
            pendingUpdate={pendingUpdate}
            clientSnapshot={clientSnapshot}
            disabled={disabled || (updatesOff && !selected.development)}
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
        ) : detailTab === "Source" ? (
          <PluginDevelopmentSource key={selected.id} row={selected}>
            <PluginSource
              item={selected}
              snapshot={clientSnapshot}
              inspectable={inspectable}
              editing={editingSource}
              onEditing={setEditingSource}
              onReview={
                clientSnapshot && !selected.development && !selected.pending && !checkingUpdate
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
          </PluginDevelopmentSource>
        ) : detailTab === "Overview" ? (
          <PluginDetails
            selected={selected}
            clientSnapshot={clientSnapshot}
            inspectable={inspectable}
            disabled={disabled}
          />
        ) : (
          <PluginSettings
            composer={manager.composer}
            selected={selected}
            clientSnapshot={clientSnapshot}
            disabled={disabled}
            run={run}
            requestRemoval={requestRemoval}
            setTask={setTask}
            draft={draft}
            onDraft={setDraft}
          />
        )}
      </PluginDialog>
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
