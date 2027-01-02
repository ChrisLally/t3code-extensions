import { useRef, useState } from "react";
import type { PluginComposerProps } from "t3code-plugins-sdk/types";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from "~/components/ui/dialog";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "~/components/ui/menu";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { toastManager } from "~/components/ui/toast";
import { readComposerDraftPrompt } from "~/composerDraftStore";
import { InstructionsView } from "./InstructionsView";
import { textToAppend, type Instruction } from "./instructions";
import { useInstructions } from "./store";

export function InstructionsMenu({
  environmentId,
  threadId,
  draftId,
  insertTextAtEnd,
  focus,
}: PluginComposerProps) {
  const items = useInstructions();
  const message = !items
    ? "Your saved instructions can’t be read. Nothing was changed. Choose Edit instructions to fix this."
    : items.length
      ? null
      : "No saved instructions yet. Choose Edit instructions to add one.";
  const [managing, setManaging] = useState(false);
  // True when the menu closes because focus is going to the draft or the dialog.
  const leaving = useRef(false);
  const insert = ({ name, text }: Instruction) => {
    const target = threadId === null ? draftId : { environmentId, threadId };
    leaving.current =
      target !== null && insertTextAtEnd(textToAppend(readComposerDraftPrompt(target), text));
    if (!leaving.current)
      toastManager.add({
        type: "error",
        title: `“${name}” wasn’t added`,
        description: "Your message can’t be edited right now. Try again in a moment.",
      });
  };
  return (
    <>
      <Menu
        onOpenChange={(open) => {
          if (open) leaving.current = false;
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
        <MenuPopup align="start" className="max-w-72" finalFocus={() => !leaving.current}>
          {message && <p className="px-2 py-1 text-sm text-muted-foreground">{message}</p>}
          {items?.map((item) => (
            <MenuItem key={item.id} onClick={() => insert(item)}>
              <span className="truncate">{item.name}</span>
            </MenuItem>
          ))}
          <MenuSeparator />
          <MenuItem
            onClick={() => {
              leaving.current = true;
              setManaging(true);
            }}
          >
            Edit instructions
          </MenuItem>
        </MenuPopup>
      </Menu>
      {/* Plugins can't open their own views, so this shows the same component in a dialog. */}
      <Dialog open={managing} onOpenChange={setManaging}>
        <DialogPopup
          finalFocus={() => {
            focus();
            return false;
          }}
        >
          <DialogHeader>
            <DialogTitle>Saved Instructions</DialogTitle>
          </DialogHeader>
          <DialogPanel>
            <InstructionsView place="dialog" />
          </DialogPanel>
        </DialogPopup>
      </Dialog>
    </>
  );
}
