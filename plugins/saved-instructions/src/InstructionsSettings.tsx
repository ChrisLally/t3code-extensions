import { useState } from "react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "~/components/ui/alert-dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { toastManager } from "~/components/ui/toast";
import { key, read, remove, save, type Instruction } from "./instructions";

function load() {
  try {
    return read(localStorage);
  } catch {
    return null;
  }
}

export function InstructionsSettings() {
  const [items, setItems] = useState(load);
  const [editing, setEditing] = useState<Instruction | null>(null);

  const attempt = (failure: string, change: () => void) => {
    try {
      change();
      setEditing(null);
    } catch (error) {
      toastManager.add({
        type: "error",
        title: failure,
        description: error instanceof Error ? error.message : String(error),
      });
    }
    setItems(load());
  };

  if (!items)
    return (
      <div className="space-y-3 text-sm">
        <p role="alert">
          Your saved instructions can’t be read. Nothing was changed. To start again with
          just the example, delete the saved data.
        </p>
        <DeleteButton
          label="Delete saved data"
          title="Delete all saved instructions?"
          description="You’ll start again with just the example. You can’t undo this."
          onConfirm={() =>
            attempt("Couldn’t delete the saved data", () => localStorage.removeItem(key))
          }
        />
      </div>
    );

  if (editing)
    return (
      <InstructionForm
        instruction={editing}
        onCancel={() => setEditing(null)}
        onSave={(instruction) =>
          attempt("Couldn’t save the instruction", () => save(localStorage, instruction))
        }
      />
    );

  return (
    <div className="space-y-3 text-sm">
      <p className="text-xs text-muted-foreground">
        Use the button beside the attachment button in a chat to add one to your message. Saved on
        this device.
      </p>
      {items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{item.name}</p>
                <p className="truncate text-xs text-muted-foreground">{item.text}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                aria-label={`Edit ${item.name}`}
                onClick={() => setEditing(item)}
              >
                Edit
              </Button>
              <DeleteButton
                label="Delete"
                ariaLabel={`Delete ${item.name}`}
                title={`Delete “${item.name}”?`}
                onConfirm={() =>
                  attempt("Couldn’t delete the instruction", () => remove(localStorage, item.id))
                }
              />
            </li>
          ))}
        </ul>
      )}
      <Button
        size="sm"
        variant="outline"
        onClick={() => setEditing({ id: `${Date.now()}-${Math.random()}`, name: "", text: "" })}
      >
        Add instruction
      </Button>
    </div>
  );
}

function InstructionForm({
  instruction,
  onCancel,
  onSave,
}: {
  instruction: Instruction;
  onCancel: () => void;
  onSave: (instruction: Instruction) => void;
}) {
  const [name, setName] = useState(instruction.name);
  const [text, setText] = useState(instruction.text);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ id: instruction.id, name: name.trim(), text: text.trim() });
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="saved-instruction-name">Name</Label>
        <Input
          id="saved-instruction-name"
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="saved-instruction-text">Instruction</Label>
        <Textarea
          id="saved-instruction-text"
          rows={5}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={!name.trim() || !text.trim()}>
          Save
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

function DeleteButton({
  label,
  ariaLabel,
  title,
  description = "You can’t undo this.",
  onConfirm,
}: {
  label: string;
  ariaLabel?: string;
  title: string;
  description?: string;
  onConfirm: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        size="sm"
        variant="destructive-outline"
        aria-label={ariaLabel}
        onClick={() => setOpen(true)}
      >
        {label}
      </Button>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setOpen(false);
                onConfirm();
              }}
            >
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
