import { ImageUpIcon, RotateCcwIcon, SmileIcon } from "lucide-react";
import { Suspense, useRef, useState } from "react";
import { Button } from "~/components/ui/button";
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from "~/components/ui/menu";
import { toastManager } from "~/components/ui/toast";
import { usePlugins, usePluginState } from "~/plugins/managerHost";
import {
  IconPickerDialog,
  readIconImage,
  saveViewIconChoice,
  useViewIconChoice,
  type ViewIconChoice,
} from "~/plugins/viewIcons";
import { pluginViews, surfacePluginId, type PluginSurfaceId } from "~/plugins/views";
import { ViewIcon, ViewIconArtwork } from "./ViewIcon";

type PluginIcon = { label: string; choice: ViewIconChoice };

/** The plugin's other artwork: its logo, and each different icon its other views use. */
function usePluginIcons(id: PluginSurfaceId): PluginIcon[] {
  const pluginId = surfacePluginId(id);
  const plugin = usePlugins().find((item) => item.id === pluginId);
  const row = usePluginState().rows.find((item) => item.id === pluginId);
  const views = plugin ? pluginViews(plugin) : [];
  const own = views.find((view) => view.id === id.split("/")[1])?.icon;
  const seen = new Set<unknown>([own]);
  const icons: PluginIcon[] = [];
  // Without its own icon, the view already shows the logo.
  if (own && row?.icon) icons.push({ label: "Plugin logo", choice: { kind: "logo" } });
  for (const { id: view, title, icon } of views) {
    if (!icon || seen.has(icon)) continue;
    seen.add(icon);
    icons.push({ label: title, choice: { kind: "view", view } });
  }
  return icons;
}

export function ViewIconPicker({
  installation,
  id,
  title,
}: {
  installation: string;
  id: PluginSurfaceId;
  title: string;
}) {
  const [choosing, setChoosing] = useState(false);
  const upload = useRef<HTMLInputElement>(null);
  const choice = useViewIconChoice(installation, id);
  const pluginIcons = usePluginIcons(id);
  const fail = (error: unknown) =>
    toastManager.add({
      type: "error",
      title: `Could not change the icon for ${title}`,
      description: error instanceof Error ? error.message : String(error),
    });
  const save = (next: ViewIconChoice | null) => {
    try {
      saveViewIconChoice(installation, id, next);
    } catch (error) {
      fail(error);
    }
  };
  const current =
    choice && (choice.kind === "lucide" || choice.kind === "emoji" || choice.kind === "monogram")
      ? choice
      : null;

  return (
    <>
      <Menu>
        <MenuTrigger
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
          <ViewIcon id={id} />
        </MenuTrigger>
        <MenuPopup align="start">
          <MenuItem onClick={() => setChoosing(true)}>
            <SmileIcon aria-hidden />
            Choose icon…
          </MenuItem>
          <MenuItem onClick={() => upload.current?.click()}>
            <ImageUpIcon aria-hidden />
            Upload image…
          </MenuItem>
          {pluginIcons.length > 0 && (
            <>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>From this plugin</MenuGroupLabel>
                {pluginIcons.map((item) => (
                  <MenuItem key={item.label} onClick={() => save(item.choice)}>
                    <ViewIconArtwork id={id} choice={item.choice} />
                    {item.label}
                  </MenuItem>
                ))}
              </MenuGroup>
            </>
          )}
          {choice && (
            <>
              <MenuSeparator />
              <MenuItem onClick={() => save(null)}>
                <RotateCcwIcon aria-hidden />
                Reset to default
              </MenuItem>
            </>
          )}
        </MenuPopup>
      </Menu>
      <input
        ref={upload}
        type="file"
        hidden
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        aria-label={`Upload an icon for ${title}`}
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Choosing the same file again must still fire.
          event.target.value = "";
          if (file) void readIconImage(file).then((src) => save({ kind: "image", src }), fail);
        }}
      />
      {choosing && (
        <Suspense fallback={null}>
          <IconPickerDialog
            // Gray is the closest to the sidebar's own icons.
            current={current ?? { kind: "lucide", name: "blocks", color: "gray" }}
            projectName={title}
            title={`Choose icon for ${title}`}
            open
            onOpenChange={setChoosing}
            onSelect={save}
          />
        </Suspense>
      )}
    </>
  );
}
