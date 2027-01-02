import { useState } from "react";
import type { EnvironmentId } from "~/plugins/managerHost";
import { useConnectedEnvironmentIds, useEnvironmentLabel } from "~/state/environments";
import type { EnvironmentOrigin } from "~/plugins/installSource";
import { FolderPicker } from "./FolderPicker";

function EnvironmentOption({ id }: { id: EnvironmentId }) {
  return <option value={id}>{useEnvironmentLabel(id) ?? id}</option>;
}

export function EnvironmentSelect({
  value,
  disabled,
  onChange,
}: {
  value: EnvironmentId | null;
  disabled: boolean;
  onChange: (id: EnvironmentId | null) => void;
}) {
  const ids = useConnectedEnvironmentIds();
  const target = value && ids.includes(value) ? value : null;
  return (
    <>
      <label className="grid gap-2">
        <span className="font-medium">Connected environment</span>
        <select
          className="h-9 rounded-md border bg-background px-2 text-sm"
          value={target ?? ""}
          disabled={!ids.length || disabled}
          onChange={(e) => onChange(ids.find((item) => item === e.target.value) ?? null)}
        >
          <option value="">
            {ids.length ? "Choose an environment" : "No environments connected"}
          </option>
          {ids.map((item) => (
            <EnvironmentOption key={item} id={item} />
          ))}
        </select>
      </label>
      {value && !target && <p role="alert">Reconnect to the selected environment.</p>}
    </>
  );
}

export function EnvironmentFolder({
  disabled,
  inspect,
  action,
}: {
  disabled: boolean;
  action: string;
  inspect: (origin: EnvironmentOrigin) => void;
}) {
  const ids = useConnectedEnvironmentIds();
  const [id, setId] = useState<EnvironmentId | null>(null);
  const target = id && ids.includes(id) ? id : null;
  return (
    <div className="max-w-xl space-y-4">
      <EnvironmentSelect value={id} disabled={disabled} onChange={setId} />
      {target && (
        <FolderPicker
          folderLabel="Catalog folder"
          key={target}
          environmentId={target}
          disabled={disabled}
          action={action}
          inspect={inspect}
        />
      )}
    </div>
  );
}
