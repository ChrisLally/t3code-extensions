// Narrow declarations for the host's internal thread projections.
declare module "~/state/entities" {
  type Thread = { environmentId: string; threadId: string };
  export function useThreadStatus(ref: Thread): string;
  export function useThreadHistory(ref: Thread): {
    hasMoreHistory: boolean;
    gaps?: readonly unknown[];
    error: string | null;
  };
  export function useThreadError(ref: Thread): unknown;
  export function useQuietThreadVisibleTurnItems(ref: Thread): readonly import("./activity").Row[];
}
