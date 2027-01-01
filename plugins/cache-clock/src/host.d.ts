declare module "@t3tools/client-runtime/clock" {
  export function toServerClock(environmentId: string, clientMs: number): number;
}
