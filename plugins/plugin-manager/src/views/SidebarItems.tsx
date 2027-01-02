import { MenuItem, MenuCheckboxItem, MenuSeparator } from "~/components/ui/menu";
import { ViewIcon } from "./ViewIcon";
import { useSidebarActions } from "~/plugins/views";

export function SidebarItems({
  manage,
  entry,
}: {
  manage: () => void;
  entry?: string | undefined;
}) {
  const { actions, visible, setVisible, move } = useSidebarActions();
  const index = visible.findIndex((item) => item.id === entry);
  // Dragging needs a pointer and can't reach shortcuts under the … button.
  const moves = [
    { label: "Move to start", to: 0 },
    { label: "Move left", to: index - 1 },
    { label: "Move right", to: index + 1 },
  ];
  return (
    <>
      {actions
        .filter((item) => item.defaultSidebar || item.sidebarConfigured)
        .map((item) => (
          <MenuCheckboxItem
            key={item.id}
            indicatorPlacement="end"
            checked={item.sidebar}
            onCheckedChange={(checked) => setVisible(item.id, checked)}
          >
            <span className="flex items-center gap-2 text-muted-foreground [&_svg]:size-3.5">
              <ViewIcon id={item.id} />
              <span className="text-foreground">{item.view.title}</span>
            </span>
          </MenuCheckboxItem>
        ))}
      {entry && index >= 0 && visible.length > 1 && (
        <>
          <MenuSeparator />
          {moves.map(({ label, to }) => {
            const target = visible[to];
            return (
              <MenuItem
                key={label}
                disabled={!target || to === index}
                onClick={() => target && move(entry, target.id)}
              >
                {label}
              </MenuItem>
            );
          })}
          <MenuSeparator />
        </>
      )}
      <MenuItem onClick={manage}>Manage plugin views…</MenuItem>
    </>
  );
}
