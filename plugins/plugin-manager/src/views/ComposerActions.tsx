import {
  useRef,
  useState,
  type ComponentProps,
  type RefObject,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { Menu, MenuPopup } from "~/components/ui/menu";
import type { ComposerAction, ManagerUI } from "~/plugins/managerSession";
import { ShortcutMenuItems } from "./ShortcutItems";
import { ShortcutStrip, useSortableShortcut, shieldDrag } from "./ShortcutStrip";

type Props = ComponentProps<NonNullable<ManagerUI["ComposerActions"]>>;

// A contribution can return null, several controls, or a button inside a tooltip wrapper.
function singleButton(node: Element) {
  let current = node;
  while (current.childElementCount === 1) {
    current = current.children[0]!;
    if (current.hasAttribute("hidden")) return;
    if (current instanceof HTMLButtonElement) return current;
  }
}

function targetButton(event: ReactMouseEvent<HTMLDivElement>) {
  const button = singleButton(event.currentTarget);
  // React also bubbles events from the plugin's portaled menus and dialogs.
  if (event.target instanceof Node && button?.contains(event.target)) return button;
}

function ComposerShortcut({
  item,
  press,
  movable,
  open,
}: {
  item: ComposerAction;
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
      className={isDragging ? "relative z-10 shrink-0" : "shrink-0 not-has-[>:not(:empty)]:hidden"}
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
        if (
          !down ||
          !button ||
          event.button !== 0 ||
          !(down.target instanceof Node) ||
          !button.contains(down.target)
        )
          return;
        button.dispatchEvent(new PointerEvent("pointerdown", down));
        button.dispatchEvent(new MouseEvent("mousedown", down));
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
        button.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
      }}
    >
      {item.content}
    </div>
  );
}

export function ComposerActions({ items, move, hide, manage }: Props) {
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
            <ComposerShortcut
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
            side="top"
            anchor={{ getBoundingClientRect: () => menu.rect }}
            finalFocus={() => menu.button}
            aria-label="Message box button"
          >
            <ShortcutMenuItems
              id={selected.id}
              pluginId={selected.pluginId}
              manage={() => manage(selected.pluginId)}
              visible={visible}
              move={move}
              hide={() => hide(selected.id)}
            />
          </MenuPopup>
        )}
      </Menu>
    </>
  );
}
