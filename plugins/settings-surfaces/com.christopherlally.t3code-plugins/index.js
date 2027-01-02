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
		icon: "blocks",
		title: "Plugins"
	},
	{
		id: "appearance",
		icon: "palette",
		title: "Appearance"
	},
	{
		id: "keybindings",
		icon: "keyboard",
		title: "Keybindings"
	},
	{
		id: "browser",
		icon: "globe",
		title: "Browser settings"
	},
	{
		id: "devices",
		icon: "smartphone",
		title: "Device settings"
	},
	{
		id: "voice",
		icon: "mic",
		title: "Voice"
	},
	{
		id: "archived",
		icon: "archive",
		title: "Archived threads"
	},
	{
		id: "diagnostics",
		icon: "wrench",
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
/*!
MIT License

Copyright (c) 2026 Christopher Lally

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

# Licenses

The app does not bundle any dependencies with licenses.

*/
