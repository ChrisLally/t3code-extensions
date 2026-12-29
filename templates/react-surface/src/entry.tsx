import { useState } from "react";
import type { FrontendPlugin, PluginSurfaceProps } from "t3code-plugins-sdk/types";
import { Button } from "~/components/ui/button";

function Surface({ projectName }: PluginSurfaceProps) {
  const [count, setCount] = useState(0);
  return (
    <section style={{ padding: 16, background: "var(--card)", color: "var(--foreground)" }}>
      <p>{projectName ?? "This thread"}</p>
      <Button onClick={() => setCount((value) => value + 1)}>Clicks: {count}</Button>
    </section>
  );
}

export default function activate(): FrontendPlugin {
  return {
    id: "react-surface",
    contribute: { surface: { title: "React surface", Component: Surface } },
  };
}
