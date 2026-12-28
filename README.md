# Christopher Lally’s T3 Code plugins

My personal collection of plugins for [ChrisLally/t3code-plugins](https://github.com/ChrisLally/t3code-plugins), a custom frontend for T3 Code Desktop.

If you don’t see **Settings → Plugins**, follow the [prebuilt frontend setup guide](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins.md#install-the-frontend) first. Each plugin is optional.

## Interface Extras

[Interface Extras](plugins/interface-extras/) keeps the search field visible while you scroll the Settings sidebar. After installing, search Settings for “sticky” and turn on **Keep settings search visible**. It’s off by default.

You can also change this option in **Settings → Plugins → Interface Extras**.

## Fide

[Fide](plugins/fide/) adds shared workspaces, members, apps, accounts and connections. Sign in to Fide from the sidebar after installation.

## Sample plugins

- [Counter](plugins/counter/) demonstrates a local HTML surface, theme changes and frame checks.
- [GitHub Dashboard](plugins/github-dashboard/) shows open T3 Code pull requests in a thread’s right panel.
- [Project Notes](plugins/project-notes/) adds a temporary JavaScript Notes tab to Settings → Tools.

## Install from GitHub

Use a frontend that supports the [Agent Plugins 1.1.0 manifest with the T3 UI extension](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins-api.md). Save any client-only changes before upgrading. Reinstall plugins that used the earlier package format.

1. Open **Settings → Plugins → Install plugin → GitHub**.
2. Paste `https://github.com/ChrisLally/t3code-plugin-catalog` and select **Inspect source**.
3. Choose a plugin and review its files and revision. JavaScript plugins can read conversations and run commands in connected environments. Choose **Install plugin** only if you trust the code.
4. Choose **Reload frontend** if prompted.

To update, select the installed plugin in **Settings → Plugins**, open **Settings** and choose **Check for updates**. Review the changes before choosing **Apply update**.

## Versioning

Before publishing, run `pnpm run bump fide` for Fide or pass several changed names, such as `pnpm run bump counter project-notes`. Each plugin uses `0.0.0-YYYYMMDD.N` with the UTC date and its own increasing release number. The counter starts at 1 and continues across dates. Include the updated manifests in the same commit as the changed files. T3 Code checks package contents for updates even if the version stays the same.

## Development

To try local edits to Interface Extras, choose **Local folder** in the installer and select `plugins/interface-extras/`. Reinstall from that folder after each edit.

The catalog includes the [Fide source](plugins/fide/src/) and the installable `plugins/fide/com.christopherlally.t3code-plugins/index.js`. To rebuild Fide from this repository, use Node 26 and pnpm from the catalog root.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

The build targets the public Fide service and leaves Interface Extras unchanged. Include the rebuilt entry with source changes so GitHub installs receive the reviewed code. You can also select the catalog root under **Local folder**. No frontend checkout is needed to build or install the package. Running it requires a compatible plugin host.

For hot reload, start the frontend with `T3_PLUGIN_DIR` set to the absolute path of this repository’s `plugins/` directory. Supply `VITE_HOSTED_APP_URL` and `VITE_CONVEX_URL` for the matching development services. Use **Browse** to install the development entry. GitHub and folder installs run the reviewed build.

The Fide integration tests use the frontend’s actual modules. With the frontend and catalog installed, run these from the frontend’s `apps/web` directory, replacing the example path.

```sh
export T3_PLUGIN_DIR=/absolute/path/to/t3code-plugin-catalog/plugins
pnpm exec vp test run --project unit "$T3_PLUGIN_DIR/fide/src/"
```

Each plugin lives in its own directory under `plugins/`. Register its relative path in [marketplace.json](marketplace.json). Run `node --test plugins.test.mjs` to check the catalog and plugin behavior. The tests require no build or dependency installation.

## License

[MIT](LICENSE) © Christopher Lally. The Fide plugin includes code from T3 Tools Inc. and Fide Holdings, Inc. under [their MIT license](LICENSE-fide).
