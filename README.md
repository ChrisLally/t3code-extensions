# Christopher Lally’s T3 Code plugins

My personal collection of plugins for [ChrisLally/t3code-plugins](https://github.com/ChrisLally/t3code-plugins), a custom frontend for T3 Code Desktop.

If you don’t see **Settings → Plugins**, follow the [prebuilt frontend setup guide](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins.md#install-the-frontend) first. Each plugin listed in Browse is optional.

## Interface Extras

[Interface Extras](plugins/interface-extras/) adds optional tweaks: keep the Settings search field visible while you scroll, add space between sidebar threads, and hide the Wrapped button. Turn on the ones you want in **Settings → Plugins → Interface Extras**. They’re off by default.

## Fide

[Fide](plugins/fide/) adds shared workspaces, members, apps, accounts and connections. Sign in to Fide from the sidebar after installation.

## Markdown Outline

[Markdown Outline](plugins/markdown-outline/) previews Markdown with a collapsible heading sidebar, searches workspace Markdown files and edits source with T3 autosave.

## Decisions

[Decisions](plugins/project-decisions-log/) saves messages, selected text and question card answers to a searchable project log on this device.

## Saved Instructions

[Saved Instructions](plugins/saved-instructions/) keeps instructions you use often and adds one to your message from a menu beside the attachment button.

## Cache Clock

[Cache Clock](plugins/cache-clock/) shows current context usage in the chat header and counts down when the active provider reports an estimated prompt cache expiry.

## Live Activity

[Live Activity](plugins/live-file-activity/) shows recent file reads, edits and observed commands in a thread. In a captain chat, it shows the files its working threads are changing. Switch between a list and a folder tree.

## Edit Warnings

[Edit Warnings](plugins/same-file-edit-warning/) warns when two agents edit the same file in the same checkout within five minutes. Check coverage in Settings → Plugins → Edit Warnings.

## Settings Surfaces

[Settings Surfaces](plugins/settings-surfaces/) opens the Settings pages you choose, such as Plugins or Archived threads, as right-panel surfaces beside your chat.

## Themes

[Themes](plugins/themes/) lets you browse community themes, try one on your app, then keep it or undo it.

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

In **Settings → Plugins**, choose **Check for updates** above the list, or open a plugin to check only that one. On older releases, open the plugin’s **Settings** to find this action. Review the changes before choosing **Apply update**.

## Versioning

Leave versions alone while you work, and keep them out of commit titles. Right before pushing, run `pnpm run bump` once and commit the result. It gives each plugin that changed since the last push one new version, and running it again changes nothing. Each plugin uses `0.0.0-YYYYMMDD.N` with the UTC date and its own increasing release number. The counter starts at 1 and continues across dates. Keep versions at `0.0.0` for now.

### Releasing

People who installed a plugin get a new version when you release it. After its new version is committed, run `pnpm run release <plugin>`, such as `pnpm run release themes`. You can name several. It records the plugin’s last commit in `marketplace.json`, refreshes `index.json`, then commits that and adds a tag such as `themes-v0.0.0-20270102.4`. It never pushes. Run the push command it prints once the push is approved.

Until its first release, a plugin offers every change on `main`. Anyone can also [follow `main` for the whole catalog](https://plugins.christopherlally.com/plugins-catalog#choose-releases-or-the-latest-changes).

## Development

Start a compiled plugin with the [React surface template](templates/react-surface/). It includes a browser preview, TypeScript checks and a Vite build. The template, Fide and Markdown Outline use [t3code-plugins-sdk](https://plugins.christopherlally.com/plugins-sdk). Before sharing a build, [check its host imports](https://plugins.christopherlally.com/plugins-sdk#check-frontend-compatibility) and test it in Desktop.

Each frontend release checks each plugin’s released bundle, or the one on this catalog’s `main` branch if it has no release. This includes unlisted plugins and the React starter. A missing static import or missing SDK import metadata in a plugin that requests host modules blocks publication. To run the check yourself, commit your changes here, build the frontend, then run `node apps/web/scripts/check-catalog.mjs apps/web/dist/plugin-host.json /absolute/path/to/t3code-plugin-catalog` from the frontend checkout.

### What each plugin uses

Every JavaScript plugin lists what it touches in `uses` in its `plugin.json`. Follow [What the plugin uses](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins-api.md#what-the-plugin-uses) and update the list when the code changes. `pnpm test` checks `saves-on-device` against the built code. Check the other values by reading the source.

### Theme list

[themes/themes.json](themes/themes.json) lists the community themes from [T3 Themes](https://t3themes.com), for the [Themes](plugins/themes/) plugin. [A GitHub Action](.github/workflows/refresh-themes.yml) rebuilds it daily and commits only when a theme changes. It fails without changing the list if T3’s parser rejects a theme. Themes with a background image are left out, because T3 doesn’t load that image for a theme saved in the app.

The list stays outside `plugins/`, because T3 Code treats any change to a plugin’s folder as an update. To rebuild it locally, use an installed frontend checkout and a T3 Themes clone with its full history:

```sh
pnpm run themes /path/to/frontend /path/to/t3-themes
```

### Preview images

Every listed plugin needs at least one screenshot with alt text and both themes. `pnpm test` checks this. Follow [Capture screenshots](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins-development.md#capture-screenshots) for panel plugins with their own `src/preview.tsx`.

The catalog card shows the first screenshot, so make it a close-up of the feature that stays readable at 500 pixels wide. Put a view of the whole app second.

[previews/](previews/) holds sample scenes for plugins without a build and for UI outside a panel, such as toasts, Settings and dialogs. Run `pnpm --dir previews dev`, then open `/?plugin=same-file-edit-warning&theme=light` and `&theme=dark` at 960×600. Add `&frame=sidebar&width=560` for `github-dashboard` and `settings-surfaces`. Interface Extras, Project Notes and GitHub run their published code inside the scene. Edit Warnings, Settings Surfaces and Fide are redrawn, so update their scenes when that UI changes.

To try local edits to Interface Extras, choose **Local folder** in the installer and select `plugins/interface-extras/`. Choose **Update from folder…** after each edit.

Use Node 26 and pnpm from the catalog root to build Fide, Markdown Outline, Plugin Manager and the React surface template.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

[Plugin Manager](plugins/plugin-manager/) ships with the frontend. It is listed in `marketplace.json` so it can be released like any other plugin. Browse and the website leave it out. Run `pnpm --dir plugins/plugin-manager build` after changing it, and commit the generated entry with the source. For an in-memory preview, set `T3_FRONTEND` to the absolute path of the installed frontend source checkout and run `pnpm --dir plugins/plugin-manager dev`.

To build only Fide, run `pnpm --dir plugins/fide run build`. It targets the public Fide service. Commit each rebuilt entry with its source changes so GitHub installs receive the reviewed code. You can also select the catalog root under **Local folder**. No frontend checkout is needed to build or install the package. Running it requires a compatible plugin host.

For the first install, build the plugin and select its folder in **Install plugin → Environment** or **Local folder**. After editing, rebuild and [review the update](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins-install.md#update-or-remove). Environment installs remember the folder on the connected machine. To work on any installed plugin, including Plugin Manager, run it from your checkout with [development mode](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins-development.md#development-mode). For **Update from folder…**, select the local folder again. The development frontend runs the reviewed package. The Fide build uses the public service even when installed in the development frontend.

Run `pnpm check:host /path/to/frontend` with an installed frontend checkout to verify the host types used by Decisions, Saved Instructions, Cache Clock, Live Activity, Edit Warnings, Settings Surfaces, Source Control and Plugin Manager. This check uses the frontend’s TypeScript configuration and excludes the plugins’ local declarations. The standalone plugin builds and catalog tests do not need a frontend checkout.

The Fide integration tests use the frontend’s actual modules. With the frontend and catalog installed, run these from the frontend’s `apps/web` directory, replacing the example path.

```sh
export T3_PLUGIN_TEST_DIR=/absolute/path/to/t3code-plugin-catalog/plugins
pnpm exec vp test run --project unit "$T3_PLUGIN_TEST_DIR/fide/src/"
```

Each plugin lives in its own directory under `plugins/`. Write its `README.md` as the user guide shown in Desktop and on the catalog site. Explain where to start, what changes or persists, and what to check when a feature is unavailable. Keep build instructions here. Use the manifest description as the short summary and copy it into the catalog entry. Explain state-dependent behavior beside the control or in a tooltip available on hover and keyboard focus.

Register its relative path in [marketplace.json](marketplace.json). Follow the [keyword guide](https://plugins.christopherlally.com/plugins-catalog#choose-search-keywords) and copy the same optional `keywords` list from the manifest into its catalog entry. List examples last. The website shows plugins in this order.

Run `pnpm run index` after changing `marketplace.json` or any `plugin.json`, then commit `index.json`. The website reads only this generated file, so an outdated copy hides your change. `pnpm run bump` updates it for you. Run `pnpm test` to check the catalog and plugin behavior. The tests require no build or dependency installation.

## License

[MIT](LICENSE) © Christopher Lally. The Fide plugin includes code from T3 Tools Inc. and Fide Holdings, Inc. under [their MIT license](plugins/fide/LICENSE).

## Plugin packs

Thread Essentials groups Edit Warnings, Live Activity, Cache Clock and Decisions in `marketplace.json`. Each member has its own review and lifecycle. See the [catalog guide](https://plugins.christopherlally.com/plugins-catalog) for the pack format.
