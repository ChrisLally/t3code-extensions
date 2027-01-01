// @t3-plugin-imports {"@tanstack/react-router":["useNavigate"],"react":["useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/popover":["Popover","PopoverPopup","PopoverTitle","PopoverTrigger"],"~/components/ui/toast":["toastManager"],"~/plugins/loadedQuestions":["readLoadedQuestions"],"~/state/entities":["readThreadShell","readThreadShells"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useState":e},{"Fragment":t,"jsx":n,"jsxs":r},{"useNavigate":i},{"Popover":a,"PopoverPopup":o,"PopoverTitle":s,"PopoverTrigger":c},{"toastManager":l},{"readThreadShell":u,"readThreadShells":d},{"readLoadedQuestions":f}) => {







// src/log.ts
var p = (e, t) => "project-decisions-log." + JSON.stringify([e, t]);
function m(e) {
	return "noteId" in e ? JSON.stringify([
		e.threadId,
		"note",
		e.noteId
	]) : JSON.stringify([e.threadId, ..."requestId" in e ? ["question", e.requestId] : [
		e.role,
		e.messageId,
		e.text
	]]);
}
function h(e, t) {
	let n = e.getItem(t);
	if (n === null) return [];
	let r = JSON.parse(n);
	if (!Array.isArray(r) || !r.every((e) => typeof e?.threadId == "string" && typeof e.text == "string" && ("noteId" in e ? typeof e.noteId == "string" : "requestId" in e ? typeof e.requestId == "string" : typeof e.messageId == "string" && ["assistant", "user"].includes(e.role)))) throw Error("Saved decisions are invalid. No changes were made.");
	return r;
}
function g(e, t, n, r = !1) {
	let i = h(e, t).filter((e) => m(e) !== m(n)), a = r ? i : [n, ...i];
	return a.length ? e.setItem(t, JSON.stringify(a)) : e.removeItem(t), a;
}
function _(e, t) {
	return {
		threadId: e,
		text: t.trim(),
		noteId: `${Date.now()}-${Math.random()}`
	};
}
function v(e, t, n, r) {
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
function y({ data: i, threadId: a, query: o, setQuery: s, update: c, go: l }) {
	let { titles: u, saved: d, cards: f } = i, [p, h] = e(""), [g, v] = e(!1), y = new Set(d.map(m)), b = [
		...f.filter((e) => e.open),
		...d.map((e) => ({
			row: e,
			open: !1
		})),
		...f.filter((e) => !e.open && !y.has(m(e.row)))
	].filter(({ row: e }) => (!g || e.threadId === a) && (e.text + " " + (u.get(e.threadId) ?? "")).toLowerCase().includes(o.trim().toLowerCase()));
	return /* @__PURE__ */ r(t, { children: [
		/* @__PURE__ */ r("form", {
			className: "my-2 flex gap-2",
			onSubmit: (e) => {
				e.preventDefault(), p.trim() && c(_(a, p), !1) && (h(""), s(""));
			},
			children: [/* @__PURE__ */ n("input", {
				"aria-label": "Add a decision",
				placeholder: "Add a decision",
				className: "min-w-0 flex-1 rounded-md border bg-background px-2 py-1 text-sm",
				value: p,
				onChange: (e) => h(e.target.value)
			}), /* @__PURE__ */ n("button", {
				type: "submit",
				disabled: !p.trim(),
				className: "rounded-md border px-2 py-1 text-xs hover:bg-muted disabled:opacity-50",
				children: "Add"
			})]
		}),
		/* @__PURE__ */ n("div", {
			role: "group",
			"aria-label": "Show decisions from",
			className: "flex gap-1 text-xs",
			children: [!1, !0].map((e) => /* @__PURE__ */ n("button", {
				type: "button",
				"aria-pressed": g === e,
				className: "rounded-md px-2 py-1 " + (g === e ? "bg-muted" : "text-muted-foreground hover:bg-muted"),
				onClick: () => v(e),
				children: e ? "This chat" : "Whole project"
			}, String(e)))
		}),
		/* @__PURE__ */ r("p", {
			className: "my-2 text-xs text-muted-foreground",
			children: [
				"Saved copies stay on this device, even if you delete the chat. This list includes the last 500 loaded items from up to ",
				12,
				" chats. Older or unopened history may be missing."
			]
		}),
		/* @__PURE__ */ n("input", {
			type: "search",
			"aria-label": "Search project decisions",
			placeholder: "Search decisions or chats",
			className: "w-full rounded-md border bg-background px-2 py-1 text-sm",
			value: o,
			onChange: (e) => s(e.target.value)
		}),
		/* @__PURE__ */ r("div", {
			style: {
				maxHeight: "min(52vh, 28rem)",
				overflowY: "auto"
			},
			children: [!b.length && /* @__PURE__ */ n("p", {
				className: "py-4 text-sm text-muted-foreground",
				children: o ? "No matches." : `No decisions in this ${g ? "chat" : "project"} yet. Add one above, choose Save decision under a message or select text in a reply.`
			}), b.map(({ row: e, open: t }) => {
				let i = y.has(m(e)), a = "noteId" in e, o = u.get(e.threadId);
				return /* @__PURE__ */ r("article", {
					className: "border-b py-3 text-sm",
					children: [
						/* @__PURE__ */ r("div", {
							className: "flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ n("span", {
								className: "text-muted-foreground",
								children: t ? "Open question" : a ? "Added by you" : i ? "Saved" : "Answer"
							}), !t && /* @__PURE__ */ n("button", {
								type: "button",
								className: "hover:underline",
								title: a ? "This is the only copy. Removing it can’t be undone." : i ? "Remove only this local copy. The answer may still appear in loaded history." : "Save a copy on this device",
								onClick: () => c(e, i),
								children: a ? "Remove" : i ? "Remove saved copy" : "Save decision"
							})]
						}),
						/* @__PURE__ */ n("p", {
							className: "my-1 whitespace-pre-wrap wrap-anywhere",
							children: e.text
						}),
						o === void 0 ? /* @__PURE__ */ n("span", {
							className: "text-xs text-muted-foreground",
							children: "Source unavailable"
						}) : /* @__PURE__ */ r("button", {
							type: "button",
							className: "block max-w-full truncate text-xs text-muted-foreground hover:underline",
							onClick: () => void l(e.threadId),
							children: ["Open chat · ", o]
						})
					]
				}, m(e));
			})]
		})
	] });
}
// src/entry.tsx
function b(e) {
	l.add({
		type: "error",
		title: "Decisions could not complete the action",
		description: e instanceof Error ? e.message : String(e)
	});
}
function x({ environmentId: e, threadId: t, messageId: n, text: r, role: i }) {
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
		b(e);
	}
}
function S(e) {
	let t = u(e);
	if (!t) throw Error("Project unavailable. Reopen the chat.");
	let n = p(e.environmentId, t.projectId), r = d(), i = new Map(r.filter((n) => n.environmentId === e.environmentId && n.projectId === t.projectId).map((e) => [e.id, e.title]));
	return i.set(e.threadId, t.title), {
		key: n,
		titles: i,
		projectId: t.projectId,
		saved: h(localStorage, n),
		cards: v(e, t.projectId, r, f)
	};
}
function C(e) {
	try {
		return {
			data: S(e),
			error: null
		};
	} catch (e) {
		return {
			data: null,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
function w({ environmentId: a, threadId: o, title: s, close: c }) {
	let l = i(), [{ data: d, error: f }, p] = e(() => C({
		environmentId: a,
		threadId: o
	})), [m, h] = e("");
	return /* @__PURE__ */ r(t, { children: [/* @__PURE__ */ r("div", {
		className: "flex items-center justify-between",
		children: [s, /* @__PURE__ */ n("button", {
			type: "button",
			className: "ml-auto text-xs hover:underline",
			onClick: () => p(C({
				environmentId: a,
				threadId: o
			})),
			children: "Refresh"
		})]
	}), d ? /* @__PURE__ */ n(y, {
		data: d,
		threadId: o,
		query: m,
		setQuery: h,
		update: (e, t) => {
			try {
				let n = g(localStorage, d.key, e, t);
				return p({
					data: {
						...d,
						saved: n
					},
					error: null
				}), !0;
			} catch (e) {
				return b(e), !1;
			}
		},
		go: async (e) => {
			try {
				let t = {
					environmentId: a,
					threadId: e
				};
				if (u(t)?.projectId !== d.projectId) throw Error("Source chat unavailable.");
				await l({
					to: "/$environmentId/$threadId",
					params: t
				}), c();
			} catch (e) {
				b(e);
			}
		}
	}) : /* @__PURE__ */ n("p", {
		role: "alert",
		className: "text-sm",
		children: f
	})] });
}
function T(t) {
	let [i, l] = e(!1);
	return /* @__PURE__ */ r(a, {
		open: i,
		onOpenChange: l,
		children: [/* @__PURE__ */ n(c, {
			className: "rounded-md px-2 py-1 text-xs hover:bg-muted",
			children: "Decisions"
		}), i && /* @__PURE__ */ n(o, {
			align: "end",
			width: "lg",
			className: "max-w-[calc(100vw-2rem)]",
			children: /* @__PURE__ */ n(w, {
				environmentId: t.environmentId,
				threadId: t.threadId,
				title: /* @__PURE__ */ n(s, { children: "Project decisions" }),
				close: () => l(!1)
			})
		})]
	});
}
function E({ activeThread: e, close: t }) {
	return e ? /* @__PURE__ */ n(w, {
		environmentId: e.environmentId,
		threadId: e.threadId,
		close: t
	}) : /* @__PURE__ */ n("p", {
		className: "text-sm",
		children: "Open a chat to see the decisions saved for its project."
	});
}
function D({ className: e }) {
	return /* @__PURE__ */ n("svg", {
		"aria-hidden": !0,
		className: e,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children: /* @__PURE__ */ n("path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" })
	});
}
var O = {
	id: "save",
	label: "Save decision",
	run: x
};
function k() {
	return {
		id: "project-decisions-log",
		contribute: {
			chatHeader: [{
				id: "log",
				value: T
			}],
			sidebarActions: [{
				id: "log",
				label: "Decisions",
				icon: D,
				opens: { Dialog: E }
			}],
			messageActions: [O],
			selectionMenu: [O]
		}
	};
}


return k;
})(__host("react"),__host("react/jsx-runtime"),__host("@tanstack/react-router"),__host("~/components/ui/popover"),__host("~/components/ui/toast"),__host("~/state/entities"),__host("~/plugins/loadedQuestions"));
export default function activate(context) { return __t3PluginFactory(context); }
