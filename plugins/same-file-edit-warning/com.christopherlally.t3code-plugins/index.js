// @t3-plugin-imports {"@t3tools/client-runtime/clock":["toServerClock"],"react":["useEffect","useMemo","useState","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/toast":["toastManager"],"~/state/entities":["useProjects","useQuietThreadShells","useQuietThreadVisibleTurnItems","useThreadError","useThreadHistory","useThreadOutline","useThreadStatus","useThreadWorkspace"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"toServerClock":e},{"useEffect":t,"useMemo":n,"useState":r,"useSyncExternalStore":i},{"toastManager":a},{"useProjects":o,"useQuietThreadShells":s,"useQuietThreadVisibleTurnItems":c,"useThreadError":l,"useThreadHistory":u,"useThreadOutline":d,"useThreadStatus":f,"useThreadWorkspace":p},{"Fragment":m,"jsx":h,"jsxs":g}) => {





// src/detector.ts
var _ = 3e5, v = 6e4;
function y(e, t, n, r, i, a, o) {
	let s = new Map(i.map((e) => [e.childThreadId, e.completedAt])), c = new Map(n.filter((t) => t.environmentId === e.environmentId).map((e) => [e.id, e.workspaceRoot])), l = (e) => e.worktreePath ?? c.get(e.projectId), u = t && l(t), d = u && x(u), f = [];
	if (d) for (let t of r) {
		if (t.environmentId !== e.environmentId || t.id === e.threadId || t.archivedAt || t.delegatedFrom) continue;
		let { lineage: n, latestRun: r } = t;
		if (n.sideChat || n.workflowStep || n.relationshipToParent === "subagent" && n.parentThreadId !== e.threadId) continue;
		let i = l(t);
		if (!i || x(i) !== d) continue;
		let c = r ? r.status : t.runtime?.status ?? "", u = c === "running" || c === "starting", p = [
			"waiting",
			"preparing",
			"queued"
		].includes(c), m = (r ? Date.parse(r.completedAt ?? "") : s.get(t.id)?.epochMilliseconds ?? NaN) - o, h = Number.isFinite(m) ? m : Date.parse(r?.startedAt ?? "") - o;
		(u || p || m >= a - 3e5) && f.push({
			threadId: t.id,
			name: t.title.trim().slice(0, 64),
			priority: u ? 0 : p ? 1 : 2,
			time: Number.isFinite(h) ? h : 0,
			expires: u || p ? 1e400 : h + _ + 1
		});
	}
	return f.sort((e, t) => e.priority - t.priority || t.time - e.time || e.threadId.localeCompare(t.threadId)), {
		root: d ? u : null,
		peers: f.slice(0, 8),
		total: f.length + 1
	};
}
function b(e, t) {
	let n = [];
	for (let r of (t ? e.replaceAll("\\", "/").toLowerCase() : e).split("/")) if (r === "..") {
		if (!n.pop()) return null;
	} else r && r !== "." && n.push(r);
	return n.join("/");
}
function x(e) {
	let t = /^[a-z]:[\\/]/i.test(e) || e.startsWith("\\\\");
	if (!t && !e.startsWith("/")) return null;
	let n = b(e, t);
	return n === null ? null : (t ? "win:" : "/") + n;
}
function S(e, t) {
	let n = /^[a-z]:[\\/]/i.test(e) || e.startsWith("\\\\");
	if (!n && !e.startsWith("/") || !t.trim() || /^(~[\\/]|[a-z]+:\/\/|file change$|apply_patch$|generated-image$|\w+ result$)/i.test(t)) return null;
	let r = b(e, n);
	if (r === null) return null;
	let i = /^([a-z]:[\\/]|[\\/])/i.test(t);
	if (i && n !== (/^[a-z]:[\\/]/i.test(t) || t.startsWith("\\\\"))) return null;
	let a = b(i ? t : e + "/" + t, n), o = r ? r + "/" : "";
	return !a?.startsWith(o) || a === r ? null : {
		root: (n ? "win:" : "/") + r,
		path: a.slice(o.length)
	};
}
var C = /^(add|added|create|edit|modify|modified|update|delete|deleted|move)$/i;
function w(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	return function(i, a, o, s, c) {
		let l = s + c, u = l - _ - v;
		for (let [e, n] of t) n < u && t.delete(e);
		for (let [e, t] of r) t < u && r.delete(e);
		for (let [e, t] of n) {
			for (let [e, n] of t) n.at < u && t.delete(e);
			t.size || n.delete(e);
		}
		let d = [], { environmentId: f, threadId: p, name: m } = i;
		for (let { visibility: i, sourceThreadId: s, sourceItemId: h, item: g } of o) {
			if (i !== "local" || s !== p || g.type !== "file_change" || g.status !== "completed") continue;
			let o = g.completedAt?.epochMilliseconds;
			if (o === void 0 || o < u || o > l) continue;
			let _ = JSON.stringify([
				f,
				p,
				h
			]);
			if (t.has(_)) continue;
			t.set(_, o);
			let y = g.changes?.length ? g.changes : g.operation && g.fileName && !/^(file|edit|patch|write|create|delete)$/i.test(g.fileName) ? [{
				operation: g.operation,
				path: g.fileName
			}] : [];
			for (let t of y) if (C.test(t.operation)) for (let i of t.oldPath ? [t.oldPath, t.path] : [t.path]) {
				let t = S(a, i);
				if (!t) continue;
				let s = JSON.stringify([
					f,
					t.root,
					t.path
				]), u = n.get(s) ?? /* @__PURE__ */ new Map();
				if (n.set(s, u), (u.get(p)?.at ?? -1e400) >= o) continue;
				let h = {
					at: o,
					name: m
				};
				for (let [n, i] of u) {
					if (n === p || Math.abs(i.at - o) > 3e5) continue;
					let a = Math.max(i.at, o);
					if (a < e + c || l - a >= v) continue;
					let u = JSON.stringify([s, ...[p, n].sort()]);
					a - (r.get(u) ?? -1e400) > 3e5 && d.push({
						path: t.path,
						first: i.name,
						second: m
					}), r.set(u, a);
				}
				u.set(p, h);
			}
		}
		return d;
	};
}
// src/entry.tsx
var T = /* @__PURE__ */ new Set(), E = 0, D = /* @__PURE__ */ new Map();
function O(e) {
	return T.add(e), () => T.delete(e);
}
function k(e, t) {
	t === null ? D.delete(e) : D.set(e, t);
	for (let e of T) e();
}
function A() {
	if (!D.size) return "Open an existing chat to watch for edits.";
	let e = [...D.values()], t = e.filter((e) => e === "live" || e === "partial").length, n = e.includes("partial") ? " Some history is missing or folded." : "", r = t < e.length ? " Waiting for live data and a known checkout." : "";
	return `Watching ${t} of ${E} eligible threads.${n}${r}`;
}
function j() {
	let e = i(O, A, A);
	return /* @__PURE__ */ g("div", {
		className: "space-y-2 text-sm",
		children: [
			/* @__PURE__ */ h("p", { children: e }),
			/* @__PURE__ */ h("p", { children: "Warnings compare edits up to five minutes apart. The newest edit must be less than a minute old and made since you opened the chat." }),
			/* @__PURE__ */ g("p", { children: [
				"Up to ",
				9,
				" threads in this checkout, including this chat, its direct subagents and other visible chats. Running threads take priority."
			] }),
			/* @__PURE__ */ h("p", { children: "Only completed file changes in loaded history count. Shell commands, other worktrees and linked environments are excluded." })
		]
	});
}
function M({ author: n, root: r, detect: i }) {
	let { environmentId: o, threadId: s, name: d } = n, p = c(n), m = f(n), h = l(n), g = u(n), _ = m === "live" && !h && !!r, v = g.hasMoreHistory || g.gaps?.length || g.error || p.some(({ item: e }) => e.deferredWork), y = _ ? v ? "partial" : "live" : "unavailable";
	return t(() => (k(s, y), () => k(s, null)), [s, y]), t(() => {
		if (!_ || !r) return;
		let t = i({
			environmentId: o,
			threadId: s,
			name: d
		}, r, p, Date.now(), e(o, 0));
		if (!t.length) return;
		let [{ first: n, second: c, path: l }] = t, u = t.length > 1 ? ` (+${t.length - 1} more)` : "";
		a.add({
			type: "warning",
			title: "Overlapping edits" + u,
			description: `${n} and ${c} both edited ${l} within five minutes. Check the diff before continuing.`,
			timeout: 12e3
		});
	}, [
		_,
		r,
		p,
		o,
		s,
		d,
		i
	]), null;
}
function N({ thread: i }) {
	let [a] = r(() => w(Date.now())), c = e(i.environmentId, 0), l = p(i), u = o(), f = s(), _ = d(i)?.projection.subagents, [v, b] = r(Date.now), { root: x, peers: S, total: C } = n(() => y(i, l, u, f, _ ?? [], Math.max(v, Date.now()), c), [
		i,
		l,
		u,
		f,
		_,
		v,
		c
	]);
	return t(() => {
		E = C;
		for (let e of T) e();
	}, [C]), t(() => {
		let e = Math.min(...S.map((e) => e.expires));
		if (!Number.isFinite(e)) return;
		let t = setTimeout(() => b(Date.now()), Math.max(0, e - Date.now()));
		return () => clearTimeout(t);
	}, [S]), /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(M, {
		author: {
			...i,
			name: "Main agent"
		},
		root: x,
		detect: a
	}), S.map(({ threadId: e, name: t }) => /* @__PURE__ */ h(M, {
		root: x,
		detect: a,
		author: {
			environmentId: i.environmentId,
			threadId: e,
			name: t
		}
	}, e))] });
}
function P({ activeThread: e }) {
	if (e === void 0) throw Error("Edit Warnings needs a frontend with active thread support. Update the plugins frontend.");
	return e && /* @__PURE__ */ h(N, { thread: e }, JSON.stringify([e.environmentId, e.threadId]));
}
function F() {
	return {
		id: "same-file-edit-warning",
		Runtime: P,
		SettingsPanel: j
	};
}


return F;
})(__host("@t3tools/client-runtime/clock"),__host("react"),__host("~/components/ui/toast"),__host("~/state/entities"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
