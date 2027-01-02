import type { CSSProperties, ReactNode } from "react";
import { Checkbox } from "~/components/ui/checkbox";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import type { PluginView, ViewPlace } from "~/plugins/types";

export type ViewRow = {
  id: string;
  iconPicker: ReactNode;
  view: { title: string; places: readonly ViewPlace[] };
  panel: boolean;
  sidebar: boolean;
  sidebarOpens: ViewPlace;
  threadDetails?: { checked: boolean; change: (checked: boolean) => void } | undefined;
  update: (patch: NonNullable<PluginView["defaults"]>) => void;
};

export const destinations: { value: ViewPlace; label: string }[] = [
  { value: "panel", label: "Right panel" },
  { value: "dialog", label: "Dialog" },
];
const hasPanel = ({ view }: ViewRow) => view.places.includes("panel");
const hasChoice = ({ view }: ViewRow) => view.places.length > 1;

function Unsupported() {
  return (
    <span className="text-muted-foreground/60">
      <span aria-hidden>–</span>
      <span className="sr-only">Not supported</span>
    </span>
  );
}

/** Columns appear only when at least one view supports them. */
export function ViewControls({ rows }: { rows: readonly ViewRow[] }) {
  const panel = rows.some(hasPanel);
  const opens = rows.some(hasChoice);
  const details = rows.some((row) => row.threadDetails);
  const width = 10 + 6 + (panel ? 6 : 0) + (opens ? 9 : 0) + (details ? 7 : 0);
  return (
    <div style={{ "--table-min-width": `${width}rem` } as CSSProperties}>
      <Table layout="fixed" aria-label="Views">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead scope="col">View</TableHead>
            <TableHead scope="col" className="w-24 text-center">
              Left sidebar
            </TableHead>
            {opens && (
              <TableHead scope="col" className="w-36">
                Open by default in
              </TableHead>
            )}
            {panel && (
              <TableHead scope="col" className="w-24 text-center">
                Right panel
              </TableHead>
            )}
            {details && (
              <TableHead scope="col" className="w-28 text-center">
                Thread details
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => {
            const { title } = row.view;
            return (
              <TableRow key={row.id}>
                <TableCell>
                  <span className="flex min-w-0 items-center gap-2">
                    {row.iconPicker}
                    <span className="truncate text-sm font-medium" title={title}>
                      {title}
                    </span>
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <Checkbox
                    aria-label={`Show ${title} in the left sidebar`}
                    className="align-middle"
                    checked={row.sidebar}
                    onCheckedChange={(checked) => row.update({ sidebar: checked })}
                  />
                </TableCell>
                {opens && (
                  <TableCell>
                    {hasChoice(row) ? (
                      <Select
                        items={destinations}
                        value={row.sidebarOpens}
                        disabled={!row.sidebar}
                        onValueChange={(next) => next && row.update({ sidebarOpens: next })}
                      >
                        <SelectTrigger
                          size="xs"
                          className="min-w-0"
                          aria-label={`Open ${title} from the left sidebar by default in`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectPopup>
                          {destinations.map(({ value, label }) => (
                            <SelectItem key={value} value={value}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectPopup>
                      </Select>
                    ) : (
                      <Unsupported />
                    )}
                  </TableCell>
                )}
                {panel && (
                  <TableCell className="text-center">
                    {hasPanel(row) ? (
                      <Checkbox
                        aria-label={`Show ${title} in the right panel menu`}
                        className="align-middle"
                        checked={row.panel}
                        onCheckedChange={(checked) => row.update({ panel: checked })}
                      />
                    ) : (
                      <Unsupported />
                    )}
                  </TableCell>
                )}
                {details && (
                  <TableCell className="text-center">
                    {row.threadDetails ? (
                      <Checkbox
                        aria-label={`Show ${title} in Thread details`}
                        className="align-middle"
                        checked={row.threadDetails.checked}
                        onCheckedChange={row.threadDetails.change}
                      />
                    ) : (
                      <Unsupported />
                    )}
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
