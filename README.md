# ChrisLally’s T3 Code extensions

A personal collection for the [extension-capable T3 Code frontend](https://github.com/fide/t3code-extensions). These extensions require a compatible frontend.

## Install from GitHub

1. Open **Settings → Extensions → Install extension**.
2. Paste `https://github.com/ChrisLally/t3code-extensions` and select **Next**.
3. Choose an extension, review its files and revision, then choose **Install and enable** if you trust the code.

JavaScript extensions run with frontend privileges. To review an update, install from the same URL again. To try local edits, choose **Local folder** and select the extension directory.

## Interface Extras

[Interface Extras](extensions/interface-extras/) adds an optional switch in **Settings → Appearance → Interface**. Search for “sticky” and turn on **Keep settings search visible**. The search field stays at the top as you scroll the Settings sidebar.

The switch starts off. You can also change it from the extension’s details in **Settings → Extensions**.

## Development

Each extension lives in its own directory under `extensions/`. Register its relative path in [marketplace.json](marketplace.json). Run `node --test` to check the catalog and extension behavior. No build or package installation is required.
