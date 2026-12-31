# React thread surface

Build a tab with the running frontend’s React and theme. You can copy this directory into its own repository. Use Node 26 and pnpm 12, then run these commands from the template directory.

```sh
pnpm install
pnpm dev
```

Open the reported URL in T3 Browser and edit [src/entry.tsx](src/entry.tsx). The preview runs without installing the plugin. Add `?theme=light` or `?theme=dark` to the URL to check each theme.

## Install it

```sh
pnpm build
```

In **Settings → Plugins → Install plugin**, select **Local folder** on this device or **Environment** on a connected machine. Choose the directory containing `plugin.json`, review the generated JavaScript and enable the plugin. Open **React surface** from a thread’s right panel menu. The counter keeps its value across tab switches and resets for a new thread.

After further edits, rebuild and review the update in Settings.

## Share it

Change both `name` in [plugin.json](plugin.json) and `id` in the entry to the same unique identifier. Run `pnpm build` and commit `com.christopherlally.t3code-plugins/index.js` with your source changes. GitHub installs use that file and do not run a build.

## Use T3 components

The template already enables `hostModules` in `plugin.json` and loads the SDK’s UI declarations in `tsconfig.json`. The SDK forwards top-level `~/components/ui/*` imports automatically. [Check frontend compatibility](https://plugins.christopherlally.com/plugins-sdk#check-frontend-compatibility) before using experimental exports.

T3 supplies components such as Button only when the plugin is installed, so the preview cannot import them. Keep your view in a file that takes the component as a prop, and give each entry its own version.

```tsx
// src/Surface.tsx
import type { ComponentType } from "react";

type ButtonProps = { onClick: () => void; children: string };

export function Surface({ Button }: { Button: ComponentType<ButtonProps> }) {
  return <Button onClick={() => console.log("Saved")}>Save</Button>;
}
```

```tsx
// src/entry.tsx
import type { FrontendPlugin } from "t3code-plugins-sdk/types";
import { Button } from "~/components/ui/button";
import { Surface } from "./Surface";

export default function activate(): FrontendPlugin {
  return {
    id: "react-surface",
    contribute: {
      surface: { title: "React surface", Component: () => <Surface Button={Button} /> },
    },
  };
}
```

Copy the entry to `src/preview.tsx`, remove the Button import and pass `Button={(props) => <button type="button" {...props} />}` instead. Then select it in `vite.config.ts`.

```ts
t3Plugin({ entry: "src/entry.tsx", preview: { entry: "src/preview.tsx" } })
```

See the [UI reference](https://github.com/ChrisLally/t3code-plugins/blob/main/docs/user/plugins-ui.md) for component imports and theme tokens.
