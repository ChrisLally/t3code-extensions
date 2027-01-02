# Markdown Outline

Open **Outline** from a thread’s right panel. To use it in a dialog, turn on **Left sidebar** in **Settings → Plugins → Markdown Outline → Settings → Views** and set **Open by default in** to **Dialog**. It starts with `README.md` and checks `docs/README.md` if T3 cannot resolve the root file. Click the filename to choose a recent file or enter a workspace-relative `.md` or `.markdown` path. The dropdown searches the current checkout. If search is unavailable, enter the path directly or update the plugins frontend. Recent paths stay in memory while the panel or dialog is open.

## Navigate and edit

**Preview** shows a collapsible **On this page** sidebar. Choose a heading to jump to it, or scroll to follow the highlighted section. In narrow panels, use the sidebar icon to open the outline. Links are inert and remote images stay unloaded. **Source** edits the original file in the thread’s checkout. Changes autosave through T3’s shared file sessions. Switching back to Preview does not undo edits. Closing the dialog keeps them.

If another editor changes the file, review the conflict before overwriting or discarding your draft. Truncated files, read-only files and connections without write access remain view-only.

If you see **Unsaved changes** after a failed save, choose **Retry save** when the connection is available. Check the result before leaving the file.

## Acknowledgements

The heading sidebar was inspired by [maddada’s Docs extension](https://github.com/maddada/t3code-extensions/tree/main/extensions/docs).

## License

[MIT](https://github.com/ChrisLally/t3code-plugin-catalog/blob/main/LICENSE) © Christopher Lally
