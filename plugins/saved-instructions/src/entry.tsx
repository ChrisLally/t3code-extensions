import type { FrontendPlugin } from "t3code-plugins-sdk/types";
import { InstructionsMenu } from "./InstructionsMenu";
import { InstructionsSettings } from "./InstructionsSettings";

export default function activate(): FrontendPlugin {
  return {
    id: "saved-instructions",
    SettingsPanel: InstructionsSettings,
    contribute: { composerActions: [{ id: "menu", value: InstructionsMenu }] },
  };
}
