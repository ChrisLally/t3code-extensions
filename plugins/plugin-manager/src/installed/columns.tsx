import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Menu, MenuCheckboxItem, MenuPopup, MenuTrigger } from "~/components/ui/menu";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";

const optionalColumns = [
  ["version", "Version"],
  ["source", "Source"],
] as const;
export type Column = (typeof optionalColumns)[number][0];

const storageKey = "frontend.plugins.installedColumns";

/** The installed list's optional columns, saved on this device. */
export function useColumns() {
  const [columns, setColumns] = useState<readonly Column[]>(() => {
    const saved = localStorage.getItem(storageKey)?.split(",") ?? [];
    return optionalColumns.map(([id]) => id).filter((id) => saved.includes(id));
  });
  const toggle = (id: Column, visible: boolean) => {
    const next = visible ? [...columns, id] : columns.filter((column) => column !== id);
    localStorage.setItem(storageKey, next.join(","));
    setColumns(next);
  };
  return { columns, toggle };
}

// Lucide's Columns3. Importing it would need a frontend whose built-in copy already does.
const columnsIcon = (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18M15 3v18" />
  </svg>
);

export function ColumnsMenu({ columns, toggle }: ReturnType<typeof useColumns>) {
  return (
    <Menu>
      <SharedTooltipTrigger
        render={
          <MenuTrigger
            render={<Button size="icon-sm" variant="ghost" aria-label="Choose columns" />}
          />
        }
        label="Choose columns"
      >
        {columnsIcon}
      </SharedTooltipTrigger>
      <MenuPopup align="end">
        {optionalColumns.map(([id, label]) => (
          <MenuCheckboxItem
            key={id}
            indicatorPlacement="end"
            checked={columns.includes(id)}
            onCheckedChange={(visible) => toggle(id, visible)}
          >
            {label}
          </MenuCheckboxItem>
        ))}
      </MenuPopup>
    </Menu>
  );
}
