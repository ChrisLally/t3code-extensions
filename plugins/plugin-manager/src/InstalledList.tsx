import type { ReactNode } from "react";
import { TriangleAlertIcon, ChevronRightIcon } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import type { Row as PluginRow } from "~/plugins/registry";
export function status(row: PluginRow) {
  if (row.error) return "Needs attention";
  if (row.pending) return "Reload required";
  return row.running ? "Enabled" : "Disabled";
}

export function InstalledList({
  rows,
  open,
  renderLogo,
  renderActions,
}: {
  rows: readonly PluginRow[];
  open: (id: string) => void;
  renderLogo: (row: PluginRow) => ReactNode;
  renderActions: (row: PluginRow) => ReactNode;
}) {
  return (
    <>
      {rows.map((row) => {
        return (
          <div
            key={row.id}
            className="relative flex items-center transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-muted/25"
          >
            <button
              type="button"
              aria-haspopup="dialog"
              className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3 py-2.5 pl-4 pr-2 text-left focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              onClick={() => open(row.id)}
            >
              {renderLogo(row)}
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium">{displayName(row)}</span>
                  {row.version && (
                    <span className="shrink-0 text-xs font-normal text-muted-foreground">
                      {row.version}
                    </span>
                  )}
                  {row.format === "html" && (
                    <Badge size="sm" variant="outline">
                      HTML
                    </Badge>
                  )}
                </span>
                {row.description && (
                  <span className="block truncate text-xs text-muted-foreground">
                    {row.description}
                  </span>
                )}
              </span>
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
              <ChevronRightIcon
                className="absolute right-4 size-4 shrink-0 text-muted-foreground"
                aria-hidden
              />
            </button>
            <div className="mr-11">{renderActions(row)}</div>
          </div>
        );
      })}
    </>
  );
}
