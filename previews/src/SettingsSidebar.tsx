import {
  ArchiveIcon, BlocksIcon, BotIcon, CalendarClockIcon, FileDiffIcon, FlaskConicalIcon,
  FolderTreeIcon, GitBranchIcon, GlobeIcon, InfoIcon, KeyboardIcon, MessageSquareTextIcon,
  MessagesSquareIcon, MicIcon, PaletteIcon, PanelsTopLeftIcon, PlugIcon, SearchIcon, ServerIcon,
  Settings2Icon, ShieldCheckIcon, SmartphoneIcon, WrenchIcon, type LucideIcon,
} from "lucide-react";
import { useLayoutEffect, useRef } from "react";

const groups: { heading?: string; items: [string, LucideIcon][] }[] = [
  {
    items: [
      ["General", Settings2Icon],
      ["Appearance", PaletteIcon],
      ["Plugins", BlocksIcon],
      ["Chat", MessageSquareTextIcon],
      ["Diffs", FileDiffIcon],
      ["Keybindings", KeyboardIcon],
      ["Voice", MicIcon],
    ],
  },
  {
    heading: "Agents",
    items: [
      ["Providers", BotIcon],
      ["Tools", PlugIcon],
      ["Threads", MessagesSquareIcon],
      ["Browser", GlobeIcon],
      ["Devices", SmartphoneIcon],
      ["Scheduled tasks", CalendarClockIcon],
    ],
  },
  {
    heading: "Code",
    items: [
      ["Projects", PanelsTopLeftIcon],
      ["Source control & issues", GitBranchIcon],
      ["Worktrees", FolderTreeIcon],
    ],
  },
  {
    heading: "Connections",
    items: [
      ["Connections", ServerIcon],
      ["Sharing & access", ShieldCheckIcon],
    ],
  },
  {
    items: [
      ["Maintenance", WrenchIcon],
      ["Labs", FlaskConicalIcon],
      ["About", InfoIcon],
      ["Archived threads", ArchiveIcon],
    ],
  },
];

/** The data-slot names match T3, so a plugin's own CSS applies here too. */
export function SettingsSidebar({ active, scrollTop = 0 }: { active: string; scrollTop?: number }) {
  const viewport = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (viewport.current) viewport.current.scrollTop = scrollTop;
  }, [scrollTop]);
  return (
    <nav className="sidebar">
      <div
        ref={viewport}
        data-slot="scroll-area-viewport"
        style={{ flex: 1, minHeight: 0, overflowY: "auto", scrollbarWidth: "none" }}
      >
        <div data-slot="sidebar-content" style={{ padding: "var(--sidebar-content-inset)" }}>
          <div data-slot="settings-sidebar-search" className="sidebar-item">
            <SearchIcon size={15} />
            <span className="grow">Search</span>
            <kbd className="small">/</kbd>
          </div>
          {groups.map(({ heading, items }, index) => (
            <div key={index} style={{ marginTop: 10 }}>
              {heading && <div className="sidebar-heading">{heading}</div>}
              {items.map(([label, Icon]) => (
                <div key={label} className="sidebar-item" data-active={label === active || undefined}>
                  <Icon size={15} /> {label}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
