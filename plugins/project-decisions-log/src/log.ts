export type Ref = { environmentId: string; threadId: string };
export type Message = Ref & { messageId: string; text: string; role: "assistant" | "user" };
export type Shell = { environmentId: string; id: string; projectId: string; title: string };
export type Question = { requestId: string; text: string; open: boolean };
export type Decision = { threadId: string; text: string } & (
  | { messageId: string; role: Message["role"] }
  | { requestId: string }
  // Typed by the user. The thread is the chat that was open at the time.
  | { noteId: string }
);
export const keyFor = (environmentId: string, projectId: string) =>
  "project-decisions-log." + JSON.stringify([environmentId, projectId]);
export function identity(row: Decision) {
  if ("noteId" in row) return JSON.stringify([row.threadId, "note", row.noteId]);
  return JSON.stringify([
    row.threadId,
    ...("requestId" in row ? ["question", row.requestId] : [row.role, row.messageId, row.text]),
  ]);
}
export function read(storage: Storage, key: string): Decision[] {
  const raw = storage.getItem(key);
  if (raw === null) return [];
  const data = JSON.parse(raw);
  if (
    !Array.isArray(data) ||
    !data.every(
      (row) =>
        typeof row?.threadId === "string" &&
        typeof row.text === "string" &&
        ("noteId" in row
          ? typeof row.noteId === "string"
          : "requestId" in row
            ? typeof row.requestId === "string"
            : typeof row.messageId === "string" && ["assistant", "user"].includes(row.role)),
    )
  )
    throw Error("Saved decisions are invalid. No changes were made.");
  return data;
}
export function change(storage: Storage, key: string, row: Decision, remove = false) {
  const before = read(storage, key);
  const remaining = before.filter((item) => identity(item) !== identity(row));
  const next = remove ? remaining : [row, ...remaining];
  if (next.length) storage.setItem(key, JSON.stringify(next));
  else storage.removeItem(key);
  return next;
}
export function note(threadId: string, text: string): Decision {
  return { threadId, text: text.trim(), noteId: `${Date.now()}-${Math.random()}` };
}
export const threadLimit = 12;
export function questions(
  ref: Ref,
  projectId: string,
  shells: readonly Shell[],
  load: (ref: Ref) => readonly Question[],
) {
  const threads = new Set([ref.threadId]);
  for (const shell of shells) {
    if (threads.size >= threadLimit) break;
    if (shell.environmentId === ref.environmentId && shell.projectId === projectId)
      threads.add(shell.id);
  }
  const seen = new Set<string>();
  return Array.from(threads)
    .flatMap((threadId) =>
      load({ environmentId: ref.environmentId, threadId }).flatMap(({ requestId, text, open }) => {
        const row = { threadId, requestId, text };
        const id = identity(row);
        if (seen.has(id)) return [];
        seen.add(id);
        return [{ row, open }];
      }),
    )
    .sort((a, b) => Number(b.open) - Number(a.open));
}
