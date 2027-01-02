declare module "~/composerDraftStore" {
  export function readComposerDraftPrompt(
    target: import("./instructions").DraftTarget,
  ): string | null;
}
