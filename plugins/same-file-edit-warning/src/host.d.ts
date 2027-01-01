// Narrow declarations for the host's internal thread projections.
declare module "~/state/entities" {
  type Thread = import("./detector").Thread;
  export function useQuietThreadShells(): readonly import("./detector").Shell[];
  export function useProjects(): readonly import("./detector").Project[];
  export function useThreadWorkspace(ref: Thread): import("./detector").Workspace | null;
  export function useThreadOutline(ref: Thread): {
    projection: { subagents: readonly import("./detector").Subagent[] };
  } | null;
  export function useThreadStatus(ref: Thread): string;
  export function useThreadHistory(ref: Thread): {
    hasMoreHistory: boolean;
    gaps?: readonly unknown[];
    error: string | null;
  };
  export function useThreadError(ref: Thread): unknown;
  export function useQuietThreadVisibleTurnItems(ref: Thread): readonly import("./detector").Row[];
}

declare module "@t3tools/client-runtime/clock" {
  export function toServerClock(environmentId: string, clientMs: number): number;
}
