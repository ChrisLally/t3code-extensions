import { prepareDiff } from "~/plugins/managerDiff";
import { ImageIcon, WrapTextIcon } from "lucide-react";
import { useState } from "react";
import { StyledDiffCodeView } from "~/components/diffs/StyledDiffCodeView";
import { FileSurfaceAction } from "~/components/files/fileSurfaceChrome";
import { Badge } from "~/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { useClientSettings } from "~/hooks/useSettings";
import { useTheme } from "~/hooks/useTheme";
import { useDiffThemeName } from "~/lib/diffRendering";
import { PREFERRED_HIGHLIGHTER } from "~/lib/syntaxHighlighting";
import type { Prepared, Snapshot } from "~/plugins/installSource";

interface PluginDiffViewProps {
  readonly current: Snapshot;
  readonly currentFormat?: "html";
  readonly next: Prepared;
}

export default function PluginDiffView({ current, currentFormat, next }: PluginDiffViewProps) {
  const { resolvedTheme } = useTheme();
  const theme = useDiffThemeName(resolvedTheme);
  const defaultWrap = useClientSettings((settings) => settings.wordWrap);
  const [wordWrap, setWordWrap] = useState(defaultWrap);
  const [diffStyle, setDiffStyle] = useState<"unified" | "split">("unified");

  const { changed, imagesChanged } = prepareDiff(current, next, currentFormat);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2.5">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>{changed.length === 1 ? "1 file changed" : `${changed.length} files changed`}</span>
          {imagesChanged && (
            <Badge size="sm" variant="outline">
              <ImageIcon className="size-3" aria-hidden />
              Images updated
            </Badge>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <ToggleGroup
            aria-label="Diff layout"
            size="sm"
            value={[diffStyle]}
            onValueChange={([value]) => {
              if (value === "unified" || value === "split") setDiffStyle(value);
            }}
          >
            <ToggleGroupItem value="unified">Unified</ToggleGroupItem>
            <ToggleGroupItem value="split">Split</ToggleGroupItem>
          </ToggleGroup>
          <FileSurfaceAction
            label={wordWrap ? "Disable word wrap" : "Enable word wrap"}
            pressed={wordWrap}
            onPress={() => setWordWrap((value) => !value)}
          >
            <WrapTextIcon className="size-3.5" />
          </FileSurfaceAction>
        </div>
      </div>

      {changed.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          {imagesChanged
            ? "Only images changed. Switch to Preview to inspect the updated images."
            : "No text file changes detected."}
        </p>
      ) : (
        <div className="flex min-h-80 flex-1 flex-col overflow-hidden rounded-lg border">
          <StyledDiffCodeView
            className="min-h-0 flex-1 overflow-auto"
            items={changed}
            options={{
              theme,
              themeType: resolvedTheme,
              diffStyle,
              overflow: wordWrap ? "wrap" : "scroll",
              preferredHighlighter: PREFERRED_HIGHLIGHTER,
            }}
          />
        </div>
      )}
    </div>
  );
}
