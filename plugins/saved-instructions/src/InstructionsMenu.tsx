import { useRef, useState } from "react";
import type { PluginComposerProps } from "t3code-plugins-sdk/types";
import { Button } from "~/components/ui/button";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "~/components/ui/menu";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { toastManager } from "~/components/ui/toast";
import { readComposerDraftPrompt } from "~/composerDraftStore";
import { read, textToAppend, type Instruction } from "./instructions";

const settings = "Settings → Plugins → Saved Instructions → Settings";

function load(): { items: Instruction[]; message: string | null } {
  try {
    const items = read(localStorage);
    return {
      items,
      message: items.length ? null : `No saved instructions yet. Add one in ${settings}.`,
    };
  } catch {
    return {
      items: [],
      message: `Your saved instructions can’t be read. Nothing was changed. Open ${settings} to fix this.`,
    };
  }
}

export function InstructionsMenu({
  environmentId,
  threadId,
  draftId,
  insertTextAtEnd,
}: PluginComposerProps) {
  const [{ items, message }, setSaved] = useState(load);
  const inserted = useRef(false);
  const insert = ({ name, text }: Instruction) => {
    const target = threadId === null ? draftId : { environmentId, threadId };
    inserted.current =
      target !== null && insertTextAtEnd(textToAppend(readComposerDraftPrompt(target), text));
    if (!inserted.current)
      toastManager.add({
        type: "error",
        title: `“${name}” wasn’t added`,
        description: "Your message can’t be edited right now. Try again in a moment.",
      });
  };
  return (
    <Menu
      onOpenChange={(open) => {
        if (!open) return;
        inserted.current = false;
        setSaved(load());
      }}
    >
      <SharedTooltipTrigger
        label="Saved instructions"
        render={
          <MenuTrigger
            render={
              <Button type="button" variant="ghost" size="icon-sm" aria-label="Saved instructions" />
            }
          />
        }
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM7 11h10M7 15h6M7 7h8" />
        </svg>
      </SharedTooltipTrigger>
      {/* A successful insertion already moves focus to the end of the draft. Calling focus() would
          restore the caret from before it, and the menu’s default would focus this button. */}
      <MenuPopup align="start" className="max-w-72" finalFocus={() => !inserted.current}>
        {message && <p className="px-2 py-1 text-sm text-muted-foreground">{message}</p>}
        {items.map((item) => (
          <MenuItem key={item.id} onClick={() => insert(item)}>
            <span className="truncate">{item.name}</span>
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  );
}
