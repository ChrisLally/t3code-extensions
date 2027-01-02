import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers";
import { horizontalListSortingStrategy, SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReactNode } from "react";

/**
 * Keep a drag release from activating a control and Escape from closing the surrounding menu.
 * Escape ends the drag while the pointer is still down, so wait for the release.
 */
export function shieldDrag({ activatorEvent }: DragStartEvent) {
  const { pointerId } = activatorEvent as PointerEvent;
  const shield = new AbortController();
  const options = { capture: true, signal: shield.signal };
  const stop = (event: Event) => {
    event.stopPropagation();
    // The form's own click guard won't see a drag release on an implicit submit button.
    if (event.type === "click") event.preventDefault();
  };
  window.addEventListener("blur", () => shield.abort(), { signal: shield.signal });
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

type Move = (id: string, target: string) => void;

export function useShortcutDrag(move: Move) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  return {
    accessibility: { container: document.body },
    sensors,
    collisionDetection: closestCenter,
    onDragEnd: ({ active, over }: DragEndEvent) => {
      if (over && active.id !== over.id) move(String(active.id), String(over.id));
    },
  };
}

export function ShortcutStrip({
  items,
  move,
  children,
  onDragStart,
}: {
  items: readonly { id: string }[];
  move: Move;
  children: ReactNode;
  onDragStart?: (event: DragStartEvent) => void;
}) {
  const drag = useShortcutDrag(move);
  return (
    <DndContext
      {...drag}
      {...(onDragStart && { onDragStart })}
      modifiers={[restrictToHorizontalAxis]}
    >
      <SortableContext
        items={items.map((item) => item.id)}
        strategy={horizontalListSortingStrategy}
      >
        {children}
      </SortableContext>
    </DndContext>
  );
}

export function useSortableShortcut(id: string, disabled = false) {
  const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: { draggable: disabled, droppable: disabled },
  });
  return {
    listeners,
    ref: setNodeRef,
    style: { transform: CSS.Translate.toString(transform), transition },
    isDragging,
  };
}
