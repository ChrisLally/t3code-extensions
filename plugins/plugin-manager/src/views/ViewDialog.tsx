import {
  Dialog,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from "~/components/ui/dialog";
import type { ReactNode } from "react";
export function ViewDialog({
  title,
  html,
  close,
  children,
}: {
  title: string;
  html: boolean;
  close: () => void;
  children: ReactNode;
}) {
  return (
    <Dialog open onOpenChange={(open) => !open && close()}>
      <DialogPopup className={html ? "w-[90vw] sm:max-w-4xl" : undefined}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogPanel className={html ? "flex h-[70dvh] min-h-0 flex-col" : "flex min-h-0 flex-col"}>
          {children}
        </DialogPanel>
      </DialogPopup>
    </Dialog>
  );
}
