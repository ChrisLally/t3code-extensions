import { changeFileSaveSession, type FileSaveTarget } from "~/components/files/fileSaveSessions";
import {
  getProjectFileContents,
  setProjectFileQueryData,
} from "~/components/files/projectFilesQueryState";

export function editSkillSource(target: FileSaveTarget, shown: string, next: string) {
  const { environmentId, cwd, relativePath } = target;
  if (next === getProjectFileContents(environmentId, cwd, relativePath)) return;
  // Files and Skills must share the draft and the revision its first edit can replace.
  setProjectFileQueryData(environmentId, cwd, relativePath, next, shown);
  changeFileSaveSession(target, next);
}
