import { FolderIcon } from "lucide-react";
import type { ReactNode } from "react";
import { EnvironmentMachineIcon } from "~/components/EnvironmentMachineIcon";
import { GitHubIcon } from "~/components/Icons";
import type { InstallOrigin } from "~/plugins/installSource";
import { useEnvironmentLabel, useEnvironmentMachine } from "~/state/environments";

type EnvironmentId = Extract<InstallOrigin, { kind: "environment" }>["environmentId"];

export type SourceLabel = { label: string; detail?: string | undefined } & (
  | { kind: "environment"; environmentId: EnvironmentId }
  | { kind?: "github" | "folder" | undefined }
);

const iconClass = "size-3.5 shrink-0";

function Text({ icon, label, detail }: { icon?: ReactNode; label: string; detail?: string | undefined }) {
  return (
    <span
      className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground"
      title={detail ?? label}
    >
      {icon}
      <span className="truncate">{label}</span>
    </span>
  );
}

function EnvironmentText({
  source,
}: {
  source: Extract<SourceLabel, { kind: "environment" }>;
}) {
  const kind = useEnvironmentMachine(source.environmentId);
  // The saved name is from installation. It still names an environment this device has removed.
  const label = useEnvironmentLabel(source.environmentId) ?? source.label;
  return (
    <Text
      icon={<EnvironmentMachineIcon aria-hidden kind={kind} className={iconClass} />}
      label={label}
      detail={source.detail}
    />
  );
}

export function SourceText({ source }: { source: SourceLabel }) {
  if (source.kind === "environment") return <EnvironmentText source={source} />;
  const Icon = source.kind && { github: GitHubIcon, folder: FolderIcon }[source.kind];
  return (
    <Text
      icon={Icon && <Icon aria-hidden className={iconClass} />}
      label={source.label}
      detail={source.detail}
    />
  );
}
