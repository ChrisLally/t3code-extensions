import { CodeIcon, LayoutGridIcon, SettingsIcon } from "lucide-react";
import type { ReactNode } from "react";
import { AppRouteModalClose } from "~/components/AppRouteModal";
import { Badge } from "~/components/ui/badge";
import { Dialog, DialogDescription, DialogTitle } from "~/components/ui/dialog";
import {
  WorkspaceBreadcrumb,
  WorkspaceBreadcrumbItem,
  WorkspaceBreadcrumbSeparator,
  WorkspaceBreadcrumbText,
} from "~/components/WorkspaceBreadcrumb";
import { DialogNavItem, DialogSidebar } from "~/plugins/DialogSidebar";
import { ToolDetailPopup } from "~/plugins/ToolDetailDialog";

const sections = [
  ["Overview", LayoutGridIcon],
  ["Settings", SettingsIcon],
  ["Source", CodeIcon],
] as const;
export type DetailTab = (typeof sections)[number][0];

export function PluginDialog({
  open,
  name,
  description,
  icon,
  locked,
  tab,
  onTab,
  hasSource,
  onBack,
  step,
  development,
  confirming,
  actions,
  onClose,
  children,
}: {
  open: boolean;
  name: string;
  description: string;
  icon: ReactNode;
  locked: boolean;
  tab: DetailTab | null;
  onTab: (tab: DetailTab) => void;
  hasSource: boolean;
  onBack: (() => void) | undefined;
  /** Names the review that Back leaves. */
  step: "Update" | "Development mode";
  development: boolean;
  confirming: boolean;
  actions: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  const title = confirming ? `Enable ${name}?` : name;
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value && !locked) onClose();
      }}
    >
      <ToolDetailPopup>
        <div className="flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row">
          {tab && (
            <DialogSidebar title={name} icon={icon} description={description}>
              <nav
                aria-label="Plugin section"
                className="flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap"
              >
                {sections.map(
                  ([label, Icon]) =>
                    (label !== "Source" || hasSource) && (
                      <DialogNavItem
                        key={label}
                        active={tab === label}
                        icon={<Icon aria-hidden />}
                        label={label}
                        disabled={locked}
                        onSelect={() => onTab(label)}
                      />
                    ),
                )}
              </nav>
            </DialogSidebar>
          )}
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <header className="flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b ps-4 pe-2">
              {tab ? (
                <h2 className="min-w-0 flex-1 font-medium">{tab}</h2>
              ) : (
                <>
                  <DialogTitle className="sr-only">
                    {onBack ? `${step}: ${name}` : title}
                  </DialogTitle>
                  <DialogDescription className="sr-only">{description}</DialogDescription>
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    {icon}
                    <WorkspaceBreadcrumb ariaLabel="Plugin breadcrumb" className="min-w-0 flex-1">
                      <WorkspaceBreadcrumbItem current={!onBack} className="shrink">
                        {onBack ? (
                          <button
                            type="button"
                            className="cursor-pointer truncate hover:text-foreground hover:underline"
                            disabled={locked}
                            onClick={onBack}
                          >
                            {name}
                          </button>
                        ) : (
                          <WorkspaceBreadcrumbText>{title}</WorkspaceBreadcrumbText>
                        )}
                      </WorkspaceBreadcrumbItem>
                      {onBack && (
                        <>
                          <WorkspaceBreadcrumbSeparator />
                          <WorkspaceBreadcrumbItem current>{step}</WorkspaceBreadcrumbItem>
                        </>
                      )}
                    </WorkspaceBreadcrumb>
                  </div>
                </>
              )}
              {development && (
                <Badge size="sm" variant="secondary">
                  Development
                </Badge>
              )}
              {actions}
              <div className="flex h-11 shrink-0 items-center">
                {!locked && <AppRouteModalClose />}
              </div>
            </header>
            <div
              key={tab ?? (onBack ? "update" : title)}
              className="scrollbar-gutter-both flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-5 md:px-8 md:py-6"
            >
              {children}
            </div>
          </div>
        </div>
      </ToolDetailPopup>
    </Dialog>
  );
}
