// Only the subset of the internal T3 file query used by this panel.
declare module "~/components/files/projectFilesQueryState" {
  export function useProjectFileQuery(
    environmentId: string,
    cwd: string,
    relativePath: string,
    enabled?: boolean,
  ): {
    data: { contents: string; truncated: boolean; readOnly?: boolean } | null;
    error: string | null;
    readError: { operation?: string } | null;
    isPending: boolean;
    changedOnDisk: boolean;
    isOverwriting: boolean;
    refresh: () => void;
  };
}

declare module "~/components/files/projectFilesQueryState" {
  export function getProjectFileContents(
    env: string,
    cwd: string,
    path: string,
  ): string | undefined;
  export function setProjectFileQueryData(
    env: string,
    cwd: string,
    path: string,
    next: string,
    shown: string,
  ): void;
  export function optimisticFileAtom(env: string, cwd: string, path: string): unknown;
}
declare module "@effect/atom-react" {
  export function useAtomValue(
    atom: unknown,
  ): { saved: boolean; data: { contents: string } } | null;
}
declare module "~/components/files/fileSaveSessions" {
  type Target = import("./Reader").DocumentProps["target"];
  type Listener = (path: string, pending: boolean, failed?: boolean) => void;
  export function useFileSaveSession(target: Target, listener: Listener): void;
  export function changeFileSaveSession(target: Target, contents: string): void;
  export function saveOverChangedFile(target: Target, listener: Listener): void;
  export function dropFileDraft(target: Target): void;
}
declare module "~/components/chat/markdownRenderer" {
  export function createMarkdownRenderer(options: {
    markdown: {
      math: boolean;
      breaks: boolean;
      escapeHtml: boolean;
      insights: boolean;
      extensions: { inert: boolean };
    };
    components: Record<string, unknown>;
    urlTransform: () => string;
  }): { parse(text: string): unknown; element(tree: unknown): import("react").ReactElement };
}
declare module "~/plugins/SourceFileBrowser" {
  export const SourceCodeFile: import("react").ComponentType<{
    path: string;
    contents: string;
    wordWrap: boolean;
    onChange?: (text: string) => void;
  }>;
}
declare module "~/hooks/useSettings" {
  export function useClientSettings(select: (settings: { wordWrap: boolean }) => boolean): boolean;
}
declare module "~/hooks/useTheme" {
  export function useTheme(): { resolvedTheme: string };
}
declare module "~/state/session" {
  export function useEnvironmentScope(env: string, scope: string): boolean;
}
declare module "@t3tools/contracts/auth" {
  export const AuthFilesystemWriteScope: string;
}
declare module "@t3tools/shared/markdownFrontmatter" {
  export function maskMarkdownFrontmatter(text: string): string;
}

declare module "~/components/files/projectFilesQueryState" {
  export function useProjectFilePickerQuery(
    environmentId: string,
    cwd: string,
    query: string,
    limit: number,
  ): {
    entries: readonly { path: string }[];
    matchedQuery: string;
    isPending: boolean;
    error: string | null;
  };
}
