import { type ReactNode, useState } from "react";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import type { PluginSurfaceId } from "~/plugins/views";
import { LucideGlyph, useIconChoice } from "./iconChoice";
import { glyphs, searchIcons, saveIcon } from "./viewIcons";

const pageSize = 56;
function label(name: string) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
}

export function ViewIconPicker({
  installation,
  id,
  title,
  children,
}: {
  installation: string;
  id: PluginSurfaceId;
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const [failure, setFailure] = useState("");
  const { name, error } = useIconChoice(installation, id);
  const matches = open ? searchIcons(query) : [];
  function choose(next: string | null) {
    try {
      saveIcon(installation, id, next);
      setOpen(false);
    } catch {
      setFailure("Could not save this icon. Check local storage permissions and available space.");
    }
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setQuery("");
        setLimit(pageSize);
        setFailure("");
      }}
    >
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label={`Change icon for ${title}`}
            title="Change icon"
          />
        }
      >
        {name ? <LucideGlyph name={name} className="size-4" /> : children}
      </DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Icon for {title}</DialogTitle>
        </DialogHeader>
        <DialogPanel className="space-y-3">
          <Input
            autoFocus
            type="search"
            aria-label="Search Lucide icons"
            placeholder="Search Lucide icons…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(pageSize);
            }}
          />
          {(failure || error) && (
            <p role="alert" className="text-sm text-destructive">
              {failure || error}
            </p>
          )}
          <div key={query} style={{ height: "min(18rem,40dvh)", overflowY: "auto", padding: 4 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(2.5rem,1fr))",
                gap: 4,
              }}
            >
              {matches.slice(0, limit).map((icon) => {
                const selected = !!name && glyphs.get(icon) === glyphs.get(name);
                return (
                  <Button
                    key={icon}
                    type="button"
                    variant={selected ? "secondary" : "ghost"}
                    aria-label={label(icon)}
                    title={label(icon)}
                    aria-pressed={selected}
                    onClick={() => choose(icon)}
                    size="icon-sm"
                  >
                    <LucideGlyph name={icon} className="size-4" />
                  </Button>
                );
              })}
            </div>
            {!matches.length && (
              <p role="status" className="text-sm text-muted-foreground">
                No matching icons.
              </p>
            )}
            {matches.length > limit && (
              <Button type="button" variant="ghost" onClick={() => setLimit(limit + pageSize)}>
                Show more icons
              </Button>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">
              {name ? label(name) : "Default icon"}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!name && !error}
              onClick={() => choose(null)}
            >
              Reset to default
            </Button>
          </div>
        </DialogPanel>
      </DialogPopup>
    </Dialog>
  );
}
