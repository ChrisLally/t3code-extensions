import { libraryId, type Library } from "~/plugins/savedSources";

import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";

export function CatalogSelect({
  label,
  libraries,
  value,
  onChange,
}: {
  label: string;
  libraries: Library[];
  value: string;
  onChange: (value: string) => void;
}) {
  const options = [
    { value: "", label: "All catalogs" },
    ...libraries
      .filter((item) => !item.hidden)
      .map((item) => ({ value: libraryId(item), label: item.name })),
  ];
  return (
    <Select items={options} value={value} onValueChange={(next) => onChange(next ?? "")}>
      <SelectTrigger aria-label={label} className="min-w-0 flex-1">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {options.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}
