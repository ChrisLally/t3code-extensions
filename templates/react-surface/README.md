# React thread surface

Build a tab with the running frontend’s React, Button and theme. You can copy this directory into its own repository. Use Node 26 and pnpm 12, then run these commands from the template directory.

```sh
pnpm install
pnpm build
```

In **Settings → Plugins → Install plugin**, select **Local folder** on this device or **Environment** on a connected machine. Choose the directory containing `plugin.json`, review the generated JavaScript and enable the plugin. Open **React surface** from a thread’s right panel menu. The counter keeps its value across tab switches and resets for a new thread.

Edit [src/entry.tsx](src/entry.tsx), rebuild and review the update in Settings. Before sharing your plugin, change both `name` in [plugin.json](plugin.json) and `id` in the entry to the same unique identifier. Include the generated `com.christopherlally.t3code-plugins/index.js` in the package you distribute. The template ignores this file in Git.

See the [UI reference](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins-ui.md) for component imports and theme tokens.
