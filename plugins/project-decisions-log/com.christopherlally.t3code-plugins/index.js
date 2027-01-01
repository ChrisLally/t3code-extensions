// @t3-plugin-imports {"@tanstack/react-router":["useNavigate"],"react":["useEffect","useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/popover":["Popover","PopoverPopup","PopoverTitle","PopoverTrigger"],"~/components/ui/toast":["toastManager"],"~/plugins/loadedQuestions":["readLoadedQuestions"],"~/state/entities":["readThreadShell","readThreadShells"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useEffect":e,"useState":t},{"Fragment":n,"jsx":r,"jsxs":i},{"useNavigate":a},{"Popover":o,"PopoverPopup":s,"PopoverTitle":c,"PopoverTrigger":l},{"toastManager":u},{"readThreadShell":d,"readThreadShells":f},{"readLoadedQuestions":p}) => {







// src/log.ts
var m = (e, t) => "project-decisions-log." + JSON.stringify([e, t]);
function h(e) {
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
function g(e, t) {
	let n = e.getItem(t);
	if (n === null) return [];
	let r = JSON.parse(n);
	if (!Array.isArray(r) || !r.every((e) => typeof e?.threadId == "string" && typeof e.text == "string" && ("noteId" in e ? typeof e.noteId == "string" : "requestId" in e ? typeof e.requestId == "string" : typeof e.messageId == "string" && ["assistant", "user"].includes(e.role)))) throw Error("Saved decisions are invalid. No changes were made.");
	return r;
}
function _(e, t, n, r = !1) {
	let i = g(e, t).filter((e) => h(e) !== h(n)), a = r ? i : [n, ...i];
	return a.length ? e.setItem(t, JSON.stringify(a)) : e.removeItem(t), a;
}
function v(e, t) {
	return {
		threadId: e,
		text: t.trim(),
		noteId: `${Date.now()}-${Math.random()}`
	};
}
function y(e, t, n, r) {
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
		}, o = h(i);
		return a.has(o) ? [] : (a.add(o), [{
			row: i,
			open: r
		}]);
	})).sort((e, t) => Number(t.open) - Number(e.open));
}
// src/LogView.tsx
function b({ data: e, threadId: a, query: o, setQuery: s, update: c, go: l }) {
	let { titles: u, saved: d, cards: f } = e, [p, m] = t(""), [g, _] = t(!1), y = new Set(d.map(h)), b = [
		...f.filter((e) => e.open),
		...d.map((e) => ({
			row: e,
			open: !1
		})),
		...f.filter((e) => !e.open && !y.has(h(e.row)))
	].filter(({ row: e }) => (!g || e.threadId === a) && (e.text + " " + (u.get(e.threadId) ?? "")).toLowerCase().includes(o.trim().toLowerCase()));
	return /* @__PURE__ */ i(n, { children: [
		/* @__PURE__ */ i("form", {
			className: "my-2 flex gap-2",
			onSubmit: (e) => {
				e.preventDefault(), p.trim() && c(v(a, p), !1) && (m(""), s(""));
			},
			children: [/* @__PURE__ */ r("input", {
				"aria-label": "Add a decision",
				placeholder: "Add a decision",
				className: "min-w-0 flex-1 rounded-md border bg-background px-2 py-1 text-sm",
				value: p,
				onChange: (e) => m(e.target.value)
			}), /* @__PURE__ */ r("button", {
				type: "submit",
				disabled: !p.trim(),
				className: "rounded-md border px-2 py-1 text-xs hover:bg-muted disabled:opacity-60",
				children: "Add"
			})]
		}),
		/* @__PURE__ */ r("div", {
			role: "group",
			"aria-label": "Show decisions from",
			className: "flex gap-1 text-xs",
			children: [!1, !0].map((e) => /* @__PURE__ */ r("button", {
				type: "button",
				"aria-pressed": g === e,
				className: "rounded-md px-2 py-1 " + (g === e ? "bg-muted" : "text-muted-foreground hover:bg-muted"),
				onClick: () => _(e),
				children: e ? "This chat" : "Whole project"
			}, String(e)))
		}),
		/* @__PURE__ */ i("p", {
			className: "my-2 text-xs text-muted-foreground",
			children: [
				"Saved copies stay on this device, even if you delete the chat. This list includes the last 500 loaded items from up to ",
				12,
				" chats. Older or unopened history may be missing."
			]
		}),
		/* @__PURE__ */ r("input", {
			type: "search",
			"aria-label": "Search project decisions",
			placeholder: "Search decisions or chats",
			className: "w-full rounded-md border bg-background px-2 py-1 text-sm",
			value: o,
			onChange: (e) => s(e.target.value)
		}),
		/* @__PURE__ */ i("div", {
			style: {
				maxHeight: "min(52vh, 28rem)",
				overflowY: "auto"
			},
			children: [!b.length && /* @__PURE__ */ r("p", {
				className: "py-4 text-sm text-muted-foreground",
				children: o ? "No matches." : `No decisions in this ${g ? "chat" : "project"} yet. Add one above, choose Save decision under a message or select text in a reply.`
			}), b.map(({ row: e, open: t }) => {
				let n = y.has(h(e)), a = "noteId" in e, o = u.get(e.threadId);
				return /* @__PURE__ */ i("article", {
					className: "border-b py-3 text-sm",
					children: [
						/* @__PURE__ */ i("div", {
							className: "flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ r("span", {
								className: "text-muted-foreground",
								children: t ? "Open question" : a ? "Added by you" : n ? "Saved" : "Answer"
							}), !t && /* @__PURE__ */ r("button", {
								type: "button",
								className: "hover:underline",
								title: a ? "This is the only copy. Removing it can’t be undone." : n ? "Remove only this local copy. The answer may still appear in loaded history." : "Save a copy on this device",
								onClick: () => c(e, n),
								children: a ? "Remove" : n ? "Remove saved copy" : "Save decision"
							})]
						}),
						/* @__PURE__ */ r("p", {
							className: "my-1 whitespace-pre-wrap wrap-anywhere",
							children: e.text
						}),
						o === void 0 ? /* @__PURE__ */ r("span", {
							className: "text-xs text-muted-foreground",
							children: "Source unavailable"
						}) : /* @__PURE__ */ i("button", {
							type: "button",
							className: "block max-w-full truncate text-xs text-muted-foreground hover:underline",
							onClick: () => void l(e.threadId),
							children: ["Open chat · ", o]
						})
					]
				}, h(e));
			})]
		})
	] });
}
// src/entry.tsx
function x(e) {
	u.add({
		type: "error",
		title: "Decisions could not complete the action",
		description: e instanceof Error ? e.message : String(e)
	});
}
var S = new EventTarget();
function C({ environmentId: e, threadId: t, messageId: n, text: r, role: i }) {
	try {
		let a = d({
			environmentId: e,
			threadId: t
		});
		if (!a) throw Error("Source chat unavailable. Reopen it and try again.");
		_(localStorage, m(e, a.projectId), {
			threadId: t,
			messageId: n,
			text: r,
			role: i
		}), S.dispatchEvent(new Event("saved")), u.add({
			type: "success",
			title: "Saved to Decisions on this device"
		});
	} catch (e) {
		x(e);
	}
}
function w(e) {
	let t = d(e);
	if (!t) throw Error("Project unavailable. Reopen the chat.");
	let n = m(e.environmentId, t.projectId), r = f(), i = new Map(r.filter((n) => n.environmentId === e.environmentId && n.projectId === t.projectId).map((e) => [e.id, e.title]));
	return i.set(e.threadId, t.title), {
		key: n,
		titles: i,
		projectId: t.projectId,
		saved: g(localStorage, n),
		cards: y(e, t.projectId, r, p)
	};
}
function T(e) {
	try {
		return {
			data: w(e),
			error: null
		};
	} catch (e) {
		return {
			data: null,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
function E({ environmentId: o, threadId: s, title: c, close: l }) {
	let u = a(), [{ data: f, error: p }, m] = t(() => T({
		environmentId: o,
		threadId: s
	}));
	e(() => {
		let e = () => m(T({
			environmentId: o,
			threadId: s
		}));
		return S.addEventListener("saved", e), () => S.removeEventListener("saved", e);
	}, [o, s]);
	let [h, g] = t("");
	return /* @__PURE__ */ i(n, { children: [/* @__PURE__ */ i("div", {
		className: "flex items-center justify-between",
		children: [c, /* @__PURE__ */ r("button", {
			type: "button",
			className: "ml-auto text-xs hover:underline",
			onClick: () => m(T({
				environmentId: o,
				threadId: s
			})),
			children: "Refresh"
		})]
	}), f ? /* @__PURE__ */ r(b, {
		data: f,
		threadId: s,
		query: h,
		setQuery: g,
		update: (e, t) => {
			try {
				return _(localStorage, f.key, e, t), S.dispatchEvent(new Event("saved")), !0;
			} catch (e) {
				return x(e), !1;
			}
		},
		go: async (e) => {
			try {
				let t = {
					environmentId: o,
					threadId: e
				};
				if (d(t)?.projectId !== f.projectId) throw Error("Source chat unavailable.");
				await u({
					to: "/$environmentId/$threadId",
					params: t
				}), l?.();
			} catch (e) {
				x(e);
			}
		}
	}) : /* @__PURE__ */ r("p", {
		role: "alert",
		className: "text-sm",
		children: p
	})] });
}
function D(e) {
	let [n, a] = t(!1);
	return /* @__PURE__ */ i(o, {
		open: n,
		onOpenChange: a,
		children: [/* @__PURE__ */ r(l, {
			className: "rounded-md px-2 py-1 text-xs hover:bg-muted",
			children: "Decisions"
		}), n && /* @__PURE__ */ r(s, {
			align: "end",
			width: "lg",
			className: "max-w-[calc(100vw-2rem)]",
			children: /* @__PURE__ */ r(E, {
				environmentId: e.environmentId,
				threadId: e.threadId,
				title: /* @__PURE__ */ r(c, { children: "Project decisions" }),
				close: () => a(!1)
			})
		})]
	});
}
function O(e) {
	return !e.active || !e.chat ? null : /* @__PURE__ */ r(E, {
		environmentId: e.chat.environmentId,
		threadId: e.chat.threadId,
		...e.place === "dialog" ? { close: e.close } : {}
	});
}
function k({ className: e }) {
	return /* @__PURE__ */ r("svg", {
		"aria-hidden": !0,
		className: e,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children: /* @__PURE__ */ r("path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" })
	});
}
var A = {
	id: "save",
	label: "Save decision",
	run: C
};
function j() {
	return {
		id: "project-decisions-log",
		contribute: {
			chatHeader: [{
				id: "log",
				value: D
			}],
			views: [{
				id: "log",
				title: "Decisions",
				icon: k,
				Component: O,
				places: ["panel", "dialog"],
				needsChat: !0,
				defaults: {
					panel: !1,
					sidebar: !0,
					sidebarOpens: "dialog"
				}
			}],
			messageActions: [A],
			selectionMenu: [A]
		}
	};
}


return j;
})(__host("react"),__host("react/jsx-runtime"),__host("@tanstack/react-router"),__host("~/components/ui/popover"),__host("~/components/ui/toast"),__host("~/state/entities"),__host("~/plugins/loadedQuestions"));
export default function activate(context) { return __t3PluginFactory(context); }
