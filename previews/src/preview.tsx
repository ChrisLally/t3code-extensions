import { EditWarnings } from "./EditWarnings";
import { FideMembers } from "./FideMembers";
import { GitHubDashboard } from "./GitHubDashboard";
import { InterfaceExtras } from "./InterfaceExtras";
import { ProjectNotes } from "./ProjectNotes";
import { SettingsSurfaces } from "./SettingsSurfaces";
import css from "./scene.css?inline";

const scenes = {
  "same-file-edit-warning": { title: "Edit Warnings", Scene: EditWarnings },
  fide: { title: "Fide", Scene: FideMembers },
  "github-dashboard": { title: "GitHub", Scene: GitHubDashboard },
  "interface-extras": { title: "Interface Extras", Scene: InterfaceExtras },
  "project-notes": { title: "Project Notes", Scene: ProjectNotes },
  "settings-surfaces": { title: "Appearance", Scene: SettingsSurfaces },
};

export default function activate() {
  const name = new URLSearchParams(location.search).get("plugin") ?? "";
  if (!Object.hasOwn(scenes, name))
    throw Error("Add ?plugin= with one of: " + Object.keys(scenes).join(", "));
  const { title, Scene } = scenes[name as keyof typeof scenes];
  const Component = () => (
    <>
      <style>{css}</style>
      <Scene />
    </>
  );
  return {
    id: name,
    contribute: { views: [{ id: "main", places: ["panel"], needsChat: true, title, Component }] },
  };
}
