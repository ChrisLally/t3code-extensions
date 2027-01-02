// @t3-plugin-imports {"react":["createContext","useContext","useMemo","useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/state/entities":["useQuietThreadVisibleTurnItems","useThreadError","useThreadHistory","useThreadStatus"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"createContext":e,"useContext":t,"useMemo":n,"useState":r},{"useQuietThreadVisibleTurnItems":i,"useThreadError":a,"useThreadHistory":o,"useThreadStatus":s},{"Fragment":c,"jsx":l,"jsxs":u}) => {



// src/activity.ts
function d(e) {
	return e.type === "file_change" || e.type === "command_execution" || e.type === "dynamic_tool";
}
function f(e) {
	let t = e.match(/^(?:\/[^ ]*\/)?(?:bash|sh|zsh) -l?c (['"])(.*)\1$/)?.[2] ?? e;
	if (/[;&|<>$`*?{}()\[\]\\\r\n]/.test(t)) return [];
	let n = /^(?:cat|head|tail|less|more)(?: -n [0-9]+)?(?: --)? (.+)$/.exec(t.trim());
	if (!n) return [];
	let r = n[1].match(/'[^']+'|"[^"]+"|[^\s'"]+/g) ?? [];
	return r.join(" ") !== n[1] || r.some((e) => e.startsWith("-")) ? [] : r.map((e) => e.replace(/^['"]|['"]$/g, ""));
}
function p(e) {
	if (e.type === "file_change") {
		let t = e.changes?.length ? e.changes : e.operation && e.fileName ? [{
			operation: e.operation,
			path: e.fileName
		}] : [], n = [];
		for (let e of t) /^(add|added|create|edit|modify|modified|update|delete|deleted|move|rename)$/i.test(e.operation) && (e.oldPath && n.push([e.oldPath, "Delete"]), n.push([e.path, /^delet(e|ed)$/i.test(e.operation) ? "Delete" : e.oldPath || e.operation === "move" ? "Move" : "Edit"]));
		return n;
	}
	if (e.type === "command_execution" && typeof e.input == "string") return f(e.input).map((e) => [e, "Command"]);
	if (e.type === "dynamic_tool" && /^(read|read_file|readfile)$/i.test(e.toolName ?? "") && e.input && typeof e.input == "object") {
		let t = e.input, n = t.file_path ?? t.filePath ?? t.path;
		if (typeof n == "string") return [[n, "Read"]];
	}
	return [];
}
function m(e, t) {
	if (!t || !/^(?:\/|[a-z]:[\\/]|\\\\)/i.test(t)) return null;
	let n = /^(?:[a-z]:|\\\\)/i.test(t), r = (n ? t.replaceAll("\\", "/") : t).replace(/\/+$/, "") + "/", i = n ? e.replaceAll("\\", "/") : e;
	return (n ? i.toLowerCase() : i).startsWith(n ? r.toLowerCase() : r) && (i = i.slice(r.length)), i = i.replace(/^\.\//, ""), !i.trim() || /[\\:\x00-\x1f]|^~/.test(i) || i.split("/").some((e) => !e || e === "." || e === "..") ? null : i;
}
function h(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = !1;
	for (let n of e) {
		if (n.visibility !== "local" || n.sourceThreadId !== t) continue;
		let { item: e, sourceItemId: a } = n;
		if (e.deferredWork && (i = !0), !d(e)) continue;
		let o = r.get(a);
		(!o || o.updatedAt.epochMilliseconds <= e.updatedAt.epochMilliseconds) && r.set(a, e);
	}
	let a = /* @__PURE__ */ new Map();
	for (let e of r.values()) {
		let t = e.updatedAt.epochMilliseconds, r = e.status === "failed" || e.outputIndicatesFailure || typeof e.exitCode == "number" && e.exitCode !== 0 ? "failed" : e.status === "completed" ? "done" : ["cancelled", "interrupted"].includes(e.status) ? "stopped" : "active";
		for (let [i, o] of p(e)) {
			if (!i.trim() || /^(file change|apply_patch|generated-image|\w+ result)$/i.test(i)) continue;
			let s = m(i, n), c = s ?? i, l = s === null ? "?" + c : "/" + c, u = a.get(l), d = r === "done" && e.type === "file_change";
			u && u.at > t ? u.edited ||= d : a.set(l, {
				path: c,
				kind: o,
				state: r,
				at: t,
				verified: s !== null && o !== "Command",
				edited: d || !!u?.edited
			});
		}
	}
	return {
		files: [...a.values()].sort((e, t) => t.at - e.at),
		partial: i
	};
}
function g(e) {
	let t = {
		children: /* @__PURE__ */ new Map(),
		files: []
	};
	for (let n of e) {
		let e = t;
		if (n.verified) for (let t of n.path.split("/").slice(0, -1)) {
			let n = e.children.get(t);
			n || (n = {
				children: /* @__PURE__ */ new Map(),
				files: []
			}, e.children.set(t, n)), e = n;
		}
		e.files.push(n);
	}
	return t;
}
// src/RecentFiles.tsx
function _({ files: e }) {
	return e.length ? /* @__PURE__ */ l("ul", {
		style: {
			margin: 0,
			padding: 0,
			listStyle: "none"
		},
		children: e.slice(0, 3).map(({ path: e, kind: t, state: n }) => /* @__PURE__ */ u("li", {
			title: e,
			style: {
				display: "flex",
				gap: 8,
				lineHeight: "1.75"
			},
			children: [/* @__PURE__ */ u("span", {
				style: { flexShrink: 0 },
				children: [t, n === "done" ? "" : " · " + n]
			}), /* @__PURE__ */ l("span", {
				dir: "auto",
				style: {
					overflow: "hidden",
					whiteSpace: "nowrap",
					textOverflow: "ellipsis"
				},
				children: e.split("/").at(-1) || e
			})]
		}, e))
	}) : /* @__PURE__ */ l("p", { children: "No file activity in loaded messages." });
}
// src/Panel.tsx
var v = e(void 0), y = "\n.la-panel{container-type:inline-size;font:inherit;font-size:13px;line-height:1.45;padding:10px;overflow-wrap:anywhere}\n.la-panel header,.la-panel .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.la-panel header{margin-bottom:12px;flex-wrap:wrap}\n.la-panel button,.la-panel summary{cursor:pointer;color:inherit;border:none;background:none;text-align:left;font:inherit;border-radius:6px;padding:5px 8px}\n.la-panel button:hover,.la-panel summary:hover,.la-panel button[aria-pressed=true]{background:var(--muted)}\n.la-panel button[aria-pressed=true]{font-weight:600;background:var(--accent-surface)}\n.la-panel small,.la-panel time,.la-panel p{font-size:12px;color:var(--muted-foreground)}\n.la-panel .row{width:100%;padding:6px;box-sizing:border-box}\n.la-panel .path{flex:1;min-width:min(80px,100%)}\n.la-panel small{display:block}\n.la-panel details>div{border-inline-start:1px solid var(--border);padding-inline-start:6px;margin-inline-start:9px}\n.la-panel summary{font-weight:500}\n.la-panel .label{font-size:11px;border:1px solid var(--border);border-radius:5px;padding:1px 5px;flex-shrink:0}\n.la-panel [data-state=failed]{color:var(--destructive)}\n.la-panel [data-state=active]{font-weight:600}\n.la-panel [data-state=active]::before{content:\"\";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:5px;background:var(--primary);vertical-align:middle}\n@container (max-width:320px){.la-panel .row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 6px}.la-panel .row time{grid-column:2;justify-self:end}.la-panel .path{grid-row:span 2;min-width:0}}\n.la-panel p{margin:8px 6px}\n", b = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit"
});
function x({ file: e, nested: n }) {
	let { kind: r, state: i, path: a, verified: o, at: s } = e, d = t(v), f = o && i === "done" && r !== "Delete" && d, p = o ? a.split("/").at(-1) : a, m = o && !n ? a.slice(0, -p.length) : "", h = i === "done" ? r : r + " · " + i, g = /* @__PURE__ */ u(c, { children: [
		/* @__PURE__ */ u("span", {
			className: "path",
			children: [
				p,
				m && /* @__PURE__ */ l("small", { children: m }),
				!o && /* @__PURE__ */ l("small", { children: r === "Command" ? "Command mentioned this path. A read isn’t confirmed." : "Couldn’t confirm this path is in the workspace." }),
				e.edited && (r === "Read" || r === "Command" || i !== "done") && /* @__PURE__ */ l("small", { children: "Edited in this thread" })
			]
		}),
		/* @__PURE__ */ l("span", {
			className: "label",
			"data-state": i,
			children: h
		}),
		!n && /* @__PURE__ */ l("time", {
			dateTime: new Date(s).toISOString(),
			children: b.format(s)
		})
	] });
	return f ? /* @__PURE__ */ l("button", {
		type: "button",
		className: "row",
		onClick: () => d(a),
		title: "Open in Files · " + a,
		"aria-label": "Open in Files · " + a,
		children: g
	}) : /* @__PURE__ */ l("div", {
		className: "row",
		title: a,
		children: g
	});
}
function S({ folder: e }) {
	return /* @__PURE__ */ u(c, { children: [[...e.children].map(([e, t]) => /* @__PURE__ */ u("details", {
		open: !0,
		children: [/* @__PURE__ */ l("summary", { children: e }), /* @__PURE__ */ l("div", { children: /* @__PURE__ */ l(S, { folder: t }) })]
	}, e)), e.files.map((e) => /* @__PURE__ */ l(x, {
		file: e,
		nested: !0
	}, JSON.stringify([e.kind, e.path])))] });
}
function C({ files: e, partial: t, status: i, open: a }) {
	let [o, s] = r(!1), [c, d] = r(80), f = n(() => e.slice(0, c), [e, c]);
	return /* @__PURE__ */ l(v.Provider, {
		value: a,
		children: /* @__PURE__ */ u("section", {
			className: "la-panel",
			"aria-label": "Live Activity",
			children: [
				/* @__PURE__ */ l("style", { children: y }),
				/* @__PURE__ */ u("header", { children: [
					/* @__PURE__ */ l("button", {
						"aria-pressed": !o,
						onClick: () => s(!1),
						children: "Recent"
					}),
					/* @__PURE__ */ l("button", {
						"aria-pressed": o,
						onClick: () => s(!0),
						children: "Folders"
					}),
					/* @__PURE__ */ u("small", { children: [
						e.length,
						" ",
						e.length === 1 ? "path" : "paths"
					] })
				] }),
				i && /* @__PURE__ */ l("p", {
					role: "status",
					children: i
				}),
				t && /* @__PURE__ */ l("p", { children: "Only loaded history appears. Scroll up or expand folded work in the chat to see more." }),
				!e.length && !i && /* @__PURE__ */ l("p", { children: "No file activity in this chat yet. Files changed by shell commands or subagents don’t appear here." }),
				o ? /* @__PURE__ */ l(S, { folder: g(f) }) : f.map((e) => /* @__PURE__ */ l(x, {
					file: e,
					nested: !1
				}, JSON.stringify([e.kind, e.path]))),
				e.length > c && /* @__PURE__ */ l("button", {
					onClick: () => d((e) => e + 80),
					children: "Show more paths"
				})
			]
		})
	});
}
// src/entry.tsx
function w({ environmentId: e, threadId: t, workspaceRoot: r }) {
	let o = {
		environmentId: e,
		threadId: t
	}, c = i(o), u = a(o), d = s(o), { files: f } = n(() => h(c, t, r), [
		c,
		t,
		r
	]);
	return u ? /* @__PURE__ */ l("p", { children: "Thread unavailable." }) : d === "live" ? /* @__PURE__ */ l(_, { files: f }) : /* @__PURE__ */ l("p", { children: "Waiting for live thread data…" });
}
function T({ environmentId: e, threadId: t, workspaceRoot: r, openWorkspaceFile: c }) {
	let u = {
		environmentId: e,
		threadId: t
	}, d = i(u), f = o(u), p = a(u), m = s(u), g = n(() => h(d, t, r), [
		d,
		t,
		r
	]);
	return /* @__PURE__ */ l(C, {
		open: c,
		files: g.files,
		partial: !!(g.partial || f.error || f.gaps?.length || f.hasMoreHistory),
		status: p ? "Thread unavailable. Activity may be stale." : m === "live" ? r ? c ? "" : "Update the plugins frontend to open files here." : "No workspace available. Paths cannot be verified." : "Waiting for live thread data…"
	});
}
function E(e) {
	let { active: t, chat: n } = e;
	if (!t || !n) return null;
	let r = n.openWorkspaceFile;
	if (e.place === "panel" || !r) return /* @__PURE__ */ l(T, { ...n });
	let { close: i } = e, a = (e) => {
		r(e), i();
	};
	return /* @__PURE__ */ l(T, {
		...n,
		openWorkspaceFile: a
	});
}
function D() {
	return {
		id: "live-file-activity",
		contribute: { views: [{
			id: "main",
			needsChat: !0,
			title: "Live Activity",
			Component: E,
			ThreadDetails: w
		}] }
	};
}


return D;
})(__host("react"),__host("~/state/entities"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
