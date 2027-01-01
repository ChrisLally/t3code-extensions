import { MenuItem, MenuGroup, MenuGroupLabel } from "~/components/ui/menu";
import { PluginViewIcon } from "./PluginViewIcon";
import type { ViewAction } from "~/plugins/managerSession";

export function PanelItems({
  items,
  place,
}: {
  items: readonly ViewAction[];
  place: "menu" | "launcher";
}) {
  const rows = items.map((item) =>
    place === "menu" ? (
      <MenuItem key={item.id} onClick={item.onClick}>
        <PluginViewIcon id={item.id} className="size-3.5" />
        {item.title}
      </MenuItem>
    ) : (
      <button
        key={item.id}
        type="button"
        data-surface-row={item.id}
        onClick={item.onClick}
        className="flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-(--control-radius) px-2.5 text-left text-sm transition-colors hover:bg-accent/60 focus-visible:bg-accent/60"
      >
        <PluginViewIcon id={item.id} />
        <span className="min-w-0 flex-1 truncate">{item.title}</span>
      </button>
    ),
  );
  if (rows.length < 2) return rows;
  return place === "menu" ? (
    <MenuGroup>
      <MenuGroupLabel>Plugin views</MenuGroupLabel>
      {rows}
    </MenuGroup>
  ) : (
    <>
      <h4 className="mt-2 px-2.5 text-xs font-medium text-muted-foreground">Plugin views</h4>
      {rows}
    </>
  );
}
