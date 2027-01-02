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

/**
 * Reports how many shortcuts fit beside the row's other items. Icon buttons are 2rem wide and can
 * shrink to 1.5rem, the size T3 uses when this row is tight. Items that grow, such as undo, only
 * get leftover space, so the buttons keep their full size to leave one button's width for it.
 */
function observeRoom(row: HTMLElement, report: (room: number) => void) {
  const measure = () => {
    const rem = parseFloat(getComputedStyle(row.ownerDocument.documentElement).fontSize);
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const others = [...row.querySelectorAll(":scope > :not([data-plugin-shortcut])")].map((item) =>
      getComputedStyle(item),
    );
    const size = others.some((item) => item.flexGrow !== "0") ? 2 * rem : 1.5 * rem;
    const taken = others.reduce(
      (total, item) => total + gap + (item.flexShrink === "0" ? 2 * rem : size),
      0,
    );
    report(Math.floor((row.clientWidth + gap - taken) / (size + gap)));
  };
  const resize = new ResizeObserver(measure);
  const items = new MutationObserver(measure);
  resize.observe(row);
  items.observe(row, { childList: true });
  measure();
  return () => {
    resize.disconnect();
    items.disconnect();
  };
}

function SortableShortcut({ item }: { item: Shortcut }) {
  const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
  return (
    <SidebarMenuItem
      ref={setNodeRef}
      {...listeners}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={isDragging ? "z-10 min-w-0 *:max-w-full" : "min-w-0 *:max-w-full"}
      data-plugin-shortcut=""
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
  const [room, setRoom] = useState(0);
  // A ref measures before the first paint. It must stay the same function between renders.
  const [marker] = useState(() => (node: HTMLLIElement | null) => {
    if (node?.parentElement) return observeRoom(node.parentElement, setRoom);
  });
  // The … button takes one place.
  const count = items.length <= room ? items.length : Math.max(0, room - 1);
  const inline = items.slice(0, count);
  const overflow = items.slice(count);
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (over && active.id !== over.id) move(String(active.id), String(over.id));
  };
  return (
    <>
      <li ref={marker} hidden data-plugin-shortcut="" />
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
        <SidebarMenuItem
          className="min-w-0 *:max-w-full"
          data-plugin-shortcut=""
          data-sidebar-entry="plugin-overflow"
        >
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
