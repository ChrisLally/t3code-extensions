import { DndContext, type Modifier } from "@dnd-kit/core";
import { shieldDrag, useShortcutDrag } from "./ShortcutStrip";
import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVerticalIcon } from "lucide-react";
import { MenuCheckboxItem, MenuItem } from "~/components/ui/menu";
import { type SidebarAction, useSidebarActions } from "~/plugins/views";
import { ViewIcon } from "./ViewIcon";

/**
 * Row padding that leaves a column for the grip. The dots fill only the middle of their 12px icon,
 * so this shows about 7px before them and 5px after.
 */
const gripColumn = { paddingInlineStart: "1.125rem" };
/**
 * T3 draws its own rows just above this list, in the same menu. They get the same column, so every
 * icon lines up.
 */
const alignRowsAbove = `[data-slot="menu-checkbox-item"]:has(~ [data-plugin-shortcuts]) {
  padding-inline-start: ${gripColumn.paddingInlineStart};
}`;

/** Moves rows only up and down, within the list. */
const withinList: Modifier = ({ transform, draggingNodeRect: row, containerNodeRect: list }) => ({
  ...transform,
  x: 0,
  y:
    row && list
      ? Math.min(Math.max(transform.y, list.top - row.top), list.bottom - row.bottom)
      : transform.y,
});

function ShortcutRow({
  item,
  movable,
  onVisible,
}: {
  item: SidebarAction;
  movable: boolean;
  onVisible: (visible: boolean) => void;
}) {
  const { listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: item.id, disabled: !movable });
  return (
    <MenuCheckboxItem
      ref={setNodeRef}
      style={{
        ...(movable && gripColumn),
        transform: CSS.Translate.toString(transform),
        transition,
      }}
      className={isDragging ? "relative z-10 bg-popover shadow-sm" : "relative"}
      indicatorPlacement="end"
      checked={item.sidebar}
      onCheckedChange={onVisible}
    >
      {movable && (
        // Covers the icon too, to be easier to grab. A press without a drag still toggles the row.
        <span
          ref={setActivatorNodeRef}
          {...listeners}
          // The menu sees no hovering outside this row while the pointer is down.
          onPointerDownCapture={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
          aria-hidden
          className="absolute inset-y-0 start-0 flex cursor-grab touch-none items-center text-muted-foreground/60 hover:text-foreground active:cursor-grabbing"
          style={{ width: "2rem", paddingInlineStart: "0.25rem" }}
        >
          <GripVerticalIcon className="size-3" />
        </span>
      )}
      <span className="flex items-center gap-2 text-muted-foreground [&_svg]:size-3.5">
        {/* One width for every kind of icon, so labels line up. */}
        <span className="flex size-3.5 shrink-0 items-center justify-center">
          <ViewIcon id={item.id} className="size-3.5" />
        </span>
        <span className="text-foreground">{item.view.title}</span>
      </span>
    </MenuCheckboxItem>
  );
}

/** Plugin shortcuts share one saved order. T3's own entries have a fixed order and stay above. */
export function SidebarItems({ manage }: { manage: () => void }) {
  const { actions, setVisible, move } = useSidebarActions();
  const drag = useShortcutDrag(move);
  const items = actions.filter((item) => item.defaultSidebar || item.sidebarConfigured);
  const movable = items.length > 1;
  return (
    <>
      <DndContext {...drag} modifiers={[withinList]} onDragStart={shieldDrag}>
        <SortableContext items={items.map((item) => item.id)}>
          <div data-plugin-shortcuts>
            {items.map((item) => (
              <ShortcutRow
                key={item.id}
                item={item}
                movable={movable}
                onVisible={(visible) => setVisible(item.id, visible)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <MenuItem onClick={manage} {...(movable && { style: gripColumn })}>
        Manage plugin views…
      </MenuItem>
      {movable && <style>{alignRowsAbove}</style>}
    </>
  );
}
