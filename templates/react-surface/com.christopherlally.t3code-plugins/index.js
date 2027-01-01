// @t3-plugin-imports {"react":["useState"],"react/jsx-runtime":["jsx","jsxs"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useState":e},{"jsx":t,"jsxs":n}) => {


// src/entry.tsx
function r({ chat: r }) {
	let [i, a] = e(0);
	return /* @__PURE__ */ n("section", {
		style: {
			padding: 16,
			background: "var(--card)",
			color: "var(--foreground)"
		},
		children: [/* @__PURE__ */ t("p", { children: r?.projectName ?? "This thread" }), /* @__PURE__ */ n("button", {
			type: "button",
			onClick: () => a((e) => e + 1),
			style: {
				padding: "6px 12px",
				border: "1px solid var(--border)",
				borderRadius: "var(--radius)",
				background: "var(--primary)",
				color: "var(--primary-foreground)",
				font: "inherit"
			},
			children: ["Clicks: ", i]
		})]
	});
}
function i() {
	return {
		id: "react-surface",
		contribute: { views: [{
			id: "main",
			places: ["panel"],
			needsChat: !0,
			title: "React surface",
			Component: r
		}] }
	};
}


return i;
})(__host("react"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
