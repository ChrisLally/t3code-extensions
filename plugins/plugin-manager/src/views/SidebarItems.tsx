import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  type Modifier,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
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

/**
 * Keeps a drag from reaching the menu: the release would toggle a row, and Escape would close the
 * menu. Lasts until the pointer is up, because Escape ends the drag while it is still down.
 */
function shieldMenu({ activatorEvent }: DragStartEvent) {
  const { pointerId } = activatorEvent as PointerEvent;
  const shield = new AbortController();
  const options = { capture: true, signal: shield.signal };
  const stop = (event: Event) => event.stopPropagation();
  window.addEventListener("mouseup", stop, options);
  window.addEventListener("click", stop, options);
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      event.preventDefault();
      // The drag code also listens for Escape on the document, but only after the menu would.
      document.dispatchEvent(new PointerEvent("pointercancel"));
    },
    options,
  );
  const released = (event: PointerEvent) => {
    // The click follows the release.
    if (event.pointerId === pointerId) setTimeout(() => shield.abort(), 50);
  };
  window.addEventListener("pointerup", released, options);
  window.addEventListener("pointercancel", released, options);
}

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
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const items = actions.filter((item) => item.defaultSidebar || item.sidebarConfigured);
  const movable = items.length > 1;
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (over && active.id !== over.id) move(String(active.id), String(over.id));
  };
  return (
    <>
      <DndContext
        // Announcements can't be rendered inside a menu.
        accessibility={{ container: document.body }}
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[withinList]}
        onDragStart={shieldMenu}
        onDragEnd={handleDragEnd}
      >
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
