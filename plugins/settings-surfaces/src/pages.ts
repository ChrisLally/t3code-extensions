export const pages = [
  { id: "plugins", icon: "blocks", title: "Plugins" },
  { id: "appearance", icon: "palette", title: "Appearance" },
  { id: "keybindings", icon: "keyboard", title: "Keybindings" },
  { id: "browser", icon: "globe", title: "Browser settings" },
  { id: "devices", icon: "smartphone", title: "Device settings" },
  { id: "voice", icon: "mic", title: "Voice" },
  { id: "archived", icon: "archive", title: "Archived threads" },
  { id: "diagnostics", icon: "wrench", title: "Diagnostics" },
] as const;

export type PageId = (typeof pages)[number]["id"];
