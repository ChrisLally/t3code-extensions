import type { FrontendPlugin } from "t3code-plugins-sdk/types";
import { InstructionsMenu } from "./InstructionsMenu";
import { InstructionsView } from "./InstructionsView";
import { SelectionDialog } from "./SelectionDialog";
import { saveSelection } from "./store";

export default function activate(): FrontendPlugin {
  return {
    id: "saved-instructions",
    Runtime: SelectionDialog,
    contribute: {
      selectionMenu: [
        { id: "save", label: "Save as instruction", run: ({ markdown }) => saveSelection(markdown) },
      ],
      composerActions: [{ id: "menu", value: InstructionsMenu }],
      views: [
        {
          id: "manage",
          title: "Saved Instructions",
          icon: "message-square-text",
          Component: InstructionsView,
          needsChat: false,
          // A panel needs a chat, so the shortcut opens the dialog, which works anywhere.
          defaults: { sidebar: true, sidebarOpens: "dialog" },
        },
      ],
    },
  };
}
