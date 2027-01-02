import { ChevronRightIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import type { Row as PluginRow } from "~/plugins/registry";
import { cn } from "~/lib/utils";

export function status(row: PluginRow) {
  if (row.error) return "Needs attention";
  if (row.pending) return "Reload required";
  return row.running ? "Enabled" : "Disabled";
}

export type SourceNote = { label: string; detail?: string | undefined };

// Hidden by the table's own width, because this page also opens in the narrow right panel.
const versionColumn = "hidden @xl:table-cell";

function InstalledRow({
  name,
  version,
  description,
  html = false,
  source,
  open,
  logo,
  status,
  control,
}: {
  name: string;
  version?: string | undefined;
  description?: string | undefined;
  html?: boolean;
  source: SourceNote | undefined;
  open: () => void;
  logo: ReactNode;
  status: ReactNode;
  control: ReactNode;
}) {
  const note = (className: string) =>
    source && (
      <span
        className={cn("block truncate text-xs text-muted-foreground", className)}
        title={source.detail ?? source.label}
      >
        {source.label}
      </span>
    );
  return (
    // The name's button is what keyboards and screen readers use; its click lands here.
    <TableRow className="cursor-pointer" onClick={open}>
      <TableCell className="py-2.5 pl-4">
        <span className="flex min-w-0 items-center gap-3">
          {logo}
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <button
                type="button"
                aria-haspopup="dialog"
                className="-mx-1 min-w-0 cursor-pointer truncate rounded-sm px-1 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                {name}
              </button>
              {html && (
                <Badge size="sm" variant="outline">
                  HTML
                </Badge>
              )}
            </span>
            {note("@xl:hidden")}
            {description && (
              <span className="block truncate text-muted-foreground">{description}</span>
            )}
          </span>
        </span>
      </TableCell>
      <TableCell className={versionColumn + " text-muted-foreground"}>
        {/* Every catalog version starts with 0.0.0-. The details show it in full. */}
        <span title={version}>{version?.replace(/^0\.0\.0-/, "")}</span>
        {note("")}
      </TableCell>
      <TableCell className="whitespace-normal">
        <span className="flex flex-wrap items-center gap-1.5">{status}</span>
      </TableCell>
      <TableCell className="cursor-default" onClick={(event) => event.stopPropagation()}>
        <span className="flex justify-end">{control}</span>
      </TableCell>
      <TableCell aria-hidden className="pr-4 pl-0">
        <ChevronRightIcon className="ml-auto size-4 text-muted-foreground" />
      </TableCell>
    </TableRow>
  );
}

export function InstalledList({
  updates = [],
  manager,
  rows,
  disabled = false,
  open,
  review,
  renderLogo,
  renderSource,
  renderSwitch,
}: {
  updates?: readonly { id: string; included: boolean }[];
  manager: {
    logo: ReactNode;
    version: string;
    description: string;
    source: SourceNote | undefined;
    staged: boolean;
    development: "off" | "running" | "failed";
  };
  rows: readonly PluginRow[];
  disabled?: boolean;
  open: (id: string) => void;
  review: (id: string) => void;
  renderLogo: (row: PluginRow) => ReactNode;
  renderSource: (row: PluginRow) => SourceNote | undefined;
  renderSwitch: (row: PluginRow) => ReactNode;
}) {
  const updateButton = (id: string, name: string) => {
    const offer = updates.find((item) => item.id === id);
    if (!offer) return null;
    const label = offer.included ? "Update available" : "Review update";
    return (
      <Button
        size="xs"
        variant="outline"
        aria-label={label + " · " + name}
        disabled={disabled}
        onClick={(event) => {
          event.stopPropagation();
          review(id);
        }}
      >
        {label}
      </Button>
    );
  };
  return (
    <div className="@container overflow-hidden rounded-[inherit]">
      <Table layout="fixed" aria-label="Installed plugins">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead scope="col" className="pl-4">
              Plugin
            </TableHead>
            <TableHead scope="col" className={versionColumn + " w-40"}>
              Version
            </TableHead>
            <TableHead scope="col" className="w-34">
              Status
            </TableHead>
            <TableHead scope="col" className="w-16 text-right">
              On
            </TableHead>
            <TableHead aria-hidden className="w-9 pr-4 pl-0" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <InstalledRow
            name="Plugin Manager"
            version={manager.version}
            description={manager.description}
            source={manager.source}
            open={() => open("plugin-manager")}
            logo={manager.logo}
            status={
              <>
                {manager.development === "running" && <Badge variant="info">Development</Badge>}
                {manager.development === "failed" && (
                  <Badge variant="error">Development failed</Badge>
                )}
                {manager.staged ? (
                  <Badge variant="warning">Reload required</Badge>
                ) : (
                  updateButton("plugin-manager", "Plugin Manager")
                )}
              </>
            }
            control={<span className="sr-only">Always on</span>}
          />
          {rows.map((row) => (
            <InstalledRow
              key={row.id}
              name={displayName(row)}
              version={row.version}
              description={row.description}
              html={row.format === "html"}
              source={renderSource(row)}
              open={() => open(row.id)}
              logo={renderLogo(row)}
              status={
                <>
                  {row.development && <Badge variant="info">Development</Badge>}
                  {row.error || row.pending ? (
                    <Badge variant={row.error ? "error" : "warning"}>{status(row)}</Badge>
                  ) : (
                    row.failures && (
                      <Badge variant="warning" title="Failed during this session">
                        Failed
                      </Badge>
                    )
                  )}
                  {updateButton(row.id, displayName(row))}
                </>
              }
              control={renderSwitch(row)}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
