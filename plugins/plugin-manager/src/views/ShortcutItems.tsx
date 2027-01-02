import type { ReactNode } from "react";
import {
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemIndicator,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from "~/components/ui/menu";
import { pluginDisplayName } from "~/plugins/catalog";
import { usePluginState } from "~/plugins/managerHost";
import type { ViewPlace } from "~/plugins/types";
import { updateViewChoice, useSidebarActions, type PluginSurfaceId } from "~/plugins/views";
import { destinations } from "./ViewControls";

export function ShortcutItems({
  id,
  chatOpen,
  open,
  manage,
  checklist,
}: {
  id: PluginSurfaceId;
  chatOpen: boolean;
  open: (place: ViewPlace) => void;
  manage: () => void;
  checklist: ReactNode;
}) {
  const { actions, visible, setVisible, move } = useSidebarActions();
  const { rows } = usePluginState();
  const item = actions.find((action) => action.id === id);
  if (!item) return null;
  const { view, pluginId, sidebarOpens } = item;
  const row = rows.find((candidate) => candidate.id === pluginId);
  const places = destinations.filter(({ value }) => view.places.includes(value));
  const index = visible.findIndex((action) => action.id === id);
  // Dragging needs a pointer and can't reach shortcuts under the … button.
  const moves = [
    { label: "Move to start", to: 0 },
    { label: "Move left", to: index - 1 },
    { label: "Move right", to: index + 1 },
  ];
  return (
    <>
      {places.map(({ value, label }) => {
        const needsChat = !chatOpen && (view.needsChat || value === "panel");
        const action = places.length > 1 ? `Open in ${label.toLowerCase()}` : "Open";
        return (
          <MenuItem key={value} disabled={needsChat} onClick={() => open(value)}>
            {needsChat ? `${action} (open a chat first)` : action}
          </MenuItem>
        );
      })}
      <MenuSeparator />
      {places.length > 1 && (
        <MenuSub>
          <MenuSubTrigger>Shortcut opens in</MenuSubTrigger>
          <MenuSubPopup>
            <MenuRadioGroup
              value={sidebarOpens}
              onValueChange={(next: ViewPlace) => updateViewChoice(id, { sidebarOpens: next })}
            >
              {places.map(({ value, label }) => (
                <MenuRadioItem key={value} value={value} closeOnClick>
                  <span className="flex flex-1 items-center justify-between gap-3">
                    {label}
                    <MenuRadioItemIndicator />
                  </span>
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuSubPopup>
        </MenuSub>
      )}
      {index >= 0 &&
        visible.length > 1 &&
        moves.map(({ label, to }) => {
          const target = visible[to];
          return (
            <MenuItem
              key={label}
              disabled={!target || to === index}
              onClick={() => target && move(id, target.id)}
            >
              {label}
            </MenuItem>
          );
        })}
      <MenuItem onClick={() => setVisible(id, false)}>Hide from sidebar</MenuItem>
      <MenuSeparator />
      <MenuItem onClick={manage}>Manage {row ? pluginDisplayName(row) : view.title}…</MenuItem>
      <MenuSub>
        <MenuSubTrigger>Sidebar shortcuts</MenuSubTrigger>
        <MenuSubPopup>{checklist}</MenuSubPopup>
      </MenuSub>
    </>
  );
}
