import { chipStyle, reading } from "./Reading";

function Sample() {
  const sample = reading(
    { contextTokens: 68400, contextLimit: 200000, promptCacheExpiresAt: null },
    252,
  )!;
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          borderBottom: "1px solid var(--border)",
          fontSize: 13,
        }}
      >
        <span style={{ color: "var(--muted-foreground)" }}>Atlas</span>
        <span aria-hidden="true" style={{ color: "var(--muted-foreground)" }}>
          ›
        </span>
        <span
          style={{
            flex: 1,
            minWidth: 0,
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            fontWeight: 500,
          }}
        >
          Review inbox filters
        </span>
        <span style={chipStyle} tabIndex={0} title={sample.detail}>
          {sample.content}
        </span>
      </div>
      <div
        role="tooltip"
        style={{
          margin: "6px 14px 16px auto",
          maxWidth: "min(280px, 80%)",
          padding: "8px 12px",
          fontSize: 12,
          lineHeight: 1.5,
          background: "var(--popover)",
          color: "var(--popover-foreground)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          boxShadow: "0 3px 10px #0001",
        }}
      >
        {sample.detail}
      </div>
    </>
  );
}
export default function activate() {
  return {
    id: "cache-clock",
    contribute: {
      views: [
        { id: "main", places: ["panel"], needsChat: true, title: "Cache Clock", Component: Sample },
      ],
    },
  };
}
