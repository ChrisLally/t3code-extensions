// @t3-plugin-imports {"@tanstack/react-router":["useNavigate"],"react":["createContext","useCallback","useContext","useEffect","useMemo","useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/lib/sideChatPane":["openSideThread"],"~/state/entities":["useProjects","useQuietThreadShell","useQuietThreadShells","useQuietThreadVisibleTurnItems","useThreadError","useThreadHistory","useThreadOutline","useThreadStatus"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"createContext":e,"useCallback":t,"useContext":n,"useEffect":r,"useMemo":i,"useState":a},{"useProjects":o,"useQuietThreadShell":s,"useQuietThreadShells":c,"useQuietThreadVisibleTurnItems":l,"useThreadError":u,"useThreadHistory":d,"useThreadOutline":f,"useThreadStatus":p},{"useNavigate":m},{"openSideThread":h},{"Fragment":g,"jsx":_,"jsxs":v}) => {





// src/activity.ts
function y(e) {
	return e.type === "file_change" || e.type === "command_execution" || e.type === "dynamic_tool";
}
function b(e) {
	let t = e.match(/^(?:\/[^ ]*\/)?(?:bash|sh|zsh) -l?c (['"])(.*)\1$/)?.[2] ?? e;
	if (/[;&|<>$`*?{}()\[\]\\\r\n]/.test(t)) return [];
	let n = /^(?:cat|head|tail|less|more)(?: -n [0-9]+)?(?: --)? (.+)$/.exec(t.trim());
	if (!n) return [];
	let r = n[1].match(/'[^']+'|"[^"]+"|[^\s'"]+/g) ?? [];
	return r.join(" ") !== n[1] || r.some((e) => e.startsWith("-")) ? [] : r.map((e) => e.replace(/^['"]|['"]$/g, ""));
}
function x(e) {
	if (e.type === "file_change") {
		let t = e.changes?.length ? e.changes : e.operation && e.fileName ? [{
			operation: e.operation,
			path: e.fileName
		}] : [], n = [];
		for (let e of t) /^(add|added|create|edit|modify|modified|update|delete|deleted|move|rename)$/i.test(e.operation) && (e.oldPath && n.push([e.oldPath, "Delete"]), n.push([e.path, /^delet(e|ed)$/i.test(e.operation) ? "Delete" : e.oldPath || e.operation === "move" ? "Move" : "Edit"]));
		return n;
	}
	if (e.type === "command_execution" && typeof e.input == "string") return b(e.input).map((e) => [e, "Command"]);
	if (e.type === "dynamic_tool" && /^(read|read_file|readfile)$/i.test(e.toolName ?? "") && e.input && typeof e.input == "object") {
		let t = e.input, n = t.file_path ?? t.filePath ?? t.path;
		if (typeof n == "string") return [[n, "Read"]];
	}
	return [];
}
function S(e, t) {
	if (!t || !/^(?:\/|[a-z]:[\\/]|\\\\)/i.test(t)) return null;
	let n = /^(?:[a-z]:|\\\\)/i.test(t), r = (n ? t.replaceAll("\\", "/") : t).replace(/\/+$/, "") + "/", i = n ? e.replaceAll("\\", "/") : e;
	return (n ? i.toLowerCase() : i).startsWith(n ? r.toLowerCase() : r) && (i = i.slice(r.length)), i = i.replace(/^\.\//, ""), !i.trim() || /[\\:\x00-\x1f]|^~/.test(i) || i.split("/").some((e) => !e || e === "." || e === "..") ? null : i;
}
function C(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = !1;
	for (let n of e) {
		if (n.visibility !== "local" || n.sourceThreadId !== t) continue;
		let { item: e, sourceItemId: a } = n;
		if (e.deferredWork && (i = !0), !y(e)) continue;
		let o = r.get(a);
		(!o || o.updatedAt.epochMilliseconds <= e.updatedAt.epochMilliseconds) && r.set(a, e);
	}
	let a = /* @__PURE__ */ new Map();
	for (let e of r.values()) {
		let t = e.updatedAt.epochMilliseconds, r = e.status === "failed" || e.outputIndicatesFailure || typeof e.exitCode == "number" && e.exitCode !== 0 ? "failed" : e.status === "completed" ? "done" : ["cancelled", "interrupted"].includes(e.status) ? "stopped" : "active";
		for (let [i, o] of x(e)) {
			if (!i.trim() || /^(file change|apply_patch|generated-image|\w+ result)$/i.test(i)) continue;
			let s = S(i, n), c = s ?? i, l = s === null ? "?" + c : "/" + c, u = a.get(l), d = r === "done" && e.type === "file_change";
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
function w(e) {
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
var T = (e) => JSON.stringify([e.environmentId, e.threadId]), E = /* @__PURE__ */ new Set([
	"preparing",
	"starting",
	"running",
	"waiting"
]);
function D(e, t, n, r) {
	let i = new Map(n.map((e) => [JSON.stringify([e.environmentId, e.id]), e.workspaceRoot])), a = (e) => ({
		environmentId: e.environmentId,
		threadId: e.id,
		name: e.title.trim() || "Untitled thread",
		root: e.worktreePath ?? i.get(JSON.stringify([e.environmentId, e.projectId])),
		connected: !e.connectionPhase || e.connectionPhase === "connected"
	}), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), c;
	for (let n of t) {
		let { environmentId: t, id: r, lineage: i, delegatedFrom: a } = n, l = T({
			environmentId: t,
			threadId: r
		});
		if (o.add(l), l === T(e) && (c = n), n.archivedAt || i.sideChat) continue;
		let u = i.relationshipToParent === "subagent" && i.parentThreadId ? {
			environmentId: t,
			threadId: i.parentThreadId
		} : a;
		if (!u) continue;
		let d = s.get(T(u));
		d ? d.push(n) : s.set(T(u), [n]);
	}
	let l = /* @__PURE__ */ new Set([T(e)]), u = [T(e)], d = [];
	for (let e of u) for (let t of s.get(e) ?? []) {
		let e = T({
			environmentId: t.environmentId,
			threadId: t.id
		});
		l.has(e) || (l.add(e), u.push(e), E.has(t.runtime?.status ?? "") && !t.blockedOnThreadWait && d.push(t));
	}
	let f = (e) => e.runtime?.activityStartedAt ?? "~", p = d.sort((e, t) => f(e).localeCompare(f(t)) || e.id.localeCompare(t.id)).map(a).sort((e, t) => Number(t.connected) - Number(e.connected)), m = new Set(r.flatMap(({ status: e, remoteChild: t }) => t && [
		"pending",
		"running",
		"waiting"
	].includes(e) && !o.has(T(t)) ? [T(t)] : []));
	return {
		own: c ? {
			...a(c),
			name: "Captain"
		} : null,
		followed: p.slice(0, 5),
		leftOut: Math.max(0, p.length - 5),
		unreachable: m.size
	};
}
var O = (e) => e.replace(/[\\/]+$/, "");
function k(e, t, n) {
	return e.environmentId !== t.environmentId || !t.root ? null : S(O(t.root) + "/" + n, e.workspaceRoot);
}
function A({ environmentId: e, root: t }, n) {
	if (!n.verified || !t) return null;
	let r = O(t) + "/" + n.path, i = /^(?:[a-z]:|\\\\)/i.test(t);
	return JSON.stringify([e, i ? r.replaceAll("\\", "/").toLowerCase() : r]);
}
var j = (e) => e.edited || e.state === "active" && [
	"Edit",
	"Move",
	"Delete"
].includes(e.kind);
function M(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) for (let e of n.files) {
		let r = j(e) ? A(n, e) : null;
		if (r === null) continue;
		let i = t.get(r);
		i ? i.by.push(n) : t.set(r, {
			path: e.path,
			by: [n]
		});
	}
	for (let [e, { by: n }] of t) n.length < 2 && t.delete(e);
	return t;
}
// src/Panel.tsx
var N = e(void 0), P = e(void 0), F = "\n.la-panel{container-type:inline-size;font:inherit;font-size:13px;line-height:1.45;padding:10px;overflow-wrap:anywhere}\n.la-panel header,.la-panel .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.la-panel header{margin-bottom:12px;flex-wrap:wrap}\n.la-panel button,.la-panel summary{cursor:pointer;color:inherit;border:none;background:none;text-align:left;font:inherit;border-radius:6px;padding:5px 8px}\n.la-panel button:hover,.la-panel summary:hover,.la-panel button[aria-pressed=true]{background:var(--muted)}\n.la-panel button[aria-pressed=true]{font-weight:600;background:var(--accent-surface)}\n.la-panel small,.la-panel time,.la-panel p{font-size:12px;color:var(--muted-foreground)}\n.la-panel .row{width:100%;padding:6px;box-sizing:border-box}\n.la-panel .path{flex:1;min-width:min(80px,100%)}\n.la-panel small{display:block}\n.la-panel details>div{border-inline-start:1px solid var(--border);padding-inline-start:6px;margin-inline-start:9px}\n.la-panel summary{font-weight:500}\n.la-panel .label{font-size:11px;border:1px solid var(--border);border-radius:5px;padding:1px 5px;flex-shrink:0}\n.la-panel [data-state=failed]{color:var(--destructive)}\n.la-panel [data-state=active]{font-weight:600}\n.la-panel [data-state=active]::before{content:\"\";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:5px;background:var(--primary);vertical-align:middle}\n@container (max-width:320px){.la-panel .row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 6px}.la-panel .row time{grid-column:2;justify-self:end}.la-panel .path{grid-row:span 2;min-width:0}}\n.la-panel p{margin:8px 6px}\n.la-panel .thread{border-top:1px solid var(--border);padding-top:6px;margin-top:8px}\n.la-panel .name{display:block;max-width:100%;box-sizing:border-box;font-weight:600;padding:5px 6px}\n.la-panel p.shared,.la-panel small.shared{color:var(--warning-foreground,var(--foreground));font-weight:500}\n.la-compact{font-size:12px;padding:0}\n.la-compact .name{padding:2px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.la-compact p{margin:2px 0}\n.la-compact .file{display:flex;gap:8px;line-height:1.75}\n.la-compact .file>:first-child{flex-shrink:0}\n.la-compact .file>:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n", I = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit"
});
function L({ file: e, nested: t }) {
	let { kind: r, state: i, path: a, verified: o, at: s } = e, c = n(N), l = n(P)?.(e), u = o && i === "done" && r !== "Delete" && c, d = o ? a.split("/").at(-1) : a, f = o && !t ? a.slice(0, -d.length) : "", p = i === "done" ? r : r + " · " + i, m = /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ v("span", {
			className: "path",
			children: [
				d,
				f && /* @__PURE__ */ _("small", { children: f }),
				!o && /* @__PURE__ */ _("small", { children: r === "Command" ? "Command mentioned this path. A read isn’t confirmed." : "Couldn’t confirm this path is in the workspace." }),
				e.edited && (r === "Read" || r === "Command" || i !== "done") && /* @__PURE__ */ _("small", { children: "Edited in this thread" }),
				l && /* @__PURE__ */ _("small", {
					className: "shared",
					children: l
				})
			]
		}),
		/* @__PURE__ */ _("span", {
			className: "label",
			"data-state": i,
			children: p
		}),
		!t && /* @__PURE__ */ _("time", {
			dateTime: new Date(s).toISOString(),
			children: I.format(s)
		})
	] });
	return u ? /* @__PURE__ */ _("button", {
		type: "button",
		className: "row",
		onClick: () => c(a),
		title: "Open in Files · " + a,
		"aria-label": "Open in Files · " + a,
		children: m
	}) : /* @__PURE__ */ _("div", {
		className: "row",
		title: a,
		children: m
	});
}
function R({ folder: e }) {
	return /* @__PURE__ */ v(g, { children: [[...e.children].map(([e, t]) => /* @__PURE__ */ v("details", {
		open: !0,
		children: [/* @__PURE__ */ _("summary", { children: e }), /* @__PURE__ */ _("div", { children: /* @__PURE__ */ _(R, { folder: t }) })]
	}, e)), e.files.map((e) => /* @__PURE__ */ _(L, {
		file: e,
		nested: !0
	}, JSON.stringify([e.kind, e.path])))] });
}
function z({ files: e, partial: t, status: n, open: r }) {
	let [o, s] = a(!1), [c, l] = a(80), u = i(() => e.slice(0, c), [e, c]);
	return /* @__PURE__ */ _(N.Provider, {
		value: r,
		children: /* @__PURE__ */ v("section", {
			className: "la-panel",
			"aria-label": "Live Activity",
			children: [
				/* @__PURE__ */ _("style", { children: F }),
				/* @__PURE__ */ v("header", { children: [
					/* @__PURE__ */ _("button", {
						"aria-pressed": !o,
						onClick: () => s(!1),
						children: "Recent"
					}),
					/* @__PURE__ */ _("button", {
						"aria-pressed": o,
						onClick: () => s(!0),
						children: "Folders"
					}),
					/* @__PURE__ */ v("small", { children: [
						e.length,
						" ",
						e.length === 1 ? "path" : "paths"
					] })
				] }),
				n && /* @__PURE__ */ _("p", {
					role: "status",
					children: n
				}),
				t && /* @__PURE__ */ _("p", { children: "Only loaded history appears. Scroll up or expand folded work in the chat to see more." }),
				!e.length && !n && /* @__PURE__ */ _("p", { children: "No file activity in this chat yet. Files changed by shell commands or subagents don’t appear here." }),
				o ? /* @__PURE__ */ _(R, { folder: w(u) }) : u.map((e) => /* @__PURE__ */ _(L, {
					file: e,
					nested: !1
				}, JSON.stringify([e.kind, e.path]))),
				e.length > c && /* @__PURE__ */ _("button", {
					onClick: () => l((e) => e + 80),
					children: "Show more paths"
				})
			]
		})
	});
}
// src/CaptainList.tsx
var B = (e, t, n = t + "s") => `${e} ${e === 1 ? t : n}`, V = {
	live: "",
	loading: "Waiting for live thread data…",
	offline: "Not connected. Files may be out of date.",
	error: "Thread unavailable. Files may be out of date."
};
function H({ group: e, chat: t, folders: n }) {
	let [r, o] = a(20), { files: s } = e, c = i(() => s.slice(0, r), [s, r]), l = t.openWorkspaceFile, u = k(t, e, "file") !== null;
	return /* @__PURE__ */ v(N.Provider, {
		value: l && u ? (n) => {
			let r = k(t, e, n);
			r !== null && l?.(r);
		} : void 0,
		children: [
			V[e.state] && /* @__PURE__ */ _("p", {
				role: "status",
				children: V[e.state]
			}),
			!e.root && /* @__PURE__ */ _("p", { children: "No workspace available. Paths cannot be verified." }),
			l && e.root && !u && s.length > 0 && /* @__PURE__ */ _("p", { children: "These files are outside this chat’s folder. Open the thread first to open them." }),
			!s.length && e.state === "live" && /* @__PURE__ */ _("p", { children: "No file activity seen yet." }),
			n ? /* @__PURE__ */ _(R, { folder: w(c) }) : c.map((e) => /* @__PURE__ */ _(L, {
				file: e,
				nested: !1
			}, JSON.stringify([e.kind, e.path]))),
			s.length > r && /* @__PURE__ */ _("button", {
				onClick: () => o((e) => e + 80),
				children: "Show more paths"
			}),
			e.partial && /* @__PURE__ */ _("p", { children: "Older activity in this thread isn’t loaded." })
		]
	});
}
function U({ groups: e, leftOut: t, unreachable: n, offline: r, chat: o, openThread: s, compact: c = !1 }) {
	let [l, u] = a(!1), d = i(() => M(e), [e]), f = e.filter((e) => T(e) !== T(o)), p = d.values().next().value, m = /* @__PURE__ */ v(g, { children: [
		r && /* @__PURE__ */ _("p", {
			role: "status",
			children: "Not connected. This list may be out of date."
		}),
		p && /* @__PURE__ */ _("p", {
			role: "status",
			className: "shared",
			children: c ? `More than one thread changed ${p.path.split("/").at(-1)}${d.size > 1 ? ` and ${B(d.size - 1, "other file")}` : ""}.` : `More than one thread changed ${d.size === 1 ? "this file" : "these " + d.size + " files"} in the same checkout: ${[...d.values()].slice(0, 3).map(({ path: e }) => e).join(", ")}${d.size > 3 ? ` and ${d.size - 3} more` : ""}.`
		}),
		!f.length && !t && !n && /* @__PURE__ */ _("p", { children: "No threads are working right now." })
	] }), h = n > 0 && /* @__PURE__ */ v("p", { children: [B(n, "working thread"), " on another environment can’t be read from here."] });
	if (c) {
		let n = e.slice(0, 3), r = f.length - f.filter((e) => n.includes(e)).length + t, i = e.length > n.length || t > 0 || n.some((e) => e.files.length > 1);
		return /* @__PURE__ */ v("div", {
			className: "la-panel la-compact",
			children: [
				/* @__PURE__ */ _("style", { children: F }),
				m,
				n.map((e) => {
					let t = e.files[0];
					return /* @__PURE__ */ v("div", { children: [
						/* @__PURE__ */ _(W, {
							group: e,
							chat: o,
							openThread: s
						}),
						t ? /* @__PURE__ */ v("div", {
							className: "file",
							title: t.path,
							children: [/* @__PURE__ */ v("span", { children: [t.kind, t.state === "done" ? "" : " · " + t.state] }), /* @__PURE__ */ _("span", {
								dir: "auto",
								children: t.path.split("/").at(-1) || t.path
							})]
						}) : /* @__PURE__ */ _("p", { children: V[e.state] || "No file activity seen yet." }),
						t && e.state !== "live" && /* @__PURE__ */ _("p", { children: V[e.state] })
					] }, T(e));
				}),
				h,
				i && /* @__PURE__ */ v("p", { children: [r > 0 && `${r} more working. `, "Right-click here and choose Open in right panel for the full list."] })
			]
		});
	}
	let y = e.reduce((e, t) => e + t.files.length, 0);
	return /* @__PURE__ */ v("section", {
		className: "la-panel",
		"aria-label": "Live Activity",
		children: [
			/* @__PURE__ */ _("style", { children: F }),
			/* @__PURE__ */ v("header", { children: [
				/* @__PURE__ */ _("button", {
					"aria-pressed": !l,
					onClick: () => u(!1),
					children: "Recent"
				}),
				/* @__PURE__ */ _("button", {
					"aria-pressed": l,
					onClick: () => u(!0),
					children: "Folders"
				}),
				/* @__PURE__ */ v("small", { children: [
					B(f.length, "thread"),
					" · ",
					B(y, "path")
				] })
			] }),
			m,
			t > 0 && /* @__PURE__ */ v("p", { children: [
				"Following ",
				f.length,
				" of ",
				f.length + t,
				" working threads.",
				" ",
				t === 1 ? "1 isn’t" : t + " aren’t",
				" shown until another finishes."
			] }),
			h,
			e.map((e) => /* @__PURE__ */ _(P.Provider, {
				value: (t) => {
					let n = d.get(A(e, t) ?? "")?.by.filter((t) => T(t) !== T(e));
					return n?.length ? "Also changed by " + n.map((e) => e.name).join(", ") : "";
				},
				children: /* @__PURE__ */ v("section", {
					className: "thread",
					"aria-label": e.name,
					children: [/* @__PURE__ */ _(W, {
						group: e,
						chat: o,
						openThread: s
					}), /* @__PURE__ */ _(H, {
						group: e,
						chat: o,
						folders: l
					})]
				})
			}, T(e))),
			/* @__PURE__ */ _("p", { children: "Only working threads are listed. When one finishes, open it to see its files." })
		]
	});
}
function W({ group: e, chat: t, openThread: n }) {
	return T(e) === T(t) ? /* @__PURE__ */ _("div", {
		className: "name",
		children: e.name
	}) : /* @__PURE__ */ _("button", {
		type: "button",
		className: "name",
		dir: "auto",
		title: "Open thread · " + e.name,
		onClick: () => n({
			environmentId: e.environmentId,
			threadId: e.threadId
		}),
		children: e.name
	});
}
// src/CaptainActivity.tsx
var G = [], K = {
	files: [],
	partial: !1,
	state: "loading"
};
function q({ worker: e, report: t }) {
	let { environmentId: n, threadId: a, root: o, connected: s } = e, c = {
		environmentId: n,
		threadId: a
	}, f = T(c), m = l(c), h = d(c), g = u(c), _ = p(c), v = i(() => C(m, a, o), [
		m,
		a,
		o
	]), y = !!(v.partial || h.error || h.gaps?.length || h.hasMoreHistory), b = s ? g ? "error" : _ === "live" ? "live" : "loading" : "offline";
	return r(() => t(f, {
		files: v.files,
		partial: y,
		state: b
	}), [
		t,
		f,
		v,
		y,
		b
	]), r(() => () => t(f, null), [t, f]), null;
}
function J({ chat: e, compact: n = !1, onLeave: r }) {
	let { environmentId: s, threadId: l } = e, u = m(), d = c(), p = o(), y = f({
		environmentId: s,
		threadId: l
	})?.projection.subagents ?? G, { own: b, followed: x, leftOut: S, unreachable: C } = i(() => D({
		environmentId: s,
		threadId: l
	}, d, p, y), [
		s,
		l,
		d,
		p,
		y
	]), [w, E] = a(() => /* @__PURE__ */ new Map()), O = t((e, t) => {
		E((n) => {
			let r = new Map(n);
			return t ? r.set(e, t) : r.delete(e), r;
		});
	}, []), k = i(() => [...x.map((e) => ({
		...e,
		...w.get(T(e)) ?? K
	})), ...b && w.get(T(b))?.files.length ? [{
		...b,
		...w.get(T(b))
	}] : []], [
		x,
		b,
		w
	]), A = (e) => {
		h({
			threadRef: e,
			panelRef: {
				environmentId: s,
				threadId: l
			},
			intent: "panel",
			navigate: (e) => void u({
				to: "/$environmentId/$threadId",
				params: e
			})
		}), r?.();
	};
	return /* @__PURE__ */ v(g, { children: [(b ? [...x, b] : x).map((e) => /* @__PURE__ */ _(q, {
		worker: e,
		report: O
	}, T(e))), /* @__PURE__ */ _(U, {
		groups: k,
		leftOut: S,
		unreachable: C,
		offline: b?.connected === !1,
		chat: e,
		openThread: A,
		compact: n
	})] });
}
// src/RecentFiles.tsx
function Y({ files: e }) {
	return e.length ? /* @__PURE__ */ _("ul", {
		style: {
			margin: 0,
			padding: 0,
			listStyle: "none"
		},
		children: e.slice(0, 3).map(({ path: e, kind: t, state: n }) => /* @__PURE__ */ v("li", {
			title: e,
			style: {
				display: "flex",
				gap: 8,
				lineHeight: "1.75"
			},
			children: [/* @__PURE__ */ v("span", {
				style: { flexShrink: 0 },
				children: [t, n === "done" ? "" : " · " + n]
			}), /* @__PURE__ */ _("span", {
				dir: "auto",
				style: {
					overflow: "hidden",
					whiteSpace: "nowrap",
					textOverflow: "ellipsis"
				},
				children: e.split("/").at(-1) || e
			})]
		}, e))
	}) : /* @__PURE__ */ _("p", { children: "No file activity in loaded messages." });
}
// src/entry.tsx
function X(e) {
	let { environmentId: t, threadId: n } = e;
	return s({
		environmentId: t,
		threadId: n
	})?.captain ? /* @__PURE__ */ _(J, {
		chat: e,
		compact: !0
	}) : /* @__PURE__ */ _(Z, { ...e });
}
function Z({ environmentId: e, threadId: t, workspaceRoot: n }) {
	let r = {
		environmentId: e,
		threadId: t
	}, a = l(r), o = u(r), s = p(r), { files: c } = i(() => C(a, t, n), [
		a,
		t,
		n
	]);
	return o ? /* @__PURE__ */ _("p", { children: "Thread unavailable." }) : s === "live" ? /* @__PURE__ */ _(Y, { files: c }) : /* @__PURE__ */ _("p", { children: "Waiting for live thread data…" });
}
function Q({ environmentId: e, threadId: t, workspaceRoot: n, openWorkspaceFile: r }) {
	let a = {
		environmentId: e,
		threadId: t
	}, o = l(a), s = d(a), c = u(a), f = p(a), m = i(() => C(o, t, n), [
		o,
		t,
		n
	]);
	return /* @__PURE__ */ _(z, {
		open: r,
		files: m.files,
		partial: !!(m.partial || s.error || s.gaps?.length || s.hasMoreHistory),
		status: c ? "Thread unavailable. Activity may be stale." : f === "live" ? n ? r ? "" : "Update the plugins frontend to open files here." : "No workspace available. Paths cannot be verified." : "Waiting for live thread data…"
	});
}
function $({ chat: e, onLeave: t }) {
	let { environmentId: n, threadId: r } = e;
	return s({
		environmentId: n,
		threadId: r
	})?.captain ? /* @__PURE__ */ _(J, {
		chat: e,
		onLeave: t
	}) : /* @__PURE__ */ _(Q, { ...e });
}
function ee(e) {
	let { active: t, chat: n } = e;
	if (!t || !n) return null;
	let r = n.openWorkspaceFile;
	if (e.place === "panel") return /* @__PURE__ */ _($, { chat: n });
	let { close: i } = e;
	if (!r) return /* @__PURE__ */ _($, {
		chat: n,
		onLeave: i
	});
	let a = (e) => {
		r(e), i();
	};
	return /* @__PURE__ */ _($, {
		chat: {
			...n,
			openWorkspaceFile: a
		},
		onLeave: i
	});
}
function te() {
	return {
		id: "live-file-activity",
		contribute: { views: [{
			id: "main",
			needsChat: !0,
			title: "Live Activity",
			Component: ee,
			ThreadDetails: X
		}] }
	};
}


return te;
})(__host("react"),__host("~/state/entities"),__host("@tanstack/react-router"),__host("~/lib/sideChatPane"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
