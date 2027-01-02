import { PencilIcon } from "lucide-react";
import type { ReactNode } from "react";
import { usePluginState } from "~/plugins/managerHost";
import { ChosenIcon, InstalledLogo, usePluginViews } from "../shared/ChosenIcon";
import { IconPicker, type PluginIcon } from "../shared/IconPicker";

/** The large logo on a plugin's page. `children` is the author's. */
export function LogoPicker({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const { catalog } = usePluginState();
  const views = usePluginViews(id);
  if (!catalog) return children;
  const seen = new Set<unknown>();
  const pluginIcons: PluginIcon[] = [];
  for (const { id: view, title: label, icon } of views) {
    if (!icon || seen.has(icon)) continue;
    seen.add(icon);
    const choice = { kind: "view", view } as const;
    pluginIcons.push({
      label,
      choice,
      artwork: <ChosenIcon pluginId={id} choice={choice} className="size-4" fallback={null} />,
    });
  }
  return (
    <IconPicker
      installation={catalog.installation}
      id={id}
      title={title}
      kind="logo"
      pluginIcons={pluginIcons}
      className="relative size-16 shrink-0 rounded-xl sm:size-16"
    >
      <InstalledLogo id={id} className="size-10 shrink-0">
        {children}
      </InstalledLogo>
      <span
        aria-hidden
        className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full border bg-background text-muted-foreground"
      >
        <PencilIcon className="size-3" />
      </span>
    </IconPicker>
  );
}
