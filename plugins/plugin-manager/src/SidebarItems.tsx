import { MenuItem, MenuCheckboxItem } from "~/components/ui/menu";
import { PluginViewIcon } from "./PluginViewIcon";
import { useSidebarActions } from "~/plugins/views";

export function SidebarItems({ manage }: { manage: () => void }) {
  const { actions, setVisible } = useSidebarActions();
  return (
    <>
      {actions
        .filter((item) => item.defaultSidebar || item.sidebarConfigured)
        .map((item) => (
          <MenuCheckboxItem
            key={item.id}
            indicatorPlacement="end"
            checked={item.sidebar}
            onCheckedChange={(checked) => setVisible(item.id, checked)}
          >
            <span className="flex items-center gap-2 text-muted-foreground [&_svg]:size-3.5">
              <PluginViewIcon id={item.id} />
              <span className="text-foreground">{item.view.title}</span>
            </span>
          </MenuCheckboxItem>
        ))}
      <MenuItem onClick={manage}>Manage plugin views…</MenuItem>
    </>
  );
}
