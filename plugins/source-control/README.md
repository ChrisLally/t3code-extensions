# Source Control

Review, commit, pull and push every repository in a project without leaving your chat. Open **Source Control** from the right panel’s add menu in a chat, then select a repository.

T3 Code finds repositories inside the project folder. To add one from elsewhere, go to **Settings → Projects → Repositories**. A chat in its own worktree shows only that chat’s checkouts.

## Commit

1. Select a file to see its changes.
2. Untick anything you want to leave out. Every file starts ticked, including files that appear later. If you untick everything, new files stay unticked until you tick them or select all. Files you staged elsewhere stay staged and are committed only if they’re ticked.
3. Type a message and choose **Commit** or **Commit & push**.

If the message is empty, the buttons change to **Generate message & commit** and **Generate message, commit & push**. T3 Code then writes the message from the ticked changes. You see it after the commit is made. Writing it takes a few seconds, and edits an agent makes to a ticked file in that time are committed too. Type a message yourself if an agent is working in that repository.

Your message and ticks stay when you switch tabs or chats, but not when T3 Code reloads.

## Pull and push

**Push** sends your commits straight to the current branch, including `main`, without asking again. A branch that isn’t on the remote yet is published.

**Pull** works only when your branch has no commits of its own to push. If both sides have new commits, merge or rebase in a terminal first. Pull also stops if the branch changed since the panel last read it.

“Committed, but not pushed” means your commit is safe on this machine. Fix the cause, then choose **Push**.

## Why a commit might be refused

- **A ticked file changed after the list was read.** This is common while an agent is editing it. Review the list and try again.
- **A file has conflict markers.** Resolve them first. Conflicts can’t be detected in files your repository tells Git not to diff.
- **A change is too large to check, or a file and a folder swapped names.** Commit it in a terminal.
- **The branch changed.** Nothing is committed if an agent switched branches first.
- **No branch is checked out, or a merge is in progress.** Sort that out in a terminal.

## Good to know

- An open diff updates when this chat’s agent finishes a tool. If another program edits the file, close and reopen the diff.
- With more than 300 changed files, the rest are behind **Show more**. Ticked files there are still committed.
- Switching branches, discarding changes, history and pull requests aren’t included.
- The plugin reads tool activity in the current chat to know when to refresh. It sends nothing to another service, apart from Git’s own pulls and pushes and the model T3 Code uses to write messages.
