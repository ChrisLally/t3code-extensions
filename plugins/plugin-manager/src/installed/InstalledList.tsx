import type { ReactNode } from "react";
import { TriangleAlertIcon, ChevronRightIcon, SettingsIcon } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import type { Row as PluginRow } from "~/plugins/registry";
export function status(row: PluginRow) {
  if (row.error) return "Needs attention";
  if (row.pending) return "Reload required";
  return row.running ? "Enabled" : "Disabled";
}

function InstalledRow({
  name,
  version,
  description,
  badge,
  development,
  open,
  logo,
  actions,
  children,
}: {
  name: string;
  version?: string | undefined;
  description?: string | undefined;
  badge?: string | undefined;
  development: boolean;
  open: () => void;
  logo: ReactNode;
  actions: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative flex items-center transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-muted/25">
      <button
        type="button"
        aria-haspopup="dialog"
        className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3 py-2.5 pl-4 pr-2 text-left focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        onClick={open}
      >
        {logo}
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="truncate text-sm font-medium">{name}</span>
            {version && (
              <span className="shrink-0 text-xs font-normal text-muted-foreground">{version}</span>
            )}
            {badge && (
              <Badge size="sm" variant="outline">
                {badge}
              </Badge>
            )}
            {development && (
              <Badge size="sm" variant="secondary">
                Development
              </Badge>
            )}
          </span>
          {description && (
            <span className="block truncate text-xs text-muted-foreground">{description}</span>
          )}
        </span>
        {children}
        <ChevronRightIcon
          className="absolute right-4 size-4 shrink-0 text-muted-foreground"
          aria-hidden
        />
      </button>
      <div className="mr-11">{actions}</div>
    </div>
  );
}

export function InstalledList({
  updates = [],
  manager,
  rows,
  open,
  renderLogo,
  renderActions,
}: {
  updates?: readonly { id: string; included: boolean }[];
  manager: {
    version: string;
    description: string;
    builtIn: boolean;
    staged: boolean;
    development: boolean;
    open: () => void;
    actions: ReactNode;
  };
  rows: readonly PluginRow[];
  open: (id: string) => void;
  renderLogo: (row: PluginRow) => ReactNode;
  renderActions: (row: PluginRow) => ReactNode;
}) {
  const updateLabel = (id: string) => {
    const offer = updates.find((item) => item.id === id);
    return (
      offer && (
        <Badge size="sm" variant="outline">
          {offer.included ? "Update available" : "Review update"}
        </Badge>
      )
    );
  };
  return (
    <>
      <InstalledRow
        name="Plugin Manager"
        version={manager.version}
        description={manager.description}
        badge={manager.builtIn ? "Built-in" : undefined}
        development={manager.development}
        open={manager.open}
        logo={<SettingsIcon aria-hidden className="size-5 shrink-0 text-muted-foreground" />}
        actions={manager.actions}
      >
        {!manager.staged && updateLabel("plugin-manager")}
        {manager.staged && <span className="text-xs text-muted-foreground">Reload required</span>}
      </InstalledRow>
      {rows.map((row) => (
        <InstalledRow
          key={row.id}
          name={displayName(row)}
          version={row.version}
          description={row.description}
          badge={row.format === "html" ? "HTML" : undefined}
          development={!!row.development}
          open={() => open(row.id)}
          logo={renderLogo(row)}
          actions={renderActions(row)}
        >
          {updateLabel(row.id)}
          {row.failures && (
            <TriangleAlertIcon
              className="size-4 shrink-0 text-warning"
              role="img"
              aria-label="Plugin failed during this session"
            />
          )}
          {(row.error || row.pending) && (
            <span
              className={
                row.error
                  ? "shrink-0 text-xs text-destructive"
                  : "shrink-0 text-xs text-muted-foreground"
              }
            >
              {status(row)}
            </span>
          )}
        </InstalledRow>
      ))}
    </>
  );
}
