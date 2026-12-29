import { useState } from "react";
import type { FrontendPlugin, PluginSurfaceProps } from "t3code-plugins-sdk/types";

function Surface({ projectName }: PluginSurfaceProps) {
  const [count, setCount] = useState(0);
  return (
    <section style={{ padding: 16, background: "var(--card)", color: "var(--foreground)" }}>
      <p>{projectName ?? "This thread"}</p>
      <button
        type="button"
        onClick={() => setCount((value) => value + 1)}
        style={{
          padding: "6px 12px",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          background: "var(--primary)",
          color: "var(--primary-foreground)",
          font: "inherit",
        }}
      >
        Clicks: {count}
      </button>
    </section>
  );
}

export default function activate(): FrontendPlugin {
  return {
    id: "react-surface",
    contribute: { surface: { title: "React surface", Component: Surface } },
  };
}
