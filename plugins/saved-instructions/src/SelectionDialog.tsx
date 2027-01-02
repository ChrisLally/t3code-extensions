import { useRef } from "react";
import {
  Dialog,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from "~/components/ui/dialog";
import { ConfirmDialog } from "./ConfirmButton";
import { InstructionForm, Unreadable } from "./InstructionsView";
import { closeSelection, replaceDraft, useDraft, useInstructions, useSelected } from "./store";

/** What “Save as instruction” opens. Selection actions can't show anything themselves. */
export function SelectionDialog() {
  const selected = useSelected();
  const draft = useDraft();
  const items = useInstructions();
  const nameField = useRef<HTMLInputElement>(null);
  const close = (open: boolean) => {
    if (!open) closeSelection();
  };
  return (
    <>
      <ConfirmDialog
        open={selected?.asking === true}
        onOpenChange={close}
        title="Replace your unfinished instruction?"
        description="You have unsaved changes in Saved Instructions. Replacing them with the selected text loses what you typed."
        confirm="Replace"
        cancel="Keep editing"
        onConfirm={() => selected && replaceDraft(selected.text)}
        finalFocus={() => nameField.current ?? true}
      />
      <Dialog open={selected?.asking === false} onOpenChange={close}>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Save as instruction</DialogTitle>
          </DialogHeader>
          <DialogPanel>
            {!items ? (
              <Unreadable focusAfter={nameField} />
            ) : (
              draft && (
                <InstructionForm
                  draft={draft}
                  autoFocus
                  nameRef={nameField}
                  focusAfter={nameField}
                />
              )
            )}
          </DialogPanel>
        </DialogPopup>
      </Dialog>
    </>
  );
}
