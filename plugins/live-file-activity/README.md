# Live Activity

Open **Live Activity** from the right panel’s add menu in a chat. To use it in a dialog, turn on **Left sidebar** in **Settings → Plugins → Live Activity → Settings → Views** and set **Open by default in** to **Dialog**. **Recent** shows the latest observed action for each path. **Folders** groups workspace files by directory. Select a completed read or edit to open it in Files on a frontend with workspace file opening. If you’re using the dialog, it closes so you can see the file. T3 handles missing files and access errors.

To see the three most recent paths on the thread card, turn on **Thread details** in **Settings → Plugins → Live Activity → Settings → Views**. In ordinary chats, you can also right-click the card to toggle Live Activity.

The first 80 paths appear initially. Choose **Show more paths** to reveal another 80 from loaded activity. In a captain chat, each thread starts with 20. The count is for paths, so repeated edits to a single file can appear in one row.

## In a captain chat

A captain hands work to other threads, so Live Activity lists the files those threads are changing, grouped by thread. Select a thread’s name to open it beside the captain. Threads started by those threads are included.

- Only working threads are listed. When one finishes, it leaves the list. Open the thread to see its files.
- Live Activity follows up to 5 working threads, starting with the ones that have been working longest. It says how many it left out.
- If more than one thread changed the same file in the same checkout, a notice names the file and each row says who else changed it. Threads in separate worktrees have their own copies, so they get no notice. Only the threads listed are compared, and only the activity T3 has loaded.
- Files open from the list when they’re inside the captain’s own workspace folder. For a thread in another worktree or environment, open the thread first.
- Threads on another environment appear if this app is connected to it. Otherwise the list says how many it can’t read.
- The captain’s own files appear last, if there are any.

On the thread card, Live Activity shows up to 3 threads with their latest file. Right-click it and choose **Open in right panel** for the full list. This needs a frontend that shows plugin sections in captain chats.

## Why a file might be missing or unavailable

- The panel uses loaded events from the current thread. Folded history, shell edits and providers that omit file events can leave gaps. Except in a captain chat, subagents’ files appear only in their own chats. To include earlier activity, scroll up or expand folded work in the chat. A file with no recorded edits may still have changed.
- A command label means the agent named a path in a simple command such as `cat` or `head`. It does not establish a successful read. Commands, unverified paths, deletions and unsuccessful actions cannot open files.
- The panel reads no file contents itself, requests no earlier history and sends no activity to another service. Hiding it or switching away releases its thread subscriptions. Disable or remove it in **Settings → Plugins**.
