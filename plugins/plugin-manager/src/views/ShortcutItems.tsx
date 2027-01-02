import {
  AppWindowIcon,
  ArrowLeftRightIcon,
  EyeOffIcon,
  ListChecksIcon,
  MousePointerClickIcon,
  PanelRightIcon,
  SettingsIcon,
} from "lucide-react";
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
import type { ViewPlace } from "~/plugins/types";
import { updateViewChoice, useSidebarActions, type PluginSurfaceId } from "~/plugins/views";
import { destinations } from "./ViewControls";

const placeIcons = { panel: PanelRightIcon, dialog: AppWindowIcon };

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
  const item = actions.find((action) => action.id === id);
  if (!item) return null;
  const { view, sidebarOpens } = item;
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
        const Icon = placeIcons[value];
        const action = places.length > 1 ? `Open in ${label.toLowerCase()}` : "Open";
        return (
          <MenuItem key={value} disabled={needsChat} onClick={() => open(value)}>
            <Icon aria-hidden />
            {needsChat ? `${action} (open a chat first)` : action}
          </MenuItem>
        );
      })}
      <MenuSeparator />
      {places.length > 1 && (
        <MenuSub>
          <MenuSubTrigger>
            <MousePointerClickIcon aria-hidden />
            <span className="flex-1">Click opens</span>
            <span className="text-xs text-muted-foreground">
              {places.find(({ value }) => value === sidebarOpens)?.label}
            </span>
          </MenuSubTrigger>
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
      {index >= 0 && visible.length > 1 && (
        <MenuSub>
          <MenuSubTrigger>
            <ArrowLeftRightIcon aria-hidden />
            Move
          </MenuSubTrigger>
          <MenuSubPopup>
            {moves.map(({ label, to }) => {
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
          </MenuSubPopup>
        </MenuSub>
      )}
      <MenuItem onClick={() => setVisible(id, false)}>
        <EyeOffIcon aria-hidden />
        Hide from sidebar
      </MenuItem>
      <MenuSeparator />
      <MenuItem onClick={manage}>
        <SettingsIcon aria-hidden />
        Plugin settings
      </MenuItem>
      <MenuSub>
        <MenuSubTrigger>
          <ListChecksIcon aria-hidden />
          Sidebar shortcuts
        </MenuSubTrigger>
        <MenuSubPopup>{checklist}</MenuSubPopup>
      </MenuSub>
    </>
  );
}
