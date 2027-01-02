import { BlocksIcon, FolderOpenIcon, GitBranchIcon, ServerIcon, StoreIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppRouteModalClose } from "~/components/AppRouteModal";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { Spinner } from "~/components/ui/spinner";
import { toastManager } from "~/components/ui/toast";
import {
  WorkspaceBreadcrumb,
  WorkspaceBreadcrumbItem,
  WorkspaceBreadcrumbSeparator,
  WorkspaceBreadcrumbText,
} from "~/components/WorkspaceBreadcrumb";
import { pluginDisplayName } from "~/plugins/catalog";
import { DialogNavItem, DialogSidebar } from "~/plugins/DialogSidebar";
import { environmentSource, pluginHome } from "~/plugins/environmentSource";
import {
  folderSource,
  type Choice,
  type Prepared,
  type Source,
} from "~/plugins/installSource";
import { pluginManagement, usePluginState, type EnvironmentId } from "~/plugins/managerHost";
import {
  acceptTransfer,
  defaultCatalog,
  libraryId,
  loadLibrary,
  openGithubLink,
  type CatalogTransfer,
} from "~/plugins/savedSources";
import { ToolDetailPopup } from "~/plugins/ToolDetailDialog";
import { useEnvironmentLabel } from "~/state/environments";
import { CatalogSelect } from "../settings/CatalogSelect";
import { PluginSources, libraryList } from "../settings/PluginSources";
import { CatalogCardGrid } from "./CatalogCardGrid";
import { EnvironmentList } from "./EnvironmentList";
import { EnvironmentPlugins } from "./EnvironmentPlugins";
import { InstallReview } from "./InstallReview";
import { useEnvironmentPlugins } from "./useEnvironmentPlugins";

type SourceTab = "Browse" | "GitHub" | "Local folder" | "Environment";

const sourceTabs: Record<
  SourceTab,
  {
    readonly icon: typeof StoreIcon;
    readonly description: string;
  }
> = {
  Browse: {
    icon: StoreIcon,
    description: "Browse plugins from your saved catalogs.",
  },
  GitHub: {
    icon: GitBranchIcon,
    description:
      "Install from a public GitHub repository, subfolder, or catalog. Requests are pinned to the reviewed commit.",
  },
  Environment: {
    icon: ServerIcon,
    description: `Choose an environment to see the plugins in its ${pluginHome} folder or inspect another folder. Review each plugin before installing.`,
  },
  "Local folder": {
    icon: FolderOpenIcon,
    description:
      "Inspect and install a plugin or catalog directory from this device. Original files stay where they are.",
  },
};

export function InstallPluginDialog({ onClose }: { readonly onClose: () => void }) {
  const { catalog, rows, busy } = usePluginState();
  const search = useEnvironmentPlugins();
  // Set only on the Environment tab.
  const [environmentId, setEnvironmentId] = useState<EnvironmentId | null>(null);
  const environmentLabel = useEnvironmentLabel(environmentId) ?? environmentId;
  const [tab, setTab] = useState<SourceTab>("Browse");
  const [url, setUrl] = useState("");
  const [libraries, setLibraries] = useState(() => libraryList(catalog?.installation));
  const [scope, setScope] = useState(() =>
    catalog ? defaultCatalog(catalog.installation, libraries.items) : "",
  );
  const [groups, setGroups] = useState<
    { id: string; name: string; entries?: Choice[]; errors: string[]; transfer?: CatalogTransfer }[]
  >([]);
  const [choices, setChoices] = useState<readonly Choice[]>();
  const [filter, setFilter] = useState("");
  const [review, setReview] = useState<Prepared>();
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const [installing, setInstalling] = useState(false);
  const folder = useRef<HTMLInputElement>(null);
  const controller = useRef<AbortController | null>(null);

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- stop active inspection when the installer closes
  useEffect(() => () => controller.current?.abort(), []);
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- cancel in-flight catalog reads when the installer closes or the catalog list changes
  useEffect(() => {
    const request = new AbortController();
    for (const library of libraries.items) {
      if (library.hidden) continue;
      const id = libraryId(library);
      void loadLibrary(library, request.signal)
        .catch((cause: unknown) => ({
          entries: [],
          errors: [String(cause)],
        }))
        .then((result) => {
          if (!request.signal.aborted)
            setGroups((current) => [...current, { id, name: library.name, ...result }]);
        });
    }
    return () => request.abort();
  }, [libraries]);
  const sources = libraries.items
    .filter((item) => !item.hidden)
    .map(
      (item) =>
        groups.find((group) => group.id === libraryId(item)) ?? {
          id: libraryId(item),
          name: item.name,
          entries: undefined,
          errors: [],
          transfer: undefined,
        },
    );
  const visible = sources.filter((group) => !scope || scope === group.id);
  const entries = visible.flatMap((group) =>
    (group.entries ?? []).map((entry) => ({ ...entry, library: group.name })),
  );
  const pending = checking || installing;
  const disabled = pending || busy || !catalog;
  const installedIds = new Map(
    rows.map((row) => [
      row.id,
      {
        // Compare the original. A development copy comes from a different folder.
        origin: row.clientInstalled
          ? (pluginManagement.originalCopy(row.id) ?? pluginManagement.installedCopy(row.id))?.origin
          : undefined,
        enabled: row.enabled,
      },
    ]),
  );

  function selectTab(next: SourceTab) {
    if (installing) return;
    controller.current?.abort();
    controller.current = null;
    setChecking(false);

    setTab(next);
    setEnvironmentId(null);
    setError("");
    setReview(undefined);
    setChoices(undefined);
    setFilter("");
  }

  async function openSource(source: (signal: AbortSignal) => Source | Promise<Source>) {
    setChecking(true);
    setError("");
    controller.current?.abort();
    const request = new AbortController();
    controller.current = request;
    try {
      const root = await source(request.signal);
      const result = await pluginManagement.inspect(root, request.signal);
      if (request.signal.aborted) return;
      if (Array.isArray(result)) {
        if (choices) {
          throw Error("This entry points to another catalog. Select a plugin directory.");
        }
        setChoices(result);
        setFilter("");
      } else {
        setReview(result);
      }
    } catch (cause) {
      if (request.signal.aborted || (cause instanceof DOMException && cause.name === "AbortError"))
        return;
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      if (controller.current === request) {
        controller.current = null;
        setChecking(false);
      }
    }
  }

  async function install(commit: () => Promise<void>) {
    if (!review) return;
    setError("");
    setInstalling(true);
    try {
      await commit();
      toastManager.add({
        type: "success",
        title: `Installed ${review.item.title ?? review.item.id}`,
      });
      onClose();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setInstalling(false);
    }
  }

  const item = review?.item;
  const reviewName = item ? pluginDisplayName(item) : undefined;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !installing) {
          controller.current?.abort();
          onClose();
        }
      }}
    >
      <ToolDetailPopup>
        <div className="flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row">
          <DialogSidebar
            title="Install plugin"
            icon={<BlocksIcon aria-hidden className="size-5 shrink-0" />}
            description="Review a plugin from the catalog, GitHub, a connected environment or this device."
          >
            <nav
              aria-label="Installation methods"
              className="flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap"
            >
              {(Object.keys(sourceTabs) as SourceTab[]).map((key) => {
                const Icon = sourceTabs[key].icon;
                return (
                  <DialogNavItem
                    key={key}
                    active={tab === key}
                    disabled={installing}
                    icon={<Icon aria-hidden />}
                    label={key}
                    onSelect={() => selectTab(key)}
                  />
                );
              })}
            </nav>
          </DialogSidebar>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <header className="flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 border-b ps-5 pe-2">
              <WorkspaceBreadcrumb ariaLabel="Install plugin breadcrumb" className="flex-1">
                <WorkspaceBreadcrumbItem className="shrink-0">
                  <WorkspaceBreadcrumbText>Install plugin</WorkspaceBreadcrumbText>
                </WorkspaceBreadcrumbItem>
                <WorkspaceBreadcrumbSeparator />
                <WorkspaceBreadcrumbItem
                  current={!review && !choices && !environmentId}
                  className="shrink-0"
                >
                  {review || choices || environmentId ? (
                    <button
                      type="button"
                      className="cursor-pointer hover:text-foreground hover:underline"
                      disabled={installing}
                      onClick={() => {
                        setError("");
                        setReview(undefined);
                        setChoices(undefined);
                        setEnvironmentId(null);
                      }}
                    >
                      {tab}
                    </button>
                  ) : (
                    tab
                  )}
                </WorkspaceBreadcrumbItem>
                {environmentId && (
                  <>
                    <WorkspaceBreadcrumbSeparator />
                    <WorkspaceBreadcrumbItem current={!review && !choices}>
                      {review || choices ? (
                        <button
                          type="button"
                          className="cursor-pointer truncate hover:text-foreground hover:underline"
                          disabled={installing}
                          onClick={() => {
                            setError("");
                            setReview(undefined);
                            setChoices(undefined);
                          }}
                        >
                          {environmentLabel}
                        </button>
                      ) : (
                        <WorkspaceBreadcrumbText>{environmentLabel}</WorkspaceBreadcrumbText>
                      )}
                    </WorkspaceBreadcrumbItem>
                  </>
                )}
                {choices && (
                  <>
                    <WorkspaceBreadcrumbSeparator />
                    <WorkspaceBreadcrumbItem current={!review} className="shrink-0">
                      {review ? (
                        <button
                          type="button"
                          className="cursor-pointer hover:text-foreground hover:underline"
                          disabled={installing}
                          onClick={() => {
                            setError("");
                            setReview(undefined);
                          }}
                        >
                          Catalog
                        </button>
                      ) : (
                        "Catalog"
                      )}
                    </WorkspaceBreadcrumbItem>
                  </>
                )}
                {reviewName && (
                  <>
                    <WorkspaceBreadcrumbSeparator />
                    <WorkspaceBreadcrumbItem current>
                      <WorkspaceBreadcrumbText>{reviewName}</WorkspaceBreadcrumbText>
                    </WorkspaceBreadcrumbItem>
                  </>
                )}
              </WorkspaceBreadcrumb>
              <div className="flex h-11 shrink-0 items-center">
                {!installing && <AppRouteModalClose />}
              </div>
            </header>

            {checking ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-muted-foreground">
                <Spinner className="size-5" />
                <p>Inspecting plugin files…</p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    controller.current?.abort();
                    setChecking(false);
                  }}
                >
                  Cancel
                </Button>
              </div>
            ) : review && item ? (
              <InstallReview
                review={review}
                disabled={disabled}
                installing={installing}
                error={error}
                install={install}
                onBack={() => {
                  setReview(undefined);
                  setError("");
                }}
              />
            ) : choices ? (
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8">
                {error && (
                  <p role="alert" className="mb-4 text-destructive wrap-anywhere">
                    {error}
                  </p>
                )}
                <CatalogCardGrid
                  entries={choices}
                  filter={filter}
                  onFilterChange={setFilter}
                  installedIds={installedIds}
                  disabled={disabled}
                  empty="No plugins found in this catalog."
                  onSelect={(entry) => void openSource(() => entry.source)}
                />
              </div>
            ) : (
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8">
                {!environmentId && (
                  <p className="mb-4 text-muted-foreground">{sourceTabs[tab].description}</p>
                )}
                {error && (
                  <p
                    role="alert"
                    className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-destructive wrap-anywhere"
                  >
                    {error}
                  </p>
                )}

                {tab === "Browse" ? (
                  <>
                    <div className="mb-4 flex items-center gap-2">
                      <CatalogSelect
                        label="Filter by catalog"
                        libraries={libraries.items}
                        value={scope}
                        onChange={(value) => {
                          setScope(value);
                          setFilter("");
                        }}
                      />
                      <Dialog>
                        <DialogTrigger render={<Button variant="outline" disabled={!catalog} />}>
                          Manage
                        </DialogTrigger>
                        <DialogPopup className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Manage catalogs</DialogTitle>
                          </DialogHeader>
                          <DialogPanel>
                            {catalog && (
                              <PluginSources
                                installation={catalog.installation}
                                libraries={libraries.items}
                                readError={libraries.error}
                                onChange={(items) => {
                                  setLibraries({ items, error: "" });
                                  setGroups([]);
                                  if (
                                    scope &&
                                    !items.some((item) => !item.hidden && libraryId(item) === scope)
                                  )
                                    setScope("");
                                }}
                              />
                            )}
                          </DialogPanel>
                        </DialogPopup>
                      </Dialog>
                    </div>
                    {libraries.error && <p role="alert">{libraries.error}</p>}
                    {visible.map((group) => (
                      <div key={group.id}>
                        {!group.entries && (
                          <p className="mb-2 text-muted-foreground">Loading {group.name}…</p>
                        )}
                        {group.transfer && catalog && (
                          <Button
                            size="sm"
                            onClick={() => {
                              if (!group.transfer) return;
                              try {
                                setLibraries({
                                  items: acceptTransfer(catalog.installation, group.transfer),
                                  error: "",
                                });
                                setGroups([]);
                              } catch (cause) {
                                setError(String(cause));
                              }
                            }}
                          >
                            Accept new owner
                          </Button>
                        )}
                        {group.errors.map((message) => (
                          <p
                            key={message}
                            role="alert"
                            className="mb-2 text-destructive wrap-anywhere"
                          >
                            {group.name} · {message}
                          </p>
                        ))}
                      </div>
                    ))}
                    {(entries.length > 0 || visible.every((group) => group.entries)) && (
                      <CatalogCardGrid
                        entries={entries}
                        filter={filter}
                        onFilterChange={setFilter}
                        installedIds={installedIds}
                        disabled={disabled}
                        empty={
                          sources.length
                            ? "No plugins available."
                            : "Choose Manage to add or show a catalog."
                        }
                        onSelect={(entry) => void openSource(() => entry.source)}
                      />
                    )}
                  </>
                ) : tab === "Environment" ? (
                  environmentId ? (
                    <EnvironmentPlugins
                      key={environmentId}
                      environmentId={environmentId}
                      search={search}
                      installedIds={installedIds}
                      disabled={disabled}
                      onSelect={(entry) => void openSource(() => entry.source)}
                      inspect={(origin) =>
                        void openSource((signal) => environmentSource(origin, signal))
                      }
                    />
                  ) : (
                    <EnvironmentList
                      search={search}
                      installedIds={installedIds}
                      disabled={disabled}
                      onSelect={(id) => {
                        setError("");
                        setEnvironmentId(id);
                      }}
                    />
                  )
                ) : tab === "GitHub" ? (
                  <form
                    className="max-w-xl space-y-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (url.trim() && catalog)
                        void openSource((signal) =>
                          openGithubLink(catalog.installation, url, signal),
                        );
                    }}
                  >
                    <label className="block space-y-2">
                      <span className="font-medium">Repository, folder, or catalog URL</span>
                      <Input
                        autoFocus
                        value={url}
                        disabled={disabled}
                        placeholder="https://github.com/owner/repository"
                        onChange={(event) => setUrl(event.target.value)}
                      />
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Supports repository roots, single-branch tree paths (
                      <code>/tree/main/plugins/my-plugin</code>), and catalogs with{" "}
                      <code>marketplace.json</code>. Screenshots declared in{" "}
                      <code>plugin.json</code> and an optional <code>README.md</code> are loaded for
                      review.
                    </p>
                    <Button type="submit" size="sm" disabled={disabled || !url.trim()}>
                      Inspect URL
                    </Button>
                  </form>
                ) : (
                  <div className="max-w-xl space-y-4">
                    <div className="rounded-lg border border-dashed p-6">
                      <div className="flex flex-col items-start gap-3">
                        <FolderOpenIcon className="size-6 text-muted-foreground" aria-hidden />
                        <div className="space-y-1">
                          <p className="font-medium">Choose a plugin or catalog folder</p>
                          <p className="text-xs text-muted-foreground">
                            Select the plugin root containing <code>plugin.json</code> and the UI
                            subfolder, or a catalog folder with <code>marketplace.json</code>.
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={disabled}
                          onClick={() => folder.current?.click()}
                        >
                          <FolderOpenIcon aria-hidden />
                          Choose folder…
                        </Button>
                        <input
                          type="file"
                          hidden
                          multiple
                          ref={folder}
                          {...{ webkitdirectory: "" }}
                          onChange={(event) => {
                            const files = Array.from(event.currentTarget.files ?? []);
                            event.currentTarget.value = "";
                            if (files.length) void openSource(() => folderSource(files));
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </ToolDetailPopup>
    </Dialog>
  );
}
