import { contextReading, duration } from "./clock";
import type { HeaderProps } from "./clock";

export function reading(
  props: Pick<HeaderProps, "contextTokens" | "contextLimit">,
  seconds: number,
) {
  const context = contextReading(props.contextTokens, props.contextLimit);
  if (!context && !seconds) return null;
  const time = seconds > 0 ? duration(seconds) : null;
  const detail = [
    context?.detail,
    time && "Prompt cache may expire in " + time + ". This estimate doesn’t guarantee reuse.",
  ]
    .filter(Boolean)
    .join(". ");
  return {
    detail,
    content: (
      <>
        {context && <span>Ctx {context.label}</span>}
        {time && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              color: "var(--foreground)",
            }}
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            {time}
          </span>
        )}
      </>
    ),
  };
}

export const chipStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  padding: "3px 6px",
  borderRadius: 6,
  whiteSpace: "nowrap",
  fontSize: 12,
  lineHeight: "18px",
  fontVariantNumeric: "tabular-nums",
  color: "var(--muted-foreground)",
  cursor: "help",
  outlineOffset: -2,
} as const;
