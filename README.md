# Christopher Lally’s T3 Code extensions

My personal collection of extensions for [fide/t3code-extensions](https://github.com/fide/t3code-extensions), a custom frontend for T3 Code Desktop.

If you don’t see **Settings → Extensions**, follow the [frontend setup guide](https://github.com/fide/t3code-extensions#try-the-github-checkout) first. You can leave the Fide workspace extension off.

## Interface Extras

[Interface Extras](extensions/interface-extras/) keeps the search field visible while you scroll the Settings sidebar. After installing, search Settings for “sticky” and turn on **Keep settings search visible**. It’s off by default.

You can also change this option in **Settings → Extensions → Interface Extras**.

## Install from GitHub

1. Open **Settings → Extensions → Install extension**.
2. Paste `https://github.com/ChrisLally/t3code-extensions` and select **Next**.
3. Choose **Interface Extras** and review its files and revision. JavaScript extensions can read conversations and run commands in connected environments. Choose **Install and enable** only if you trust the code.
4. Choose **Reload frontend** if prompted.

To update, repeat the steps with the same URL and choose **Replace and enable** after reviewing the changes. Installed copies stay on the revision you approved until you replace them.

## Development

To try local edits, choose **Local folder** in the installer and select `extensions/interface-extras/`. Reinstall from that folder after each edit.

Each extension lives in its own directory under `extensions/`. Register its relative path in [marketplace.json](marketplace.json). Run `node --test` to check the catalog and extension behavior. No build or package installation is required.

## License

[MIT](LICENSE) © Christopher Lally
