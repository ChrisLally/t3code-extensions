# Decisions

Open **Decisions** in a chat header to search the project by text or chat title. Choose **Save decision** under a message, on text selected in a reply or beside an answer. **Open chat** returns to the source conversation if available.

Open questions appear first. Opening or refreshing the log checks the current chat and up to 11 other project chats. Only the latest 500 loaded timeline items and 500 recent request records per chat are considered. Older, folded or unopened history may be missing. Decisions never opens another thread to fetch history.

Only explicit saves go into local storage, grouped by environment and project ID. Anyone using this client profile may see them. They can include sensitive text and attachment names. Files are never copied. Removing the original chat or uninstalling the plugin does not erase these copies. Use **Remove saved copy** to delete one. An answer may still appear while its original card is loaded.

Requires a plugins frontend with message actions, selection actions and loaded question support. Run `pnpm test` and `pnpm run build` here. The SDK preview uses fictional chats and keeps edits in memory.
