import { useState } from "react";
import { useProjectFilePickerQuery } from "~/components/files/projectFilesQueryState";
import { Button } from "~/components/ui/button";
import {
  Combobox,
  ComboboxTrigger,
  ComboboxPopup,
  ComboboxSearchInput,
  ComboboxList,
  ComboboxItem,
} from "~/components/ui/combobox";
import { SelectButton } from "~/components/ui/select";
import { Toggle, ToggleGroup } from "~/components/ui/toggle-group";
import type { HeaderProps } from "./Reader";
import { fileChoices, markdownPath } from "./path";

type OptionsProps = Pick<HeaderProps, "environmentId" | "cwd" | "recent"> & { query: string };

function WorkspaceOptions(props: OptionsProps) {
  const query = props.query.trim();
  const result = useProjectFilePickerQuery(props.environmentId, props.cwd, query, 200);
  const pending = result.isPending || (!result.error && result.matchedQuery !== query);
  return (
    <Options
      {...props}
      pending={pending}
      error={result.error}
      entries={pending || result.error ? [] : result.entries}
    />
  );
}

function Options({
  recent,
  query,
  entries,
  pending,
  error,
}: OptionsProps & {
  entries: readonly { path: string }[];
  pending?: boolean;
  error?: string | null;
}) {
  const paths = fileChoices(query, recent, entries);
  return (
    <>
      <ComboboxList scrollAreaClassName="max-h-64">
        {paths.map((path) => (
          <ComboboxItem value={path} key={path}>
            <span style={{ overflowWrap: "anywhere" }}>{path}</span>
            <small style={{ marginInlineStart: "auto", opacity: 0.65 }}>
              {recent.includes(path)
                ? "Recent"
                : entries.some((item) => item.path === path)
                  ? ""
                  : markdownPath(query) === path
                    ? "Open path"
                    : "Suggested"}
            </small>
          </ComboboxItem>
        ))}
      </ComboboxList>
      {(error || pending || !paths.length) && (
        <small role="status" style={{ display: "block", padding: "6px 12px" }}>
          {error ||
            (pending ? "Searching…" : "No matches. Enter a relative .md or .markdown path.")}
        </small>
      )}
    </>
  );
}

export function Header({
  environmentId,
  cwd,
  path,
  recent,
  open,
  refresh,
  pending,
  source,
  setSource,
}: HeaderProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const options = { environmentId, cwd, query, recent };
  // T3's search is already ranked. A second substring filter would hide fuzzy matches.
  const behavior = { filter: null, autoHighlight: true };
  return (
    <header style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
      <Combobox<string>
        {...behavior}
        open={expanded}
        onOpenChange={(next) => {
          setExpanded(next);
          if (!next) setQuery("");
        }}
        inputValue={query}
        onInputValueChange={setQuery}
        value={null}
        onValueChange={(next) => {
          if (next) {
            open(next);
            setExpanded(false);
            setQuery("");
          }
        }}
      >
        <ComboboxTrigger
          aria-label={"Choose Markdown file, " + path}
          title={path}
          render={<SelectButton size="sm" style={{ flex: "1 1 100px", minWidth: 0 }} />}
        >
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {path}
          </span>
        </ComboboxTrigger>
        <ComboboxPopup align="start" style={{ width: "min(26rem, var(--available-width))" }}>
          <ComboboxSearchInput
            aria-label="Find Markdown file"
            placeholder="Search or enter a relative Markdown path…"
            maxLength={256}
          />
          {expanded &&
            (typeof useProjectFilePickerQuery === "function" ? (
              <WorkspaceOptions {...options} />
            ) : (
              <Options
                {...options}
                entries={[]}
                error="Update the frontend for workspace search. You can open a relative path now."
              />
            ))}
        </ComboboxPopup>
      </Combobox>
      <Button
        size="sm"
        variant="ghost"
        disabled={pending}
        aria-label="Refresh file"
        title="Refresh file"
        onClick={() => refresh()}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 11a9 9 0 0 1 15.4-5.4L21 8m0-5v5h-5M21 13a9 9 0 0 1-15.4 5.4L3 16m0 5v-5h5" />
        </svg>
      </Button>
      <ToggleGroup
        aria-label="Markdown view"
        value={[source ? "source" : "preview"]}
        onValueChange={([view]) => {
          if (view) setSource(view === "source");
        }}
      >
        <Toggle value="preview">Preview</Toggle>
        <Toggle value="source">Source</Toggle>
      </ToggleGroup>
    </header>
  );
}
