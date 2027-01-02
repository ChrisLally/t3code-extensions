# Live Activity

Open **Live Activity** from the right panel’s add menu in a chat. To use it in a dialog, turn on **Left sidebar** in **Settings → Plugins → Live Activity → Settings → Views** and set **Sidebar opens** to **Dialog**. **Recent** shows the latest observed action for each path. **Folders** groups workspace files by directory. Select a completed read or edit to open it in Files on a frontend with workspace file opening. If you’re using the dialog, it closes so you can see the file. T3 handles missing files and access errors.

To see the three most recent paths on the thread card, turn on **Thread details** in **Settings → Plugins → Live Activity → Settings → Views**. You can also right-click the card to toggle Live Activity and drag it to move it.

The first 80 paths appear initially. Choose **Show more paths** to reveal another 80 from loaded activity. The count is for paths, so repeated edits to a single file can appear in one row.

## Why a file might be missing or unavailable

- The panel uses loaded events from the current thread. Folded history, shell edits and providers that omit file events can leave gaps. Subagents’ files appear in their own chats. To include earlier activity, scroll up or expand folded work in the chat. A file with no recorded edits may still have changed.
- A command label means the agent named a path in a simple command such as `cat` or `head`. It does not establish a successful read. Commands, unverified paths, deletions and unsuccessful actions cannot open files.
- The panel reads no file contents itself, requests no earlier history and sends no activity to another service. Switching away releases its thread subscription. Disable or remove it in **Settings → Plugins**.
