// Delete this file after updating to the first SDK whose selectionMenu passes `markdown`.
import type {} from "t3code-plugins-sdk/types";

declare module "t3code-plugins-sdk/types" {
  interface PluginMessageContext {
    readonly markdown: string;
  }
}
