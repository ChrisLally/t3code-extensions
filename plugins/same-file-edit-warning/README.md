# Edit Warnings

When two watched threads edit the same file within five minutes, a warning names the agents and the file. Check the diff before letting either agent continue. The warning appears after edits complete and never blocks or undoes them.

Install Edit Warnings from the catalog on a plugins frontend that shares the active thread and T3’s environment clock. Open a chat to start watching. **Settings → Plugins → Edit Warnings** shows current coverage. Disable the plugin there to stop watching.

## What counts

- The open chat and up to eight other visible threads in the same environment and checkout. Direct subagents, including those that run inside Claude or Codex, and independent chats share those eight places. Running threads come first, followed by pending work and threads that finished in the last five minutes. A remote chat uses its own environment’s checkout.
- Explicit completed file changes in loaded history. Commands, missing file paths, separate worktrees, linked environments and inherited events do not count.
- The newest edit must have happened since you opened the chat and be less than a minute old on the environment’s clock. Loading older messages does not make them new. Earlier edits still count if T3 folds them out of view. Opening a thread does not replay old warnings. Continued edits by the same pair on the same file are grouped.

## Why didn’t I get a warning?

Open **Settings → Plugins → Edit Warnings → Settings** and check the number of watched threads. If coverage is partial, check both agents’ diffs directly. Missing history and unavailable threads can hide overlaps. T3 estimates the clock difference for each environment. If a server does not provide a time sample, clock differences can affect coverage and warning timing. The plugin keeps recent activity in memory for the open chat and sends no data to a separate service.
