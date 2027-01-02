# Working on the plugin catalog

Pushing to `main` offers every new plugin version to the people who installed it. Several agents may share this checkout.

- **Commit only when the maintainer asks.** Stage your own files by exact path, and leave changes you didn't make alone.
- **Push only when the maintainer approves that push.** Check `git log origin/main..HEAD` first. If it lists commits from other work, name them when you ask.
- **Bump versions once, right before an approved push.** Run `pnpm run bump` and commit the result.
- **Don't link a temporary copy to this checkout's `node_modules`.** Installing in the copy rewrites the real links and breaks every build here.
