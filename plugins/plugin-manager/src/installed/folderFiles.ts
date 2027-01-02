import { squash } from "effect/Cause";
import { runPromiseExit, timeout } from "effect/Effect";
import { getResult } from "effect/reactivity/AtomRegistry";
import { getProjectFileQueryAtom } from "~/components/files/projectFilesQueryState";
import { environmentDirectory, type EnvironmentOrigin } from "~/plugins/installSource";
import type { InspectableFile } from "~/plugins/inspectablePackage";
import { appAtomRegistry } from "~/rpc/atomRegistry";

// A read on a lost connection waits for it to return.
const readLimitMs = 30_000;
// The environment leaves out ignored files, but a folder outside Git may have no ignore rules.
const skipped = /(?:^|\/)(?:node_modules|\.git)(?:\/|$)/;

/** Lists the folder's files. Each one is read from disk when it is opened. */
export function folderFiles(
  origin: EnvironmentOrigin,
  entries: readonly { path: string; kind: "file" | "directory" }[],
): InspectableFile[] {
  return entries
    .filter(({ path, kind }) => kind === "file" && !skipped.test(path))
    .map(({ path }) => ({ path, load: () => readFolderFile(origin, path) }));
}

async function readFolderFile(origin: EnvironmentOrigin, path: string) {
  const atom = getProjectFileQueryAtom(origin.environmentId, environmentDirectory(origin), path);
  appAtomRegistry.refresh(atom);
  const exit = await runPromiseExit(
    timeout(getResult(appAtomRegistry, atom, { suspendOnWaiting: true }), readLimitMs),
  );
  if (exit._tag === "Failure") throw squash(exit.cause);
  const file = exit.value;
  // The listing leaves these links out, but one can change before the file is opened.
  if (file.readOnly) throw Error("This link points outside the development folder.");
  if (file.truncated) throw Error("This file is over 1 MiB. Open it in an editor instead.");
  return file.contents;
}
