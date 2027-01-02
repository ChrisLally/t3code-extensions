import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers";
import { horizontalListSortingStrategy, SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { EllipsisIcon } from "lucide-react";
import { useState } from "react";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "~/components/ui/menu";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { SidebarMenuButton, SidebarMenuItem } from "~/components/ui/sidebar";
import { ViewIcon } from "./ViewIcon";
import type { Shortcut } from "~/plugins/managerSession";

const labelOf = (item: Shortcut) =>
  item.disabled ? `${item.title} (open a chat first)` : item.title;

function SortableShortcut({ item }: { item: Shortcut }) {
  const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
  return (
    <SidebarMenuItem
      ref={setNodeRef}
      {...listeners}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={isDragging ? "z-10 min-w-0 *:max-w-full" : "min-w-0 *:max-w-full"}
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
            <ViewIcon id={item.id} />
          </SidebarMenuButton>
        }
        label={labelOf(item)}
      />
    </SidebarMenuItem>
  );
}

export function SidebarShortcuts({
  items,
  move,
}: {
  items: readonly Shortcut[];
  move: (id: string, target: string) => void;
}) {
  const [overflowOpen, setOverflowOpen] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const inlineLimit = 3;
  const count = items.length > inlineLimit ? inlineLimit - 1 : inlineLimit;
  const inline = items.slice(0, count);
  const overflow = items.slice(count);
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (over && active.id !== over.id) move(String(active.id), String(over.id));
  };
  return (
    <>
      <DndContext
        // The row is a list, so its announcements can't be rendered inside it.
        accessibility={{ container: document.body }}
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToHorizontalAxis]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={inline.map((item) => item.id)}
          strategy={horizontalListSortingStrategy}
        >
          {inline.map((item) => (
            <SortableShortcut key={item.id} item={item} />
          ))}
        </SortableContext>
      </DndContext>
      {overflow.length > 0 && (
        <SidebarMenuItem className="min-w-0 *:max-w-full" data-sidebar-entry="plugin-overflow">
          <Menu open={overflowOpen} onOpenChange={setOverflowOpen}>
            <MenuTrigger
              render={
                <SidebarMenuButton aria-label="More plugin actions" size="icon">
                  <EllipsisIcon />
                </SidebarMenuButton>
              }
            />
            <MenuPopup align="start" side="top">
              {overflow.map((item) => (
                <MenuItem
                  key={item.id}
                  data-sidebar-entry={item.id}
                  disabled={item.disabled}
                  // An unavailable shortcut can still be moved from its right-click menu.
                  className="data-disabled:pointer-events-auto"
                  onClick={item.onClick}
                  // The sidebar's own menu opens for this entry and replaces this one.
                  onContextMenu={() => setOverflowOpen(false)}
                >
                  <ViewIcon id={item.id} />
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
