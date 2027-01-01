import { useEffect } from "react";
import { toastManager } from "~/components/ui/toast";
import type { DevelopmentNotice } from "~/plugins/managerSession";

export function Notification({ notice }: { notice: DevelopmentNotice }) {
  useEffect(() => {
    const id =
      "error" in notice
        ? toastManager.add({
            type: "error",
            title: notice.name + " update failed",
            description: notice.error,
          })
        : toastManager.add({
            title: notice.name + " has changed",
            description: notice.reload
              ? "JavaScript runs with full frontend access. Save your work before reloading."
              : "Review changes to the plugin format or access before applying.",
            actionProps: notice.reload
              ? { children: "Update and reload", onClick: notice.reload }
              : { children: "View changes", onClick: notice.review },
            ...(notice.reload
              ? {
                  data: {
                    actionLayout: "stacked-end" as const,
                    secondaryActionProps: { children: "View changes", onClick: notice.review },
                  },
                }
              : {}),
            timeout: 0,
          });
    return () => {
      toastManager.close(id);
    };
  }, [notice]);
  return null;
}
