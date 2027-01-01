import * as React from "react";
import activate from "../../plugins/project-notes/com.christopherlally.t3code-plugins/index.js";
import { SettingsSidebar } from "./SettingsSidebar";

const [tab] = activate({ React }).contribute.toolsTabs;
const sample = `Before the next release
- Check the inbox filters on a narrow window
- Ask Sam about the archive shortcut
- Update the navigation screenshots`;

export function ProjectNotes() {
  const page = React.useRef<HTMLDivElement>(null);
  // Type into the plugin's own field, which starts empty and keeps its text private.
  React.useEffect(() => {
    const field = page.current?.querySelector("textarea");
    if (!field) throw Error("Project Notes no longer renders a text area.");
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(field, sample);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }, []);
  return (
    <div className="scene">
      <SettingsSidebar active="Tools" />
      <div className="settings-page" ref={page}>
        <style>{`
          .settings-page textarea { display: block; border-radius: 10px; border-color: var(--line) !important; background: var(--card); color: inherit; font: inherit; line-height: 1.6; resize: none; }
        `}</style>
        <h2>Tools</h2>
        <div
          className="row"
          style={{ gap: 6, padding: "10px 0", margin: "0 0 18px", borderBlock: "1px solid var(--line)" }}
        >
          <span className="button">MCP servers</span>
          <span className="button selected">{tab.label}</span>
        </div>
        <tab.Component />
      </div>
    </div>
  );
}
