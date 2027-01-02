import { ImageUpIcon, RotateCcwIcon, SmileIcon } from "lucide-react";
import { Suspense, useRef, useState, type ReactNode } from "react";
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
import {
  IconPickerDialog,
  readIconImage,
  saveViewIconChoice,
  useViewIconChoice,
  type ViewIconChoice,
} from "~/plugins/viewIcons";

export type PluginIcon = { label: string; choice: ViewIconChoice; artwork: ReactNode };

/** A button that shows an icon and opens a menu to change it on this device. */
export function IconPicker({
  installation,
  id,
  title,
  kind,
  pluginIcons,
  className,
  children,
}: {
  installation: string;
  /** A view's ID, or a plugin's ID for its logo. */
  id: string;
  title: string;
  kind: "icon" | "logo";
  pluginIcons: readonly PluginIcon[];
  className?: string;
  children: ReactNode;
}) {
  const [choosing, setChoosing] = useState(false);
  const upload = useRef<HTMLInputElement>(null);
  const choice = useViewIconChoice(installation, id);
  const fail = (error: unknown) =>
    toastManager.add({
      type: "error",
      title: `Could not change the ${kind} for ${title}`,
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
              className={className}
              aria-label={`Change ${kind} for ${title}`}
              title={`Change ${kind}`}
            />
          }
        >
          {children}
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
                    {item.artwork}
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
        aria-label={`Upload the ${kind} for ${title}`}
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
