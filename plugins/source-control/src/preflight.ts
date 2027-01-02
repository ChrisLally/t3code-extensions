import type { RegistryContext } from "@effect/atom-react";
import { runPromiseExit, timeout } from "effect/Effect";
import { getResult } from "effect/reactivity/AtomRegistry";
import type { ContextType } from "react";
import { filesystemEnvironment } from "~/state/filesystem";
import { reviewEnvironment } from "~/state/review";
import { addsConflict, listProblem, renamedFrom } from "./checks";
import { changesInput, type Checkout, type FileChange, patchTarget } from "./host";

type Registry = ContextType<typeof RegistryContext>;
const METADATA_BATCH = 64;
// A read on a lost connection waits for it to return.
const READ_LIMIT_MS = 60_000;

/** Reads a query again and waits for that answer, not a cached one. */
async function readNow<A, E>(
  registry: Registry,
  atom: Parameters<typeof getResult<A, E>>[1],
): Promise<A> {
  registry.refresh(atom);
  const exit = await runPromiseExit(
    timeout(getResult(registry, atom, { suspendOnWaiting: true }), READ_LIMIT_MS),
  );
  if (exit._tag === "Failure") throw new Error("The repository could not be checked.");
  return exit.value;
}

/** Why the ticked files cannot be committed now, or null. Throws when it cannot tell. */
export async function commitProblem(
  registry: Registry,
  checkout: Checkout,
  ticked: readonly FileChange[],
  rootPath: string | undefined,
): Promise<string | null> {
  const { environmentId, cwd } = checkout;
  const list = await readNow(
    registry,
    reviewEnvironment.diffPreview({ environmentId, input: changesInput(cwd) }),
  );
  const files = list.sources.find((s) => s.kind === "working-tree")?.files;
  if (!files || list.incomplete) throw new Error("The changed files could not be read.");
  const problem = listProblem(ticked, files);
  if (problem) return problem;

  const old = renamedFrom(ticked);
  if (old.length > 0 && !rootPath) throw new Error("The repository's folder could not be read.");
  for (let i = 0; i < old.length; i += METADATA_BATCH) {
    const batch = old.slice(i, i + METADATA_BATCH);
    const { entries } = await readNow(
      registry,
      filesystemEnvironment.getMetadata({
        environmentId,
        input: { paths: batch.map((path) => `${rootPath}/${path}`) },
      }),
    );
    const back = batch.find((_, index) => entries[index] !== null);
    if (back)
      return `${back} was renamed, but a new ${back} exists too and has no row here. Commit this rename in a terminal.`;
  }

  // The server refuses conflicts only when it is asked to commit everything.
  const patches = await Promise.all(
    ticked
      .filter((f) => f.changeType !== "deleted" && f.additions > 0)
      .map(async ({ path, ...file }) => {
        const target = patchTarget(checkout, { path, ...file });
        const { diff, truncated } = await readNow(registry, reviewEnvironment.diffFilePatch(target));
        return { path, truncated, conflict: addsConflict(diff) };
      }),
  );
  const conflicted = patches.find((p) => p.conflict);
  if (conflicted)
    return `${conflicted.path} has conflict markers (<<<<<<< and >>>>>>>). Resolve them first. If they belong in the file, commit it in a terminal.`;
  const unread = patches.find((p) => p.truncated);
  return unread
    ? `The changes in ${unread.path} are too large to check for conflicts. Commit it in a terminal.`
    : null;
}
