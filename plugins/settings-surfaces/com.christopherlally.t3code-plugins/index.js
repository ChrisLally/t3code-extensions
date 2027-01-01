// @t3-plugin-imports {"react/jsx-runtime":["jsx"],"~/plugins/SettingsPageSurface":["SettingsPageSurface"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"SettingsPageSurface":e},{"jsx":t}) => {


// src/entry.tsx
var n = [
	{
		id: "plugins",
		title: "Plugins"
	},
	{
		id: "appearance",
		title: "Appearance"
	},
	{
		id: "keybindings",
		title: "Keybindings"
	},
	{
		id: "browser",
		title: "Browser settings"
	},
	{
		id: "devices",
		title: "Device settings"
	},
	{
		id: "voice",
		title: "Voice"
	},
	{
		id: "archived",
		title: "Archived threads"
	},
	{
		id: "diagnostics",
		title: "Diagnostics"
	}
].map((n) => ({
	...n,
	places: ["panel"],
	needsChat: !1,
	defaults: { panel: n.id === "plugins" },
	Component: ({ active: r }) => /* @__PURE__ */ t(e, {
		page: n.id,
		active: r
	})
}));
function r() {
	return {
		id: "settings-surfaces",
		SettingsPanel: () => /* @__PURE__ */ t("p", {
			className: "text-sm text-muted-foreground",
			children: "Changes here also apply in Settings. Close Settings or Usage to see these surfaces again. Removing both shortcuts closes the page in every chat on this device."
		}),
		contribute: { views: n }
	};
}


return r;
})(__host("~/plugins/SettingsPageSurface"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
