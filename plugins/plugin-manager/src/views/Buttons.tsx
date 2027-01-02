import { useRef, useState, type RefObject, type MouseEvent as ReactMouseEvent } from "react";
import { Menu, MenuPopup } from "~/components/ui/menu";
import type { PluginButton, PluginButtonsProps } from "~/plugins/PluginButtons";
import { useNavigate } from "@tanstack/react-router";
import { placements, useButtonLayout, type Placement } from "./buttonLayout";
import { ShortcutMenuItems } from "./ShortcutItems";
import { ShortcutStrip, useSortableShortcut, shieldDrag } from "./ShortcutStrip";

// A contribution can return null, several controls, or a button inside a tooltip wrapper.
function singleButton(node: Element) {
  let current = node;
  while (current.childElementCount === 1) {
    current = current.children[0]!;
    if (current.hasAttribute("hidden")) return;
    if (current instanceof current.ownerDocument.defaultView!.HTMLButtonElement) return current;
  }
}

function targetButton(event: ReactMouseEvent<HTMLDivElement>) {
  const button = singleButton(event.currentTarget);
  // React also bubbles events from the plugin's portaled menus and dialogs.
  if (button?.contains(event.target as Node)) return button;
}

function ButtonShortcut({
  item,
  press,
  movable,
  open,
}: {
  item: PluginButton;
  press: RefObject<PointerEvent | null>;
  movable: boolean;
  open: (button: HTMLButtonElement) => void;
}) {
  const { listeners, ref, style, isDragging } = useSortableShortcut(item.id, !movable);
  return (
    <div
      ref={ref}
      style={style}
      data-plugin-action={item.id}
      className={isDragging ? "relative z-10 shrink-0" : "shrink-0 empty:hidden"}
      onPointerDownCapture={(event) => {
        if (
          !movable ||
          !event.isTrusted ||
          !event.isPrimary ||
          event.button !== 0 ||
          !targetButton(event)
        )
          return;
        // Menu triggers open on mouse-down, before the sensor can distinguish a click from a drag.
        press.current = event.nativeEvent;
        listeners?.onPointerDown?.(event);
        event.stopPropagation();
      }}
      onPointerCancelCapture={() => {
        press.current = null;
      }}
      onMouseDownCapture={(event) => {
        if (movable && event.isTrusted && event.button === 0 && targetButton(event))
          event.stopPropagation();
      }}
      onMouseUpCapture={(event) => {
        // shieldDrag blocks mouse-up and click after a drag. For a click, deliver the deferred
        // press before the real release so tooltips, menu triggers and click handlers all work.
        const down = press.current;
        press.current = null;
        const button = targetButton(event);
        if (!down || !button || event.button !== 0 || !button.contains(down.target as Node)) return;
        const view = button.ownerDocument.defaultView!;
        button.dispatchEvent(new view.PointerEvent("pointerdown", down));
        button.dispatchEvent(new view.MouseEvent("mousedown", down));
      }}
      onContextMenu={(event) => {
        if (event.defaultPrevented) return;
        const button = targetButton(event);
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        open(button);
      }}
      onKeyDown={(event) => {
        if (event.defaultPrevented || !event.shiftKey || event.key !== "F10") return;
        const button = singleButton(event.currentTarget);
        if (!button || event.target !== button) return;
        event.preventDefault();
        // Give the plugin's own context menu the same first chance as a right-click.
        button.dispatchEvent(
          new button.ownerDocument.defaultView!.MouseEvent("contextmenu", {
            bubbles: true,
            cancelable: true,
          }),
        );
      }}
    >
      {item.content}
    </div>
  );
}

export function Buttons({ spot, items }: PluginButtonsProps) {
  // Timeline and selection actions keep their inline labels and native selection handling.
  if (spot === "messageActions" || spot === "selectionMenu")
    return items.map((item) => item.content);
  return <ButtonRow spot={spot} items={items} />;
}

function ButtonRow({
  spot,
  items: registered,
}: {
  spot: Placement;
  items: readonly PluginButton[];
}) {
  const navigate = useNavigate();
  const layout = useButtonLayout(spot);
  const placement = placements[spot];
  const rank = (id: string) => {
    const index = layout.order.indexOf(id);
    return index < 0 ? layout.order.length : index;
  };
  const items = registered
    .filter((item) => layout.visible(item.id))
    .sort((a, b) => rank(a.id) - rank(b.id));
  const move = (id: string, target: string) => layout.move(registered, id, target);
  const press = useRef<PointerEvent | null>(null);
  const [buttons, setButtons] = useState<string[]>([]);
  const [observe] = useState(() => (row: HTMLDivElement | null) => {
    if (!row) return;
    const read = () => {
      const ids = Array.from(row.children).flatMap((node) =>
        singleButton(node) ? [node.getAttribute("data-plugin-action")!] : [],
      );
      setButtons((current) =>
        current.length === ids.length && current.every((id, i) => id === ids[i]) ? current : ids,
      );
    };
    const changes = new MutationObserver(read);
    changes.observe(row, { childList: true, subtree: true, attributeFilter: ["hidden"] });
    read();
    return () => changes.disconnect();
  });
  const visible = items.filter((item) => buttons.includes(item.id));
  const [menu, setMenu] = useState<{ id: string; button: HTMLButtonElement; rect: DOMRect }>();
  const selected = visible.find((item) => item.id === menu?.id);
  if (!items.length) return null;
  return (
    <>
      <ShortcutStrip
        items={visible}
        move={move}
        onDragStart={(event) => {
          press.current = null;
          shieldDrag(event);
        }}
      >
        <div className="contents" ref={observe}>
          {items.map((item) => (
            <ButtonShortcut
              key={item.id}
              item={item}
              press={press}
              movable={visible.length > 1 && buttons.includes(item.id)}
              open={(button) =>
                setMenu({ id: item.id, button, rect: button.getBoundingClientRect() })
              }
            />
          ))}
        </div>
      </ShortcutStrip>
      <Menu
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setMenu(undefined);
        }}
      >
        {menu && selected && (
          <MenuPopup
            align="start"
            side={spot === "chatHeader" ? "bottom" : "top"}
            anchor={{ getBoundingClientRect: () => menu.rect }}
            finalFocus={() => menu.button}
            aria-label={`${placement.title} button`}
          >
            <ShortcutMenuItems
              id={selected.id}
              pluginId={selected.pluginId}
              manage={() =>
                void navigate({ to: "/settings/plugins", search: { plugin: selected.pluginId } })
              }
              visible={visible}
              move={move}
              hide={() => layout.setVisible(selected.id, false)}
              hideLabel={`Hide from ${placement.location}`}
            />
          </MenuPopup>
        )}
      </Menu>
    </>
  );
}
