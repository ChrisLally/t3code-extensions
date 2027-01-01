import { useMemo, useSyncExternalStore } from "react";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { toServerClock } from "@t3tools/client-runtime/clock";
import { countdown, expiryMs, type HeaderProps } from "./clock";
import { chipStyle, reading } from "./Reading";

function CacheClock(props: HeaderProps) {
  const { environmentId, promptCacheExpiresAt } = props;
  const clock = useMemo(
    () => countdown(expiryMs(promptCacheExpiresAt), () => toServerClock(environmentId, Date.now())),
    [environmentId, promptCacheExpiresAt],
  );
  const seconds = useSyncExternalStore(clock.subscribe, clock.snapshot, clock.snapshot);
  const value = reading(props, seconds);
  if (!value) return null;
  return (
    <SharedTooltipTrigger
      side="bottom"
      align="end"
      render={<span role="group" tabIndex={0} aria-label={value.detail} style={chipStyle} />}
      label={value.detail}
    >
      {value.content}
    </SharedTooltipTrigger>
  );
}

export default function activate() {
  return { id: "cache-clock", contribute: { chatHeader: [{ id: "usage", value: CacheClock }] } };
}
