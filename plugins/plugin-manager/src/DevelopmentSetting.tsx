import { DevelopmentApproval, type Run } from "~/plugins/managerHost";
import { environmentDirectory, type EnvironmentOrigin } from "~/plugins/installSource";
import type { Row } from "~/plugins/registry";
import { useDevelopmentStatus } from "~/plugins/PluginDevelopment";
const labels = { checking: "Checking…", current: "Up to date", available: "Update available" };
export function DevelopmentSetting({
  row,
  origin,
  connected,
  disabled,
  run,
}: {
  row: Row;
  origin: EnvironmentOrigin;
  connected: boolean;
  disabled: boolean;
  run: Run;
}) {
  const status = useDevelopmentStatus(row.id);
  const html = row.format === "html";
  return (
    <section className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 rounded-lg border p-4 [&>p]:col-span-full">
      <h3 className="font-medium">Development mode</h3>
      <DevelopmentApproval row={row} disabled={disabled} run={run} />
      <p className="text-xs text-muted-foreground">
        Check for changes after agent runs, on reconnect and when you return to this window.{" "}
        {html
          ? "HTML updates apply automatically and reset the page. Changes to access or format require review."
          : "JavaScript updates wait for your approval before reloading."}
      </p>
      <p className="break-all text-xs">
        {origin.label} · {environmentDirectory(origin)}
      </p>
      {row.development && (
        <p className="text-xs">
          {!row.enabled || row.error
            ? "Paused"
            : row.pending
              ? "Reload required"
              : !connected
                ? "Waiting for connection"
                : !status
                  ? "Checks enabled"
                  : typeof status === "string"
                    ? labels[status]
                    : status.error}
        </p>
      )}
    </section>
  );
}
