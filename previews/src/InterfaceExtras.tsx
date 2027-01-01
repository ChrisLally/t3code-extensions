import activate from "../../plugins/interface-extras/com.christopherlally.t3code-plugins/index.js";
import { BlocksIcon } from "lucide-react";
import { SettingsSidebar } from "./SettingsSidebar";

const [toggle] = activate().contribute.appearanceToggles;

export function InterfaceExtras() {
  return (
    <div className="scene">
      <style>{toggle.css}</style>
      <SettingsSidebar active="Plugins" scrollTop={62} />
      <div className="settings-page">
        <h2 className="row">
          <BlocksIcon size={16} /> Interface Extras
        </h2>
        <div className="settings-group settings-row">
          <div className="grow">
            <h3>{toggle.title}</h3>
            <p className="muted small">{toggle.description}</p>
          </div>
          <span className="switch" data-on />
        </div>
      </div>
    </div>
  );
}
