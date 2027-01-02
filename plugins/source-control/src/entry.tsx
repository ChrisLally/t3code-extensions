import type { PluginViewProps } from "t3code-plugins-sdk/types";
import { Panel } from "./Panel";

function View({ active, chat }: PluginViewProps) {
  return active && chat ? (
    <Panel key={JSON.stringify([chat.environmentId, chat.threadId])} chat={chat} />
  ) : null;
}

export default function activate() {
  return {
    id: "source-control",
    contribute: {
      views: [
        {
          id: "main",
          places: ["panel"],
          needsChat: true,
          title: "Source Control",
          Component: View,
        },
      ],
    },
  };
}
