# Working on the plugin catalog

People get a plugin update when it is released. Pushing to `main` reaches only plugins that have no release yet and people who chose to follow `main`. Several agents may share this checkout.

- **Commit only when the maintainer asks.** Stage your own files by exact path, and leave changes you didn't make alone.
- **Push only when the maintainer approves that push.** Check `git log origin/main..HEAD` first. If it lists commits from other work, name them when you ask.
- **Bump versions once, right before an approved push.** Run `pnpm run bump` and commit the result.
- **Release only when the maintainer names the plugin.** Commit its new version, run `pnpm run release <plugin>`, then push the commit and tag it prints with the same approval as any push. Never move or reuse a tag.
- **Don't link a temporary copy to this checkout's `node_modules`.** Installing in the copy rewrites the real links and breaks every build here.
