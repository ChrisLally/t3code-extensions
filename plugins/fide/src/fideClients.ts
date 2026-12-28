import { ConvexReactClient } from "convex/react";
import { reportClientError } from "~/lib/clientErrorReporting";
import { createDesktopAuth } from "./desktopAuth";
import { fideConvexUrl, fideOrigin } from "./fideConfig";

export type DesktopAuthClient = ReturnType<typeof createDesktopAuth>;

let cachedAuth: DesktopAuthClient | null | undefined;
let cachedConvex: ConvexReactClient | null | undefined;

export function getFideAuthClient(): DesktopAuthClient | null {
  if (cachedAuth !== undefined) return cachedAuth;
  if (!fideOrigin) {
    cachedAuth = null;
    return null;
  }
  try {
    cachedAuth = createDesktopAuth(fideOrigin);
  } catch (error) {
    reportClientError("react.error_boundary", error);
    cachedAuth = null;
  }
  return cachedAuth;
}

export function getFideConvexClient(): ConvexReactClient | null {
  if (cachedConvex !== undefined) return cachedConvex;
  if (!fideConvexUrl) {
    cachedConvex = null;
    return null;
  }
  try {
    cachedConvex = new ConvexReactClient(fideConvexUrl);
  } catch (error) {
    reportClientError("react.error_boundary", error);
    cachedConvex = null;
  }
  return cachedConvex;
}

export function requireFideConvexClient(): ConvexReactClient {
  if (!cachedConvex) throw new Error("Fide runtime has not initialized Convex.");
  return cachedConvex;
}

/** Stable hook wrapper over the lazily initialized Better Auth client. */
export function useFideDesktopSession(): ReturnType<DesktopAuthClient["useSession"]> {
  const client = getFideAuthClient();
  if (!client) {
    throw new Error("Fide auth client is not initialized.");
  }
  return client.useSession();
}

export function hasInitializedFideClients(): boolean {
  return cachedAuth !== undefined || cachedConvex !== undefined;
}

let active = 0;

export function retainFideClients() {
  active++;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    active--;
    // Strict Mode can immediately replay effects with the same client.
    queueMicrotask(() => {
      if (active) return;
      const client = cachedConvex;
      cachedConvex = undefined;
      cachedAuth = undefined;
      void client?.close().catch((error) => reportClientError("react.error_boundary", error));
    });
  };
}
