# Decisions

Click the **Decisions** bookmark in the chat header or at the bottom of the sidebar to search the project by text or chat title. The sidebar icon uses the chat you have open. Right-click the sidebar icon to hide it. With frontend `0.0.0-20270102.40` and Plugin Manager `0.0.0-20270102.36` or later, you can also right-click the header icon to hide it. Bring it back under **Settings → Plugins → Decisions → Settings → Chat header**. To keep Decisions beside your chat, turn on **Right panel** under **Settings → Plugins → Decisions → Settings → Views**. Type in **Add a decision** to write your own. It is linked to the chat you have open. You can also choose **Save decision** under a message, on text selected in a reply or beside an answer. **Open chat** returns to the source conversation if available.

The log covers the whole project. Choose **This chat** to see only items from the open chat.

## Which questions appear?

Open questions appear first. T3 must report a pending request for a question to appear as open. **Agent answer** identifies a reply attributed to another agent. Opening or refreshing the log checks the current chat and up to 11 other project chats. Only the latest 500 loaded timeline items and 500 recent request records per chat are considered. Older, folded or unopened history may be missing. Decisions never opens another thread to fetch history.

## Remove a saved decision

Only explicit saves go into local storage, grouped by environment and project ID. Anyone using this client profile may see them. They can include sensitive text and attachment names. Files are never copied. Removing the original chat or uninstalling the plugin does not erase these copies. Use **Remove saved copy** to delete one. A decision you typed has no other copy, so **Remove** deletes it for good. An answer may still appear while its original card is loaded.

If **Source unavailable** appears, the saved copy is still searchable. If **Save decision** is missing, check that the plugin is enabled.

If the sidebar icon is missing, right-click the bottom row to check that it isn’t hidden.
