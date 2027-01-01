export const pages = [
  { id: "plugins", title: "Plugins", defaultOn: true },
  { id: "appearance", title: "Appearance" },
  { id: "keybindings", title: "Keybindings" },
  { id: "browser", title: "Browser settings" },
  { id: "devices", title: "Device settings" },
  { id: "voice", title: "Voice" },
  { id: "archived", title: "Archived threads" },
  { id: "diagnostics", title: "Diagnostics" },
] as const;

export type PageId = (typeof pages)[number]["id"];
