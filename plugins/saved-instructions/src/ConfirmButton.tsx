import { useRef, useState, type ComponentProps, type RefObject } from "react";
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

type Question = {
  title: string;
  description: string;
  confirm: string;
  cancel?: string;
  onConfirm: () => void;
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirm,
  cancel = "Cancel",
  onConfirm,
  finalFocus,
}: Question & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  finalFocus?: ComponentProps<typeof AlertDialogPopup>["finalFocus"];
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogPopup {...(finalFocus && { finalFocus })}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" />}>{cancel}</AlertDialogClose>
          <Button variant="destructive" onClick={onConfirm}>
            {confirm}
          </Button>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}

export function ConfirmButton({
  title,
  description,
  confirm,
  cancel,
  onConfirm,
  focusAfter,
  ...button
}: Omit<ComponentProps<typeof Button>, "onClick" | "title"> &
  Question & {
    /** Confirming usually removes this button, so focus moves here instead. */
    focusAfter: RefObject<HTMLElement | null>;
  }) {
  const [open, setOpen] = useState(false);
  const confirmed = useRef(false);
  return (
    <>
      <Button
        type="button"
        size="sm"
        {...button}
        onClick={() => {
          confirmed.current = false;
          setOpen(true);
        }}
      />
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={title}
        description={description}
        confirm={confirm}
        {...(cancel && { cancel })}
        onConfirm={() => {
          confirmed.current = true;
          setOpen(false);
          onConfirm();
        }}
        finalFocus={() => (confirmed.current && focusAfter.current) || true}
      />
    </>
  );
}
