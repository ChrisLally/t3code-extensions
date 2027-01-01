declare module "~/state/entities" {
  export function readThreadShell(ref: import("./log").Ref): import("./log").Shell | null;
  export function readThreadShells(): readonly import("./log").Shell[];
}
declare module "~/plugins/loadedQuestions" {
  export function readLoadedQuestions(
    ref: import("./log").Ref,
  ): readonly import("./log").Question[];
}
declare module "@tanstack/react-router" {
  export function useNavigate(): (options: {
    to: "/$environmentId/$threadId";
    params: import("./log").Ref;
  }) => Promise<void>;
}
