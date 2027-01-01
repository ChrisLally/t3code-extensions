# Live Activity

Open **Live Activity** from the right panel’s add menu in a chat. **Recent** shows the latest observed action for each path. **Folders** groups workspace files by directory. Select a completed read or edit to open it in Files on a frontend with workspace file opening. T3 handles missing files and access errors.

- The panel uses loaded events from the current thread. Folded history, shell edits and providers that omit file events can leave gaps. A file with no recorded edits may still have changed.
- A command label means the agent named a path in a simple command such as `cat` or `head`. It does not establish a successful read. Commands, unverified paths, deletions and unsuccessful actions cannot open files.
- The panel reads no file contents itself, requests no earlier history and sends no activity to another service. Switching away releases its thread subscription. Disable or remove it in **Settings → Plugins**.

Run `pnpm test` and `pnpm run build` in this directory. The SDK preview uses sample events and has no access to your workspace.
