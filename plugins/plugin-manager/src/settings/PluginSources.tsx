import { PlusIcon, Trash2Icon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SettingsRow, SettingsSection } from "~/components/settings/settingsLayout";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Switch } from "~/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { recheckPluginUpdates } from "~/plugins/automaticUpdates";
import { discoverCatalog, githubSource } from "~/plugins/installSource";
import {
  address,
  changeLibraries,
  defaultLibrary,
  libraryId,
  loadLibrary,
  readLibraries,
  resetLibraries,
  type Library,
  type LibraryAction,
} from "~/plugins/savedSources";
import { useEnvironmentConnected } from "~/state/environments";
import { EnvironmentFolder } from "../install/EnvironmentFolder";

export function libraryList(installation?: string) {
  try {
    return { items: installation ? readLibraries(installation) : [], error: "" };
  } catch (error) {
    return { items: [], error: String(error) };
  }
}

function CatalogUpdates({
  library,
  change,
}: {
  library: Library;
  change: (action: LibraryAction) => void;
}) {
  if (library.origin.kind !== "github")
    return <span className="text-muted-foreground">Current files</span>;
  const branch = /\/tree\/([^/]+)/.exec(library.origin.url)?.[1] ?? "main";
  const options = [
    { value: "releases", label: "Releases" },
    { value: "latest", label: "Latest from " + branch },
  ] as const;
  return (
    <Select
      items={options}
      value={library.latest ? "latest" : "releases"}
      onValueChange={(next) => change(next === "latest" ? "latest" : "releases")}
    >
      <SelectTrigger size="sm" aria-label={`Updates from ${library.name}`} className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {options.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}

function SourceRow({
  library,
  change,
}: {
  library: Library;
  change: (action: LibraryAction) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const remote = library.origin.kind === "environment" ? library.origin : null;
  const connected = useEnvironmentConnected(remote?.environmentId ?? null);
  const builtIn = libraryId(library) === libraryId(defaultLibrary);
  return (
    <TableRow>
      <TableCell className="whitespace-normal wrap-anywhere">
        <div className="font-medium">{library.name}</div>
        {remote && !connected && <span className="text-muted-foreground">Offline</span>}
        <div className="text-muted-foreground sm:hidden">{address(library)}</div>
        {!confirm && (
          <div className="mt-2 sm:hidden">
            <CatalogUpdates library={library} change={change} />
          </div>
        )}
      </TableCell>
      {confirm ? (
        <TableCell colSpan={4} className="whitespace-normal">
          Remove this catalog? Installed plugins and their update paths will stay on this device.
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="ghost" onClick={() => setConfirm(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="destructive-outline" onClick={() => change("remove")}>
              Remove catalog
            </Button>
          </div>
        </TableCell>
      ) : (
        <>
          <TableCell className="hidden whitespace-normal wrap-anywhere sm:table-cell">
            <span className="text-muted-foreground">{address(library)}</span>
          </TableCell>
          <TableCell className="hidden sm:table-cell">
            <CatalogUpdates library={library} change={change} />
          </TableCell>
          <TableCell className="text-center">
            <Switch
              size="sm"
              aria-label={`Show ${library.name} in Browse`}
              checked={!library.hidden}
              onCheckedChange={(shown) => change(shown ? "show" : "hide")}
            />
          </TableCell>
          <TableCell>
            {!builtIn && (
              <Button
                size="icon-sm"
                variant="ghost-destructive"
                aria-label={`Remove ${library.name}`}
                onClick={() => setConfirm(true)}
              >
                <Trash2Icon />
              </Button>
            )}
          </TableCell>
        </>
      )}
    </TableRow>
  );
}

export function PluginSources({
  installation,
  libraries,
  readError,
  onChange,
}: {
  installation: string;
  libraries: Library[];
  readError: string;
  onChange: (items: Library[]) => void;
}) {
  const [error, setError] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [mode, setMode] = useState<"GitHub" | "Environment" | null>(null);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController | null>(null);
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- cancel the pending catalog check when the dialog closes
  useEffect(() => () => request.current?.abort(), []);
  function reset() {
    request.current?.abort();
    setError("");
    setMode(null);
    setName("");
    setUrl("");
    setBusy(false);
  }
  async function save(input: Library | string, action: LibraryAction = "add") {
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    try {
      let library: Library;
      if (typeof input === "string") {
        const source = await githubSource(input, controller.signal);
        await discoverCatalog(source);
        controller.signal.throwIfAborted();
        library = { name: name.trim(), origin: source.origin };
      } else {
        library = input;
        if (action === "add") {
          if (!library.name) throw Error("Enter a catalog name.");
          await loadLibrary(library, controller.signal);
          controller.signal.throwIfAborted();
        }
      }
      onChange(changeLibraries(installation, library, action));
      if (action === "releases" || action === "latest" || action === "remove")
        void recheckPluginUpdates();
      reset();
    } catch (error) {
      if (!controller.signal.aborted) {
        setError(String(error));
        setBusy(false);
      }
    }
  }
  return (
    <SettingsSection
      title={mode ? "Add catalog" : "Catalogs"}
      headerAction={
        readError ? null : mode ? (
          <Button size="sm" variant="outline" onClick={reset}>
            Cancel
          </Button>
        ) : (
          <Button size="sm" variant="outline" onClick={() => setMode("Environment")}>
            <PlusIcon />
            Add catalog
          </Button>
        )
      }
    >
      {(error || readError) && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {error || readError}
        </p>
      )}
      {readError && (
        <SettingsRow
          title="Could not read plugin catalogs"
          description="Reset removes all saved catalogs and restores the community catalog. Installed plugins and their update paths stay intact."
          control={
            <div className="flex gap-2">
              {confirmReset && (
                <Button size="sm" variant="ghost" onClick={() => setConfirmReset(false)}>
                  Cancel
                </Button>
              )}
              <Button
                size="sm"
                variant="destructive-outline"
                onClick={() => {
                  if (!confirmReset) {
                    setConfirmReset(true);
                    return;
                  }
                  try {
                    onChange(resetLibraries(installation));
                    void recheckPluginUpdates();
                    setError("");
                    setConfirmReset(false);
                  } catch (error) {
                    setError(String(error));
                  }
                }}
              >
                {confirmReset ? "Confirm reset" : "Reset catalogs…"}
              </Button>
            </div>
          }
        />
      )}
      {mode && (
        <div className="space-y-3 p-4 text-sm">
          <div className="flex gap-2">
            {(["Environment", "GitHub"] as const).map((value) => (
              <Button
                key={value}
                size="sm"
                disabled={busy}
                variant={mode === value ? "default" : "outline"}
                aria-pressed={mode === value}
                onClick={() => setMode(value)}
              >
                {value}
              </Button>
            ))}
          </div>
          <label className="grid max-w-xl gap-2">
            Catalog name
            <Input
              disabled={busy}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Personal plugins"
            />
          </label>
          {mode === "Environment" ? (
            <>
              <p className="text-muted-foreground">
                Select a folder containing plugin folders or a marketplace.json file.
              </p>
              <EnvironmentFolder
                action={busy ? "Checking…" : "Add catalog"}
                disabled={busy}
                inspect={(origin) => void save({ name: name.trim(), origin })}
              />
            </>
          ) : (
            <>
              <label className="grid max-w-xl gap-2">
                Public GitHub repository or folder with marketplace.json
                <Input
                  value={url}
                  disabled={busy}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://github.com/owner/repository"
                />
              </label>
              <Button
                size="sm"
                disabled={busy || !name.trim() || !url.trim()}
                onClick={() => void save(url)}
              >
                {busy ? "Checking…" : "Add catalog"}
              </Button>
            </>
          )}
        </div>
      )}
      {!readError && !mode && (
        <Table layout="fixed" aria-label="Plugin catalogs">
          <TableHeader>
            <TableRow>
              <TableHead className="sm:w-[25%]">Catalog</TableHead>
              <TableHead className="hidden sm:table-cell">URL or folder</TableHead>
              <TableHead className="hidden w-44 sm:table-cell">Updates</TableHead>
              <TableHead className="w-20 text-center">Visible</TableHead>
              <TableHead className="w-12">
                <span className="sr-only">Remove</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {libraries.map((library) => (
              <SourceRow
                key={libraryId(library)}
                library={library}
                change={(action) => void save(library, action)}
              />
            ))}
          </TableBody>
        </Table>
      )}
      {!readError && !mode && (
        <p className="px-4 py-3 text-xs text-muted-foreground">
          <strong>Releases</strong> offers a plugin when its author releases it, or its latest files
          if it has no releases. <strong>Latest</strong> offers every change as soon as it is
          pushed.
        </p>
      )}
    </SettingsSection>
  );
}
