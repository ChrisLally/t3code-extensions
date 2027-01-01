export type HeaderProps = {
  environmentId: string;
  threadId: string;
  contextTokens: number | null;
  contextLimit: number | null;
  promptCacheExpiresAt: string | null;
};

const short = new Intl.NumberFormat(undefined, {
  notation: "compact",
  maximumSignificantDigits: 3,
});
export function contextReading(used: number | null, limit: number | null) {
  if (used === null || !Number.isSafeInteger(used) || used < 0) return null;
  const count = used.toLocaleString();
  if (limit === null || !Number.isSafeInteger(limit) || limit <= 0)
    return { label: short.format(used), detail: `${count} context tokens used` };
  const percent = Math.min(100, Math.round((100 * used) / limit));
  return {
    label: used > 0 && percent === 0 ? "<1%" : percent + "%",
    detail: `${count} of ${limit.toLocaleString()} context tokens used`,
  };
}

export function expiryMs(value: string | null) {
  if (!value || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(value))
    return null;
  const ms = Date.parse(value);
  if (!Number.isFinite(ms)) return null;
  // Date.parse normalizes e.g. February 30 into March.
  const day = value.slice(0, 10);
  return new Date(day).toISOString().startsWith(day) ? ms : null;
}

export function duration(seconds: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const minutes = Math.floor(seconds / 60);
  return (
    (minutes >= 60 ? Math.floor(minutes / 60) + ":" + pad(minutes % 60) : minutes) +
    ":" +
    pad(seconds % 60)
  );
}

export function cacheHint(seconds: number, deadline: string | null) {
  if (seconds > 0) {
    return "Prompt cache may expire in " + duration(seconds) + ". Some content may expire sooner.";
  }
  if (expiryMs(deadline) !== null) return "The estimated cache window has ended.";
  return "No cache expiry estimate for this turn. Only Claude currently reports cache lifetimes to T3.";
}

// React subscribes once per deadline. Recalculate from the absolute time after
// a sleeping device resumes instead of counting timer callbacks.
export function countdown(expires: number | null, now: () => number) {
  const read = () => (expires === null ? 0 : Math.max(0, Math.ceil((expires - now()) / 1000)));
  let seconds = read();
  return {
    snapshot: () => seconds,
    subscribe(notify: () => void) {
      if (expires === null || seconds === 0) return () => {};
      let timer: ReturnType<typeof setTimeout> | undefined;
      function update() {
        clearTimeout(timer);
        if (document.hidden) return;
        const left = expires! - now();
        const next = Math.max(0, Math.ceil(left / 1000));
        if (next > 0) timer = setTimeout(update, left - (next - 1) * 1000);
        else document.removeEventListener("visibilitychange", update);
        if (next !== seconds) {
          seconds = next;
          notify();
        }
      }
      document.addEventListener("visibilitychange", update);
      update();
      return () => {
        clearTimeout(timer);
        document.removeEventListener("visibilitychange", update);
      };
    },
  };
}
