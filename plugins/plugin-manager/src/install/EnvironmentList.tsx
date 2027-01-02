import { ChevronRightIcon } from "lucide-react";
import { EnvironmentMachineIcon } from "~/components/EnvironmentMachineIcon";
import type { EnvironmentId } from "~/plugins/managerHost";
import { useConnectedEnvironmentIds, useEnvironmentMachine } from "~/state/environments";
import { catalogStatus, type InstalledIds } from "./CatalogCardGrid";
import {
  useFoundPlugins,
  type EnvironmentPluginSearch,
  type FoundPlugins,
} from "./useEnvironmentPlugins";

function describe({ entries, errors, failed }: FoundPlugins, installedIds: InstalledIds) {
  if (failed) return "Couldn’t check for plugins";
  const installed = entries.filter((entry) => {
    const status = catalogStatus(entry, installedIds);
    return status === "Installed" || status === "Disabled";
  }).length;
  return [
    entries.length
      ? `${entries.length} ${entries.length === 1 ? "plugin" : "plugins"}`
      : !errors.length && "No plugins found",
    installed > 0 && `${installed} installed`,
    errors.length > 0 && `${errors.length} couldn’t be read`,
  ]
    .filter(Boolean)
    .join(" · ");
}

function EnvironmentRow({
  environmentId,
  search,
  installedIds,
  disabled,
  onSelect,
}: {
  environmentId: EnvironmentId;
  search: EnvironmentPluginSearch;
  installedIds: InstalledIds;
  disabled: boolean;
  onSelect: () => void;
}) {
  const { label, access, result } = useFoundPlugins(search, environmentId);
  const kind = useEnvironmentMachine(environmentId);
  const status =
    !access.canReadFiles && !access.isPending
      ? "Can’t read files on this environment"
      : result
        ? describe(result, installedIds)
        : "Checking…";
  return (
    <li>
      <button
        type="button"
        disabled={disabled}
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
        onClick={onSelect}
      >
        <EnvironmentMachineIcon
          aria-hidden
          kind={kind}
          className="size-4 shrink-0 text-muted-foreground"
        />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{label}</span>
          <span className="block truncate text-xs text-muted-foreground">{status}</span>
        </span>
        <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      </button>
    </li>
  );
}

export function EnvironmentList({
  onSelect,
  ...props
}: {
  search: EnvironmentPluginSearch;
  installedIds: InstalledIds;
  disabled: boolean;
  onSelect: (id: EnvironmentId) => void;
}) {
  const ids = useConnectedEnvironmentIds();
  if (!ids.length)
    return (
      <p className="rounded-lg border border-dashed p-6 text-center text-muted-foreground">
        No environments connected.
      </p>
    );
  return (
    <ul
      aria-label="Connected environments"
      className="max-w-3xl divide-y overflow-hidden rounded-lg border"
    >
      {ids.map((id) => (
        <EnvironmentRow key={id} {...props} environmentId={id} onSelect={() => onSelect(id)} />
      ))}
    </ul>
  );
}
