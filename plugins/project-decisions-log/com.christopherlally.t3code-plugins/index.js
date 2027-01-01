// @t3-plugin-imports {"@tanstack/react-router":["useNavigate"],"react":["useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/popover":["Popover","PopoverPopup","PopoverTitle","PopoverTrigger"],"~/components/ui/toast":["toastManager"],"~/plugins/loadedQuestions":["readLoadedQuestions"],"~/state/entities":["readThreadShell","readThreadShells"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"Fragment":e,"jsx":t,"jsxs":n},{"useState":r},{"useNavigate":i},{"Popover":a,"PopoverPopup":o,"PopoverTitle":s,"PopoverTrigger":c},{"toastManager":l},{"readThreadShell":u,"readThreadShells":d},{"readLoadedQuestions":f}) => {







// src/log.ts
var p = (e, t) => "project-decisions-log." + JSON.stringify([e, t]);
function m(e) {
	return JSON.stringify([e.threadId, ..."requestId" in e ? ["question", e.requestId] : [
		e.role,
		e.messageId,
		e.text
	]]);
}
function h(e, t) {
	let n = e.getItem(t);
	if (n === null) return [];
	let r = JSON.parse(n);
	if (!Array.isArray(r) || !r.every((e) => typeof e?.threadId == "string" && typeof e.text == "string" && ("requestId" in e ? typeof e.requestId == "string" : typeof e.messageId == "string" && ["assistant", "user"].includes(e.role)))) throw Error("Saved decisions are invalid. No changes were made.");
	return r;
}
function g(e, t, n, r = !1) {
	let i = h(e, t).filter((e) => m(e) !== m(n)), a = r ? i : [n, ...i];
	return a.length ? e.setItem(t, JSON.stringify(a)) : e.removeItem(t), a;
}
function _(e, t, n, r) {
	let i = /* @__PURE__ */ new Set([e.threadId]);
	for (let r of n) {
		if (i.size >= 12) break;
		r.environmentId === e.environmentId && r.projectId === t && i.add(r.id);
	}
	let a = /* @__PURE__ */ new Set();
	return Array.from(i).flatMap((t) => r({
		environmentId: e.environmentId,
		threadId: t
	}).flatMap(({ requestId: e, text: n, open: r }) => {
		let i = {
			threadId: t,
			requestId: e,
			text: n
		}, o = m(i);
		return a.has(o) ? [] : (a.add(o), [{
			row: i,
			open: r
		}]);
	})).sort((e, t) => Number(t.open) - Number(e.open));
}
// src/LogView.tsx
function v({ data: r, query: i, setQuery: a, update: o, go: s }) {
	let { titles: c, saved: l, cards: u } = r, d = new Set(l.map(m)), f = [
		...u.filter((e) => e.open),
		...l.map((e) => ({
			row: e,
			open: !1
		})),
		...u.filter((e) => !e.open && !d.has(m(e.row)))
	].filter(({ row: e }) => (e.text + " " + (c.get(e.threadId) ?? "")).toLowerCase().includes(i.trim().toLowerCase()));
	return /* @__PURE__ */ n(e, { children: [
		/* @__PURE__ */ n("p", {
			className: "my-2 text-xs text-muted-foreground",
			children: [
				"Saved copies stay on this device, even if you delete the chat. This list includes the last 500 loaded items from up to ",
				12,
				" chats. Older or unopened history may be missing."
			]
		}),
		/* @__PURE__ */ t("input", {
			type: "search",
			"aria-label": "Search project decisions",
			placeholder: "Search decisions or chats",
			className: "w-full rounded-md border bg-background px-2 py-1 text-sm",
			value: i,
			onChange: (e) => a(e.target.value)
		}),
		/* @__PURE__ */ n("div", {
			style: {
				maxHeight: "min(52vh, 28rem)",
				overflowY: "auto"
			},
			children: [!f.length && /* @__PURE__ */ t("p", {
				className: "py-4 text-sm text-muted-foreground",
				children: i ? "No matches." : "No decisions yet. Choose Save decision under a message or select text in a reply."
			}), f.map(({ row: e, open: r }) => {
				let i = d.has(m(e)), a = c.get(e.threadId);
				return /* @__PURE__ */ n("article", {
					className: "border-b py-3 text-sm",
					children: [
						/* @__PURE__ */ n("div", {
							className: "flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ t("span", {
								className: "text-muted-foreground",
								children: r ? "Open question" : i ? "Saved" : "Answer"
							}), !r && /* @__PURE__ */ t("button", {
								type: "button",
								className: "hover:underline",
								title: i ? "Remove only this local copy. The answer may still appear in loaded history." : "Save a copy on this device",
								onClick: () => o(e, i),
								children: i ? "Remove saved copy" : "Save decision"
							})]
						}),
						/* @__PURE__ */ t("p", {
							className: "my-1 whitespace-pre-wrap wrap-anywhere",
							children: e.text
						}),
						a === void 0 ? /* @__PURE__ */ t("span", {
							className: "text-xs text-muted-foreground",
							children: "Source unavailable"
						}) : /* @__PURE__ */ n("button", {
							type: "button",
							className: "block max-w-full truncate text-xs text-muted-foreground hover:underline",
							onClick: () => void s(e.threadId),
							children: ["Open chat · ", a]
						})
					]
				}, m(e));
			})]
		})
	] });
}
// src/entry.tsx
function y(e) {
	l.add({
		type: "error",
		title: "Decisions could not complete the action",
		description: e instanceof Error ? e.message : String(e)
	});
}
function b({ environmentId: e, threadId: t, messageId: n, text: r, role: i }) {
	try {
		let a = u({
			environmentId: e,
			threadId: t
		});
		if (!a) throw Error("Source chat unavailable. Reopen it and try again.");
		g(localStorage, p(e, a.projectId), {
			threadId: t,
			messageId: n,
			text: r,
			role: i
		}), l.add({
			type: "success",
			title: "Saved to Decisions on this device"
		});
	} catch (e) {
		y(e);
	}
}
function x(e) {
	let t = u(e);
	if (!t) throw Error("Project unavailable. Reopen the chat.");
	let n = p(e.environmentId, t.projectId), r = d(), i = new Map(r.filter((n) => n.environmentId === e.environmentId && n.projectId === t.projectId).map((e) => [e.id, e.title]));
	return i.set(e.threadId, t.title), {
		key: n,
		titles: i,
		projectId: t.projectId,
		saved: h(localStorage, n),
		cards: _(e, t.projectId, r, f)
	};
}
function S({ environmentId: e, threadId: l }) {
	let d = i(), [f, p] = r(null), [m, h] = r("");
	function _() {
		try {
			p(x({
				environmentId: e,
				threadId: l
			}));
		} catch (e) {
			p(null), y(e);
		}
	}
	return /* @__PURE__ */ n(a, {
		open: !!f,
		onOpenChange: (e) => {
			e ? _() : (p(null), h(""));
		},
		children: [/* @__PURE__ */ t(c, {
			className: "rounded-md px-2 py-1 text-xs hover:bg-muted",
			children: "Decisions"
		}), f && /* @__PURE__ */ n(o, {
			align: "end",
			width: "lg",
			className: "max-w-[calc(100vw-2rem)]",
			children: [/* @__PURE__ */ n("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ t(s, { children: "Project decisions" }), /* @__PURE__ */ t("button", {
					type: "button",
					className: "text-xs hover:underline",
					onClick: _,
					children: "Refresh"
				})]
			}), /* @__PURE__ */ t(v, {
				data: f,
				query: m,
				setQuery: h,
				update: (e, t) => {
					try {
						p({
							...f,
							saved: g(localStorage, f.key, e, t)
						});
					} catch (e) {
						y(e);
					}
				},
				go: async (t) => {
					try {
						let n = {
							environmentId: e,
							threadId: t
						};
						if (u(n)?.projectId !== f.projectId) throw Error("Source chat unavailable.");
						await d({
							to: "/$environmentId/$threadId",
							params: n
						}), p(null), h("");
					} catch (e) {
						y(e);
					}
				}
			})]
		})]
	});
}
var C = {
	id: "save",
	label: "Save decision",
	run: b
};
function w() {
	return {
		id: "project-decisions-log",
		contribute: {
			chatHeader: [{
				id: "log",
				value: S
			}],
			messageActions: [C],
			selectionMenu: [C]
		}
	};
}


return w;
})(__host("react/jsx-runtime"),__host("react"),__host("@tanstack/react-router"),__host("~/components/ui/popover"),__host("~/components/ui/toast"),__host("~/state/entities"),__host("~/plugins/loadedQuestions"));
export default function activate(context) { return __t3PluginFactory(context); }
