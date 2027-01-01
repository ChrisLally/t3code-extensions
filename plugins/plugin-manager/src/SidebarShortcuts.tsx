import { EllipsisIcon } from "lucide-react";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "~/components/ui/menu";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { SidebarMenuButton, SidebarMenuItem } from "~/components/ui/sidebar";
import { PluginViewIcon } from "./PluginViewIcon";
import type { Shortcut } from "~/plugins/managerSession";
export function SidebarShortcuts({ items }: { items: readonly Shortcut[] }) {
  const labelOf = (item: Shortcut) =>
    item.disabled ? `${item.title} (open a chat first)` : item.title;
  const inlineLimit = 3;
  const count = items.length > inlineLimit ? inlineLimit - 1 : inlineLimit;
  const inline = items.slice(0, count);
  const overflow = items.slice(count);
  return (
    <>
      {inline.map((item) => (
        <SidebarMenuItem
          key={item.id}
          className="min-w-0 *:max-w-full"
          data-sidebar-entry={item.id}
        >
          <SharedTooltipTrigger
            render={
              <SidebarMenuButton
                aria-label={labelOf(item)}
                // Stays focusable and hoverable so the tooltip can say why it is unavailable.
                aria-disabled={item.disabled || undefined}
                className="aria-disabled:pointer-events-auto aria-disabled:cursor-default"
                onClick={item.onClick}
                size="icon"
              >
                <PluginViewIcon id={item.id} />
              </SidebarMenuButton>
            }
            label={labelOf(item)}
          />
        </SidebarMenuItem>
      ))}
      {overflow.length > 0 && (
        <SidebarMenuItem className="min-w-0 *:max-w-full" data-sidebar-entry="plugin-overflow">
          <Menu>
            <MenuTrigger
              render={
                <SidebarMenuButton aria-label="More plugin actions" size="icon">
                  <EllipsisIcon />
                </SidebarMenuButton>
              }
            />
            <MenuPopup align="start" side="top">
              {overflow.map((item) => (
                <MenuItem key={item.id} disabled={item.disabled} onClick={item.onClick}>
                  <PluginViewIcon id={item.id} />
                  {labelOf(item)}
                </MenuItem>
              ))}
            </MenuPopup>
          </Menu>
        </SidebarMenuItem>
      )}
    </>
  );
}
