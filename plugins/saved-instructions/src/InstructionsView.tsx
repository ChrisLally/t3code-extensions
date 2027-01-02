import { useEffect, useId, useRef, useState, type RefObject } from "react";
import type { PluginViewProps } from "t3code-plugins-sdk/types";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { toastManager } from "~/components/ui/toast";
import { ConfirmButton } from "./ConfirmButton";
import { key, remove, save, type Instruction } from "./instructions";
import {
  change,
  isChanged,
  newDraft,
  setDraft,
  useDraft,
  useInstructions,
  type Draft,
} from "./store";

function attempt(failure: string, apply: (storage: Storage) => void) {
  try {
    change(apply);
    return true;
  } catch (error) {
    toastManager.add({
      type: "error",
      title: failure,
      description: error instanceof Error ? error.message : String(error),
    });
    return false;
  }
}

export function InstructionsView({ place }: Pick<PluginViewProps, "place">) {
  const items = useInstructions();
  const draft = useDraft();
  // Only a form opened here takes focus. One restored after a chat switch must not.
  const [opened, setOpened] = useState(false);
  const addButton = useRef<HTMLButtonElement>(null);
  const open = (next: Draft) => {
    setOpened(true);
    setDraft(next);
  };
  return (
    // The dialog brings its own padding.
    <div className={`mx-auto w-full max-w-2xl text-sm ${place === "panel" ? "p-4" : ""}`}>
      {!items ? (
        <Unreadable focusAfter={addButton} />
      ) : draft ? (
        <InstructionForm draft={draft} autoFocus={opened} focusAfter={addButton} />
      ) : (
        <InstructionList items={items} open={open} addButton={addButton} />
      )}
    </div>
  );
}

export function Unreadable({ focusAfter }: { focusAfter: RefObject<HTMLElement | null> }) {
  return (
    <div className="space-y-3">
      <p role="alert">
        Your saved instructions can’t be read. Nothing was changed. To start again with just the
        example, delete the saved data.
      </p>
      <ConfirmButton
        variant="destructive-outline"
        title="Delete all saved instructions?"
        description="You’ll start again with just the example. You can’t undo this."
        confirm="Delete"
        focusAfter={focusAfter}
        onConfirm={() =>
          attempt("Couldn’t delete the saved data", (storage) => storage.removeItem(key))
        }
      >
        Delete saved data
      </ConfirmButton>
    </div>
  );
}

function InstructionList({
  items,
  open,
  addButton,
}: {
  items: Instruction[];
  open: (draft: Draft) => void;
  addButton: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground">
        Add one to your message with the button beside the attachment button in a chat. Saved on this
        device.
      </p>
      <Button ref={addButton} type="button" size="sm" onClick={() => open(newDraft())}>
        Add instruction
      </Button>
      {items.length ? (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-start gap-3 rounded-lg border p-3">
              <div className="min-w-48 flex-1">
                <p className="font-medium wrap-anywhere">{item.name}</p>
                <p className="line-clamp-3 whitespace-pre-line text-muted-foreground wrap-anywhere">
                  {item.text}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-label={`Edit ${item.name}`}
                  onClick={() => open({ original: item, name: item.name, text: item.text })}
                >
                  Edit
                </Button>
                <ConfirmButton
                  variant="destructive-outline"
                  aria-label={`Delete ${item.name}`}
                  title={`Delete “${item.name}”?`}
                  description="You can’t undo this."
                  confirm="Delete"
                  focusAfter={addButton}
                  onConfirm={() =>
                    attempt("Couldn’t delete the instruction", (storage) =>
                      remove(storage, item.id),
                    )
                  }
                >
                  Delete
                </ConfirmButton>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No saved instructions yet.</p>
      )}
    </div>
  );
}

export function InstructionForm({
  draft,
  autoFocus,
  nameRef,
  focusAfter,
}: {
  draft: Draft;
  autoFocus: boolean;
  nameRef?: RefObject<HTMLInputElement | null>;
  focusAfter: RefObject<HTMLElement | null>;
}) {
  const id = useId();
  const { original, name, text } = draft;
  const finished = useRef(false);
  const finish = () => {
    finished.current = true;
    setDraft(null);
  };
  // The list is back by the time this cleanup runs.
  useEffect(
    () => () => {
      if (finished.current) focusAfter.current?.focus();
    },
    [focusAfter],
  );
  return (
    <form
      className="space-y-4"
      aria-labelledby={`${id}-title`}
      onSubmit={(event) => {
        event.preventDefault();
        const instruction = { id: original.id, name: name.trim(), text };
        if (attempt("Couldn’t save the instruction", (storage) => save(storage, instruction)))
          finish();
      }}
    >
      <h3 id={`${id}-title`} className="font-medium">
        {original.name ? "Edit instruction" : "New instruction"}
      </h3>
      {!original.name && !original.text && (
        <p className="text-muted-foreground">
          You can also ask an agent in any chat to write one in a code block, which keeps its
          formatting. Select the text in its reply, then choose “Save as instruction”.
        </p>
      )}
      <div className="space-y-2">
        <Label htmlFor={`${id}-name`}>Name</Label>
        <Input
          id={`${id}-name`}
          {...(nameRef && { ref: nameRef })}
          autoFocus={autoFocus}
          value={name}
          onChange={(event) => setDraft({ ...draft, name: event.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-text`}>Instruction</Label>
        <Textarea
          id={`${id}-text`}
          rows={6}
          value={text}
          onChange={(event) => setDraft({ ...draft, text: event.target.value })}
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={!name.trim() || !text.trim()}>
          Save
        </Button>
        {isChanged(draft) ? (
          <ConfirmButton
            variant="outline"
            title="Discard your changes?"
            description="What you typed here will be lost."
            confirm="Discard"
            cancel="Keep editing"
            focusAfter={focusAfter}
            onConfirm={finish}
          >
            Cancel
          </ConfirmButton>
        ) : (
          <Button type="button" size="sm" variant="outline" onClick={finish}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
