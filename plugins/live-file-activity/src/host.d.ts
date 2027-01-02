// Narrow declarations for the host's internal thread projections.
declare module "~/state/entities" {
  type Thread = { environmentId: string; threadId: string };
  export function useQuietThreadShell(ref: Thread): import("./captain").Shell | null;
  export function useQuietThreadShells(): readonly import("./captain").Shell[];
  export function useProjects(): readonly import("./captain").Project[];
  export function useThreadOutline(ref: Thread): {
    projection: { subagents: readonly import("./captain").Task[] };
  } | null;
  export function useThreadStatus(ref: Thread): string;
  export function useThreadHistory(ref: Thread): {
    hasMoreHistory: boolean;
    gaps?: readonly unknown[];
    error: string | null;
  };
  export function useThreadError(ref: Thread): unknown;
  export function useQuietThreadVisibleTurnItems(ref: Thread): readonly import("./activity").Row[];
}
declare module "~/lib/sideChatPane" {
  type Thread = { environmentId: string; threadId: string };
  export function openSideThread(input: {
    threadRef: Thread;
    panelRef: Thread | null;
    intent: "panel" | "main";
    navigate: (ref: Thread) => void;
  }): "panel" | "main";
}
declare module "@tanstack/react-router" {
  export function useNavigate(): (options: {
    to: "/$environmentId/$threadId";
    params: { environmentId: string; threadId: string };
  }) => Promise<void>;
}
