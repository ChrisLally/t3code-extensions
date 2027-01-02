import { SearchIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "~/components/ui/badge";
import { InputGroup, InputGroupAddon, InputGroupInput } from "~/components/ui/input-group";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { catalogSearchText, pluginDisplayName } from "~/plugins/catalog";
import {
  readCatalogLogo,
  type CatalogLogo,
  type Choice,
  type Source,
} from "~/plugins/installSource";
import { samePluginOrigin } from "~/plugins/savedSources";
import { PluginLogo } from "../shared/PluginLogo";

function entryLabel(entry: Choice) {
  return pluginDisplayName({ id: entry.name });
}

function PluginCardIcon({ source }: { source: Source }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [loaded, setLoaded] = useState<{ source: Source; logo?: CatalogLogo; error?: string }>();
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- observe the mounted card so large catalogs only fetch visible logos
  useEffect(() => {
    if (!ref.current || loaded?.source === source) return;
    let active = true;
    const observer = new IntersectionObserver(([card]) => {
      if (!card?.isIntersecting) return;
      observer.disconnect();
      void readCatalogLogo(source)
        .then((logo) => {
          if (active && logo) setLoaded({ source, logo });
        })
        .catch((cause) => {
          if (active)
            setLoaded({
              source,
              error: cause instanceof Error ? cause.message : "Could not load plugin logo.",
            });
        });
    });
    observer.observe(ref.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [source, loaded]);
  const logo = loaded?.source === source ? loaded.logo : undefined;
  const artwork = (
    <span
      ref={ref}
      className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/40"
    >
      <PluginLogo card={logo} />
    </span>
  );
  return loaded?.source === source && loaded.error ? (
    <SharedTooltipTrigger render={artwork} label={loaded.error} />
  ) : (
    artwork
  );
}

export type InstalledIds = ReadonlyMap<string, { origin: Source["origin"]; enabled: boolean }>;

export function catalogStatus(entry: Choice, installedIds: InstalledIds) {
  const installed = installedIds.get(entry.name);
  if (!installed) return null;
  if (!samePluginOrigin(installed.origin, entry.source.origin)) return "ID in use";
  return installed.enabled ? "Installed" : "Disabled";
}

export function CatalogCardGrid({
  entries,
  filter,
  onFilterChange,
  installedIds,
  disabled,
  empty,
  onSelect,
}: {
  readonly entries: readonly (Choice & { library?: string })[];
  readonly filter: string;
  readonly onFilterChange: (value: string) => void;
  readonly installedIds: InstalledIds;
  readonly disabled: boolean;
  readonly empty: string;
  readonly onSelect: (entry: Choice) => void;
}) {
  const needle = filter.trim().toLowerCase();
  const matches = entries.filter((entry) =>
    catalogSearchText(entry.name, entryLabel(entry), entry.description, entry.keywords).includes(
      needle,
    ),
  );

  return (
    <div className="space-y-4">
      {(entries.length > 3 || entries.some((entry) => entry.keywords?.length) || !!filter) && (
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Filter plugins"
            placeholder="Filter plugins…"
            value={filter}
            onChange={(event) => onFilterChange(event.target.value)}
          />
        </InputGroup>
      )}
      {matches.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          {needle ? `No plugins match “${filter.trim()}”.` : empty}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3">
          {matches.map((entry) => {
            const installed = catalogStatus(entry, installedIds);
            return (
              <button
                type="button"
                key={JSON.stringify([entry.library, entry.source.label, entry.name])}
                disabled={disabled}
                className="flex min-w-0 cursor-pointer items-start gap-3 rounded-lg border p-4 text-start outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
                onClick={() => onSelect(entry)}
              >
                <PluginCardIcon source={entry.source} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate font-medium">{entryLabel(entry)}</span>
                    {installed && (
                      <Badge size="sm" variant="secondary">
                        {installed}
                      </Badge>
                    )}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {entry.library ?? entry.source.label}
                  </span>
                  {entry.description && (
                    <span className="mt-1.5 line-clamp-2 text-xs text-muted-foreground wrap-anywhere">
                      {entry.description}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
