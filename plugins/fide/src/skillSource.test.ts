import { EnvironmentId } from "@t3tools/contracts/baseSchemas";
import { fileContentRevision } from "@t3tools/shared/fileContentRevision";
import { expect, it } from "vite-plus/test";
import { dropFileDraft } from "~/components/files/fileSaveSessions";
import {
  getProjectFileContents,
  getUnsavedProjectFile,
  setProjectFileQueryData,
  updateUnsavedProjectFile,
} from "~/components/files/projectFilesQueryState";
import { editSkillSource } from "./skillSource";

it("shares the Files draft, original revision and disk conflict across skill edits", () => {
  const environmentId = EnvironmentId.make("skill-editor");
  const cwd = "/repo";
  const relativePath = ".agents/skills/sample/SKILL.md";
  const target = { environmentId, cwd, relativePath };
  const draft = () => getUnsavedProjectFile(environmentId, cwd, relativePath);
  try {
    setProjectFileQueryData(environmentId, cwd, relativePath, "from Files", "on disk");
    const existing = draft();
    editSkillSource(target, "on disk", "from Files");
    expect(draft()).toBe(existing);
    editSkillSource(target, "from Files", "from Skills");
    expect(getProjectFileContents(environmentId, cwd, relativePath)).toBe("from Skills");
    expect(draft()?.replaces).toEqual([fileContentRevision("on disk")]);
    updateUnsavedProjectFile(environmentId, cwd, relativePath, { changedOnDisk: true });
    editSkillSource(target, "from Skills", "still editing");
    expect(draft()?.changedOnDisk).toBe(true);
    dropFileDraft(target);
    expect(draft()).toBeNull();
  } finally {
    dropFileDraft(target);
  }
});

it("guards the first save against the exact text the skill editor displayed", () => {
  const environmentId = EnvironmentId.make("skill-editor");
  const cwd = "/other";
  const relativePath = "skills/docs/SKILL.md";
  const target = { environmentId, cwd, relativePath };
  const original = "---\r\nname: docs\r\n---\r\nWrite docs.\r\n";
  try {
    editSkillSource(target, original, "first edit");
    editSkillSource(target, "first edit", "second edit");
    const draft = getUnsavedProjectFile(environmentId, cwd, relativePath);
    expect(draft?.data.contents).toBe("second edit");
    expect(draft?.replaces).toEqual([fileContentRevision(original)]);
  } finally {
    dropFileDraft(target);
  }
});
