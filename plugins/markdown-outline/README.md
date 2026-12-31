# Markdown Outline

Open **Outline** from a thread’s right panel. It starts with `README.md` and checks `docs/README.md` if T3 cannot resolve the root file. Click the filename to choose a recent file or enter a workspace-relative `.md` or `.markdown` path. The dropdown searches the current checkout. This build requires a frontend that exposes `useProjectFilePickerQuery` from `~/components/files/projectFilesQueryState`. Recent paths stay in memory while the thread panel is mounted.

**Preview** renders Markdown with a heading picker. Links are inert and remote images stay unloaded. **Source** edits the original file in the thread’s checkout. Changes autosave through T3’s shared file sessions. Switching back to Preview does not undo edits.

If another editor changes the file, review the conflict before overwriting or discarding your draft. Truncated files, read-only files and connections without write access remain view-only.

This trusted JavaScript plugin uses T3’s internal file and editor modules. The standalone Vite preview only demonstrates path selection with sample text. Test rendering and editing in Desktop.
