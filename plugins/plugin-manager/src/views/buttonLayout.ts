import { Array as ArraySchema, String as StringSchema, Struct } from "effect/Schema";
import { useLocalStorage } from "~/hooks/useLocalStorage";
import { usePluginState } from "~/plugins/managerHost";

export const placements = {
  composerActions: { key: "composer", title: "Message box", location: "message box" },
  chatHeader: { key: "chatHeader", title: "Chat header", location: "chat header" },
};
export type Placement = keyof typeof placements;

const ids = ArraySchema(StringSchema);
const schema = Struct({ order: ids, hidden: ids });
const initial: typeof schema.Type = { order: [], hidden: [] };

export function useButtonLayout(spot: Placement) {
  const { catalog } = usePluginState();
  const [layout, save] = useLocalStorage(
    `frontend.plugins.${placements[spot].key}.${catalog!.installation}`,
    initial,
    schema,
  );
  return {
    visible: (id: string) => !layout.hidden.includes(id),
    order: layout.order,
    setVisible: (id: string, show: boolean) =>
      save((current) => {
        const hidden = current.hidden.filter((item) => item !== id);
        return { ...current, hidden: show ? hidden : [...hidden, id] };
      }),
    move: (items: readonly { id: string }[], id: string, target: string) =>
      save((current) => {
        // Retain places for disabled plugins. New buttons follow in registration order.
        const order = [...new Set([...current.order, ...items.map((item) => item.id)])];
        const to = order.indexOf(target);
        const from = order.indexOf(id);
        if (to < 0 || from < 0 || from === to) return current;
        order.splice(from, 1);
        order.splice(to, 0, id);
        return { ...current, order };
      }),
  };
}
