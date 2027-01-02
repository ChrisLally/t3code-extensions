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

export function ConfirmButton({
  title,
  description,
  confirm,
  cancel = "Cancel",
  onConfirm,
  focusAfter,
  ...button
}: Omit<ComponentProps<typeof Button>, "onClick" | "title"> & {
  title: string;
  description: string;
  confirm: string;
  cancel?: string;
  onConfirm: () => void;
  /** Confirming usually removes this button, so focus moves here instead. */
  focusAfter: RefObject<HTMLButtonElement | null>;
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
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogPopup finalFocus={() => (confirmed.current && focusAfter.current) || true}>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" />}>{cancel}</AlertDialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                confirmed.current = true;
                setOpen(false);
                onConfirm();
              }}
            >
              {confirm}
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
