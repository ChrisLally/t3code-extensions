import { useClerk } from "@clerk/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "~/components/ui/button";

// Flatten Clerk's page card into the dialog, which already provides the frame and navigation.
const appearance = {
  elements: {
    rootBox: "w-full!",
    cardBox:
      "h-auto! w-full! max-w-none! overflow-visible! rounded-none! border-0! bg-transparent! shadow-none! backdrop-filter-none!",
    navbar: "hidden!",
    navbarMobileMenuRow: "hidden!",
    scrollBox: "m-0! overflow-visible! rounded-none! border-0! bg-transparent!",
    pageScrollBox: "overflow-visible!",
    profilePageContent: "p-0!",
    footer: "hidden!",
  },
};

export function profileProps(security: boolean, getContainer: () => HTMLElement | null) {
  return {
    appearance,
    // Clerk opens its first page at `path`. Hash routing would read T3 Desktop's own hash route.
    routing: "path" as const,
    path: window.location.pathname,
    // Clerk puts unlisted pages first, so name every page it may enable.
    customPages: [
      ...(security ? ["security", "account"] : ["account", "security"]),
      "billing",
      "apiKeys",
    ].map((label) => ({ label })),
    // Clerk has its own React root, so menus outside the dialog would count as outside clicks.
    getContainer,
  };
}

export default function ClerkProfile({ security = false }: { readonly security?: boolean }) {
  const clerk = useClerk();
  const container = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  const [stalled, setStalled] = useState(false);

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- Clerk renders into a DOM node it is given.
  useEffect(() => {
    const node = target.current;
    if (!node) return;
    clerk.mountUserProfile(
      node,
      profileProps(security, () => container.current),
    );
    // Clerk does not report a failed render. The message only shows while its node is empty.
    const timeout = window.setTimeout(() => setStalled(true), 10_000);
    return () => {
      window.clearTimeout(timeout);
      setStalled(false);
      clerk.unmountUserProfile(node);
    };
  }, [clerk, security]);

  return (
    <div ref={container} className="relative">
      <div ref={target} />
      <div className="hidden [div:empty+&]:block">
        {stalled ? (
          <div role="alert" className="flex flex-col items-start gap-3">
            <p>Could not load your T3 account settings. Check your connection, then reload.</p>
            {/* Clerk caches a failed load, so mounting again cannot recover. */}
            <Button size="sm" variant="outline" onClick={() => window.location.reload()}>
              Reload T3 Code
            </Button>
          </div>
        ) : (
          <p role="status">Loading…</p>
        )}
      </div>
    </div>
  );
}
