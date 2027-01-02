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
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemIndicator,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from "~/components/ui/menu";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { pluginDisplayName } from "~/plugins/catalog";
import { usePluginState } from "~/plugins/managerHost";
import type { ViewPlace } from "~/plugins/types";
import { updateViewChoice, useSidebarActions, type PluginSurfaceId } from "~/plugins/views";
import { InstalledLogo } from "../shared/ChosenIcon";
import { PluginLogo } from "../shared/PluginLogo";
import { destinations } from "./ViewControls";
import { ViewIcon } from "./ViewIcon";

const placeIcons = { panel: PanelRightIcon, dialog: AppWindowIcon };
const headingIcon = "size-3.5 shrink-0";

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
  const { view, pluginId, sidebarOpens } = item;
  const severalViews = actions.filter((action) => action.pluginId === pluginId).length > 1;
  const places = destinations.filter(({ value }) => view.places.includes(value));
  return (
    <ShortcutMenuItems
      id={id}
      pluginId={pluginId}
      view={{ id, title: view.title, severalViews }}
      manage={manage}
      visible={visible}
      move={move}
      hide={() => setVisible(id, false)}
      hideLabel="Hide from sidebar"
      checklist={checklist}
    >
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
            <span className="flex-1 whitespace-nowrap">Open by default in</span>
            <span className="whitespace-nowrap text-xs text-muted-foreground">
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
    </ShortcutMenuItems>
  );
}

export function ShortcutMenuItems({
  id,
  pluginId,
  view,
  manage,
  visible,
  move,
  hide,
  hideLabel,
  children,
  checklist,
}: {
  id: string;
  pluginId: string;
  view?: { id: PluginSurfaceId; title: string; severalViews: boolean };
  manage: () => void;
  visible: readonly { id: string }[];
  move: (id: string, target: string) => void;
  hide: () => void;
  hideLabel: string;
  children?: ReactNode;
  checklist?: ReactNode;
}) {
  const { rows } = usePluginState();
  const row = rows.find((candidate) => candidate.id === pluginId);
  const name = row ? pluginDisplayName(row) : (view?.title ?? pluginId);
  const index = visible.findIndex((action) => action.id === id);
  // Dragging needs a pointer and can't reach shortcuts under the … button.
  const moves = [
    { label: "Move to start", to: 0 },
    { label: "Move left", to: index - 1 },
    { label: "Move right", to: index + 1 },
  ];
  return (
    <div className="relative">
      <MenuGroup>
        <MenuGroupLabel className="flex items-center gap-2 py-2 pe-10">
          {/* As wide as the item icons below, so the names line up. */}
          <span className="-mx-0.5 flex w-4 shrink-0 justify-center">
            <InstalledLogo id={pluginId} className={headingIcon}>
              {view && !row?.icon ? (
                <ViewIcon id={view.id} className={headingIcon} />
              ) : (
                row && <PluginLogo row={row} className={headingIcon} />
              )}
            </InstalledLogo>
          </span>
          <span className="flex min-w-0 max-w-48 gap-2">
            <span className="truncate">{name}</span>
            {view?.severalViews && view.title !== name && (
              <span className="truncate font-normal">{view.title}</span>
            )}
          </span>
        </MenuGroupLabel>
        <MenuSeparator />
        {children}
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
        <MenuItem onClick={hide}>
          <EyeOffIcon aria-hidden />
          {hideLabel}
        </MenuItem>
      </MenuGroup>
      {checklist && (
        <>
          <MenuSeparator />
          <MenuSub>
            <MenuSubTrigger>
              <ListChecksIcon aria-hidden />
              Sidebar shortcuts
            </MenuSubTrigger>
            <MenuSubPopup>{checklist}</MenuSubPopup>
          </MenuSub>
        </>
      )}
      {/* Shown in the heading, but last here so arrow keys start at the first action. */}
      <SharedTooltipTrigger
        render={
          <MenuItem
            aria-label="Plugin settings"
            label="Plugin settings"
            className="absolute end-0 top-0.5"
            onClick={manage}
          />
        }
        label="Plugin settings"
      >
        <SettingsIcon aria-hidden />
      </SharedTooltipTrigger>
    </div>
  );
}
