// @t3-plugin-imports {"@effect/atom-react":["RegistryContext","useAtomValue"],"effect/Cause":["squash"],"effect/Effect":["runPromiseExit","timeout"],"effect/reactivity/AtomRegistry":["getResult"],"react":["useContext","useEffect","useEffectEvent","useMemo","useRef","useState","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/badge":["Badge"],"~/components/ui/button":["Button"],"~/components/ui/checkbox":["Checkbox"],"~/components/ui/refresh-icon":["RefreshIcon"],"~/components/ui/spinner":["Spinner"],"~/components/ui/textarea":["Textarea"],"~/components/ui/tooltip":["Tooltip","TooltipPopup","TooltipTrigger"],"~/state/entities":["useProject","useQuietThreadVisibleTurnItemsValue","useThreadStructureValue","useThreadWorkspace"],"~/state/filesystem":["filesystemEnvironment"],"~/state/presentation":["useEnvironmentConnection"],"~/state/query":["useEnvironmentQuery"],"~/state/review":["reviewEnvironment"],"~/state/sourceControlActions":["useGitStackedAction","useSourceControlActionRunning","useVcsPullAction"],"~/state/use-atom-command":["useAtomCommand"],"~/state/vcs":["vcsActionManager","vcsEnvironment"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useGitStackedAction":e,"useSourceControlActionRunning":t,"useVcsPullAction":n},{"useContext":r,"useEffect":i,"useEffectEvent":a,"useMemo":o,"useRef":s,"useState":c,"useSyncExternalStore":l},{"Button":u},{"Checkbox":d},{"useEnvironmentQuery":f},{"reviewEnvironment":p},{"useProject":m,"useQuietThreadVisibleTurnItemsValue":h,"useThreadStructureValue":g,"useThreadWorkspace":_},{"useAtomCommand":v},{"vcsActionManager":y,"vcsEnvironment":b},{"Fragment":x,"jsx":S,"jsxs":C},{"Spinner":w},{"Textarea":T},{"Tooltip":E,"TooltipPopup":D,"TooltipTrigger":O},{"RegistryContext":ee,"useAtomValue":k},{"squash":A},{"runPromiseExit":te,"timeout":j},{"getResult":ne},{"filesystemEnvironment":M},{"Badge":N},{"RefreshIcon":P},{"useEnvironmentConnection":re}) => {





















// src/repositories.ts
function ie(e) {
	let { workspace: t, project: n, task: r, rootStatus: i, listing: a, rootMissing: o } = e;
	if (!t || !n) return null;
	let s = (e) => ({
		name: n.title,
		cwd: e,
		missing: !1
	});
	if (t.worktreePath !== null) {
		if (!r) return null;
		let { taskFolder: e } = r;
		return [...e?.projectIsWorktree === !1 ? [] : [s(t.worktreePath)], ...(e?.repositories ?? []).map((e) => ({
			name: e.name,
			cwd: e.worktreePath,
			missing: !1
		}))];
	}
	return e.awaitsWorktree || !i || !a ? null : [...i.isRepo || o ? [{
		...s(n.workspaceRoot),
		missing: o
	}] : [], ...a.folders.filter((e) => e.state !== "plain" && e.path !== n.workspaceRoot).map((e) => ({
		name: e.name,
		cwd: e.path,
		missing: e.state === "missing"
	}))];
}
function F(e) {
	let t = e.filter((e) => !e.missing);
	return t.length === 1 ? t[0].cwd : null;
}
function I(e) {
	return e.fileCount ?? (e.filesOmitted ? null : e.files.length);
}
var L = {
	only: !1,
	paths: /* @__PURE__ */ new Set()
}, R = (e, { only: t, paths: n }) => t ? n.has(e.path) : !n.has(e.path) && !(e.previousPath !== null && n.has(e.previousPath));
function ae(e, t, n, r) {
	let i = {
		only: !0,
		paths: /* @__PURE__ */ new Set()
	};
	if (n === "all") return r ? L : i;
	let a = new Set(e.paths);
	if (r === e.only) a.add(n.path);
	else for (let e of oe([n])) a.delete(e);
	let o = {
		...e,
		paths: a
	};
	return t.some((e) => R(e, o)) ? o : i;
}
function oe(e) {
	return [...new Set(e.flatMap((e) => e.previousPath ? [e.previousPath, e.path] : [e.path]))];
}
// src/drafts.ts
var se = {
	message: "",
	ticks: L
}, ce = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Set(), le = (e) => JSON.stringify([e.environmentId, e.cwd]), B = (e) => ce.get(le(e)) ?? se;
function V(e, t) {
	ce.set(le(e), t(B(e)));
	for (let e of z) e();
}
var ue = (e) => (z.add(e), () => void z.delete(e)), de = (e) => l(ue, () => B(e).ticks), fe = (e) => l(ue, () => B(e));
// src/host.ts
function pe({ environmentId: e, cwd: t }, n) {
	return f(b.status({
		environmentId: e,
		input: {
			cwd: t,
			includeRemote: n
		}
	}));
}
var H = (e) => ({
	cwd: e,
	sourceKind: "working-tree",
	metadataOnly: !0,
	includeFileFingerprints: !0
}), me = (e) => e.findLast(({ item: e }) => (e.type === "file_change" || e.type === "command_execution" || e.type === "dynamic_tool") && (e.status === "completed" || e.status === "failed"))?.item.id ?? null, he = 3e3;
function ge({ environmentId: e, cwd: t }, n, r, o) {
	let c = f(p.diffPreview({
		environmentId: e,
		input: H(t)
	})), l = v(b.refreshLocalStatusForPicker, { reportFailure: !1 }), u = h({
		environmentId: e,
		threadId: r
	}, me), d = n && JSON.stringify([
		n.refName,
		n.headSha,
		n.workingTree,
		u,
		o
	]), m = s({
		revision: null,
		tool: u,
		refreshId: o,
		at: 0
	}), g = a(() => {
		let n = m.current.tool !== u;
		m.current = {
			revision: d,
			tool: u,
			refreshId: o,
			at: Date.now()
		}, c.refresh(), n && l({
			environmentId: e,
			input: { cwd: t }
		});
	}), _ = c.data !== null || c.error !== null;
	i(() => {
		if (d === null || m.current.revision === d) return;
		if (!_ && m.current.revision === null) {
			m.current = {
				...m.current,
				revision: d,
				at: Date.now()
			};
			return;
		}
		if (c.isPending) return;
		let e = m.current.refreshId === o ? Math.max(0, m.current.at + he - Date.now()) : 0, t = window.setTimeout(() => g(), e);
		return () => window.clearTimeout(t);
	}, [
		d,
		o,
		_,
		c.isPending
	]);
	let y = c.data?.sources.find((e) => e.kind === "working-tree");
	return {
		...c,
		files: y?.files ?? null,
		truncated: y?.truncated ?? !1
	};
}
var _e = ({ environmentId: e, cwd: t }, n) => ({
	environmentId: e,
	input: {
		cacheKey: "source-control",
		request: {
			cwd: t,
			sourceKind: "working-tree",
			file: {
				path: n.path,
				previousPath: n.previousPath,
				sourceKind: "working-tree",
				...n.changeType ? { changeType: n.changeType } : {}
			}
		},
		preview: H(t)
	}
}), ve = {
	"+": "added",
	"-": "removed",
	" ": "unchanged"
};
function ye(e, t) {
	let n = (t) => e.find((e) => e.startsWith(t))?.slice(t.length), r = [], i = n("old mode "), a = e.some((e) => e.startsWith("Binary files "));
	return i !== void 0 && r.push(`File mode changed from ${i} to ${n("new mode ")}.`), a && r.push("Binary file. Its contents can't be shown."), n("similarity index ") === "100%" && r.push("Renamed. Its contents are the same."), !t && !a && (n("new file mode ") !== void 0 && r.push("New empty file."), n("deleted file mode ") !== void 0 && r.push("Deleted an empty file.")), r;
}
function be(e, t, n) {
	let r = [], i = [], a = 0, o = 0, s = 0, c = 0, l = (e) => {
		for (let t of ye(i, e)) r.push({
			kind: "note",
			text: t
		});
		i = [];
	};
	for (let u of e.split("\n")) {
		if (r.length >= t && u !== "") return {
			rows: r.slice(0, t),
			cut: !0
		};
		let e = u[0];
		if (s > 0 || c > 0) {
			if (e === "+" || e === "-" || e === " ") {
				r.push({
					kind: ve[e],
					number: e === "-" ? a : o,
					text: u.slice(1, n + 1),
					hidden: Math.max(0, u.length - 1 - n)
				}), e !== "+" && (a++, s--), e !== "-" && (o++, c--);
				continue;
			}
			e !== "\\" && (s = 0, c = 0);
		}
		if (e === "\\") {
			r.push({
				kind: "note",
				text: "No newline at end of file"
			});
			continue;
		}
		let d = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(u);
		d ? (l(!0), a = Number(d[1]), s = Number(d[2] ?? 1), o = Number(d[3]), c = Number(d[4] ?? 1), r.push({
			kind: "hunk",
			text: u
		})) : u.startsWith("diff --git ") ? (l(!1), i.push(u)) : i.length > 0 && i.push(u);
	}
	return l(!1), {
		rows: r,
		cut: !1
	};
}
// src/FileDiff.tsx
var xe = 1e3, Se = 500, Ce = {
	added: "+",
	removed: "-",
	unchanged: " "
}, we = {
	added: "color-mix(in srgb, var(--diff-addition) 15%, transparent)",
	removed: "color-mix(in srgb, var(--diff-deletion) 15%, transparent)",
	unchanged: void 0
};
function Te({ row: e, numberWidth: t }) {
	return "number" in e ? /* @__PURE__ */ C("div", {
		className: "flex",
		style: { background: we[e.kind] },
		children: [
			/* @__PURE__ */ S("span", {
				className: "shrink-0 select-none text-end text-muted-foreground tabular-nums",
				style: { width: t },
				children: e.number
			}),
			/* @__PURE__ */ S("span", {
				className: "w-5 shrink-0 select-none text-center",
				children: Ce[e.kind]
			}),
			/* @__PURE__ */ C("span", {
				className: "min-w-0 flex-1 whitespace-pre-wrap wrap-anywhere",
				children: [e.text, e.hidden > 0 && /* @__PURE__ */ S("span", {
					className: "select-none text-muted-foreground",
					children: ` … ${e.hidden.toLocaleString()} more characters`
				})]
			})
		]
	}) : /* @__PURE__ */ S("div", {
		className: `px-2 text-muted-foreground wrap-anywhere ${e.kind === "hunk" ? "bg-muted" : ""}`,
		children: e.text
	});
}
function Ee({ checkout: e, file: t }) {
	let n = f(p.diffFilePatch(_e(e, t))), r = n.data?.diff, i = o(() => r === void 0 ? null : be(r, xe, Se), [r]), a = i?.rows.reduce((e, t) => "number" in t ? Math.max(e, t.number) : e, 0);
	return /* @__PURE__ */ C("div", {
		className: "my-1 overflow-hidden rounded-md border text-xs",
		children: [
			n.error && /* @__PURE__ */ C("p", {
				role: "alert",
				className: "px-2 py-1 text-destructive wrap-anywhere",
				children: [i ? "Couldn't update this diff, so it may be out of date: " : "Couldn't load this diff: ", n.error]
			}),
			!i && !n.error && /* @__PURE__ */ S("p", {
				className: "px-2 py-1 text-muted-foreground",
				children: "Loading diff…"
			}),
			i && i.rows.length > 0 && /* @__PURE__ */ S("div", {
				className: "font-mono leading-5",
				style: { tabSize: 2 },
				children: i.rows.map((e, t) => /* @__PURE__ */ S(Te, {
					row: e,
					numberWidth: `${String(a).length + 1}ch`
				}, t))
			}),
			i?.rows.length === 0 && !n.data?.truncated && /* @__PURE__ */ S("p", {
				className: "px-2 py-1 text-muted-foreground",
				children: "Git shows no changes in this file now."
			}),
			i?.cut && /* @__PURE__ */ C("p", {
				className: "border-t px-2 py-1 text-muted-foreground",
				children: [
					"Only the first ",
					xe.toLocaleString(),
					" lines of this diff are shown."
				]
			}),
			n.data?.truncated && !i?.cut && /* @__PURE__ */ S("p", {
				className: "border-t px-2 py-1 text-muted-foreground",
				children: "This diff is too large to load in full. The rest isn't shown."
			})
		]
	});
}
// src/kept.ts
var U = /* @__PURE__ */ new Map();
function De(e, t) {
	let [n, r] = c(() => U.has(e) ? U.get(e) : t);
	return [n, (t) => {
		U.set(e, t), r(t);
	}];
}
// src/ChangesList.tsx
var Oe = 300, ke = {
	change: {
		letter: "M",
		label: "Modified",
		color: "text-muted-foreground"
	},
	new: {
		letter: "A",
		label: "Added",
		color: "text-diff-addition-foreground"
	},
	deleted: {
		letter: "D",
		label: "Deleted",
		color: "text-diff-deletion-foreground"
	},
	"rename-pure": {
		letter: "R",
		label: "Renamed",
		color: "text-muted-foreground"
	},
	"rename-changed": {
		letter: "R",
		label: "Renamed",
		color: "text-muted-foreground"
	}
}, Ae = {
	letter: "?",
	label: "Changed",
	color: "text-muted-foreground"
};
function je(e) {
	let { file: t } = e, n = t.path.lastIndexOf("/"), r = t.changeType ? ke[t.changeType] : Ae;
	return /* @__PURE__ */ C("div", {
		className: "flex items-start gap-2 text-xs",
		children: [/* @__PURE__ */ S(d, {
			className: "mt-1",
			checked: e.ticked,
			disabled: e.disabled || e.nested,
			onCheckedChange: e.onTickedChange,
			"aria-label": `Include ${t.path} in the commit`
		}), /* @__PURE__ */ C("button", {
			type: "button",
			className: "min-w-0 flex-1 cursor-pointer rounded-sm px-1 py-1 text-start hover:bg-accent",
			"aria-expanded": e.expanded,
			title: t.previousPath ? `${t.previousPath} → ${t.path}` : t.path,
			onClick: () => e.onExpandedChange(!e.expanded),
			children: [
				/* @__PURE__ */ C("span", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ C("span", {
							className: "flex min-w-0 flex-1 gap-1.5",
							children: [/* @__PURE__ */ S("span", {
								className: "max-w-full shrink-0 truncate",
								children: t.path.slice(n + 1)
							}), n > 0 && !t.previousPath && /* @__PURE__ */ S("span", {
								className: "min-w-0 truncate text-muted-foreground",
								children: t.path.slice(0, n)
							})]
						}),
						t.additions + t.deletions > 0 && /* @__PURE__ */ C("span", {
							className: "shrink-0 tabular-nums",
							children: [
								/* @__PURE__ */ C("span", {
									className: "text-diff-addition-foreground",
									children: ["+", t.additions]
								}),
								" ",
								/* @__PURE__ */ C("span", {
									className: "text-diff-deletion-foreground",
									children: ["−", t.deletions]
								})
							]
						}),
						/* @__PURE__ */ S("span", {
							"aria-hidden": !0,
							className: `shrink-0 font-mono ${r.color}`,
							children: r.letter
						}),
						/* @__PURE__ */ S("span", {
							className: "sr-only",
							children: r.label
						})
					]
				}),
				e.nested && /* @__PURE__ */ S("span", {
					className: "block text-muted-foreground",
					children: "A separate repository. Commit it from its own row."
				}),
				t.previousPath && /* @__PURE__ */ C("span", {
					className: "block text-muted-foreground wrap-anywhere",
					children: [
						t.previousPath,
						" → ",
						t.path
					]
				})
			]
		})]
	});
}
function Me({ checkout: e, changes: t, nested: n, viewKey: r, disabled: i }) {
	let a = de(e), [o, s] = De(`diffs:${r}`, /* @__PURE__ */ new Set()), [l, f] = c(Oe), { files: p, error: m, truncated: h } = t, g = p?.length ?? 0, _ = p?.filter((e) => !n.has(e.path)) ?? [], v = _.filter((e) => R(e, a)).length, y = t.data?.incomplete === !0 && !m, b = (t, n) => V(e, (e) => ({
		...e,
		ticks: ae(e.ticks, _, t, n)
	})), w = (e, n) => {
		let r = new Set(o);
		n ? (r.add(e), t.refresh()) : r.delete(e), s(r);
	};
	return /* @__PURE__ */ C("section", {
		"aria-label": "Changed files",
		className: "space-y-1 text-xs",
		children: [
			m && /* @__PURE__ */ C("p", {
				role: "alert",
				className: "text-destructive wrap-anywhere",
				children: [p ? "Couldn't update the changed files, so this list may be out of date or incomplete: " : "Couldn't read the changed files: ", m]
			}),
			p && g > 0 && /* @__PURE__ */ C(x, { children: [
				/* @__PURE__ */ C("label", {
					className: "flex items-center gap-2 text-muted-foreground",
					children: [/* @__PURE__ */ S(d, {
						checked: _.length > 0 && v === _.length,
						indeterminate: v > 0 && v < _.length,
						disabled: i,
						onCheckedChange: (e) => b("all", e),
						"aria-label": "Select all changed files"
					}), /* @__PURE__ */ C("span", {
						className: "px-1",
						children: [
							v.toLocaleString(),
							" of ",
							_.length.toLocaleString(),
							" selected"
						]
					})]
				}),
				/* @__PURE__ */ S("ul", { children: p.slice(0, l).map((t) => /* @__PURE__ */ C("li", { children: [/* @__PURE__ */ S(je, {
					file: t,
					nested: n.has(t.path),
					ticked: !n.has(t.path) && R(t, a),
					disabled: i,
					expanded: o.has(t.path),
					onTickedChange: (e) => b(t, e),
					onExpandedChange: (e) => w(t.path, e)
				}), o.has(t.path) && /* @__PURE__ */ S(Ee, {
					checkout: e,
					file: t
				})] }, t.path)) }),
				g > l && /* @__PURE__ */ C(u, {
					size: "compact",
					variant: "ghost",
					onClick: () => f(l + Oe),
					children: [
						"Show more (",
						(g - l).toLocaleString(),
						" files not shown)"
					]
				})
			] }),
			h && /* @__PURE__ */ S("p", {
				role: "status",
				className: "text-muted-foreground",
				children: p ? "There are more changed files than this list shows." : "There are too many untracked files to list the changes. Add files Git should ignore to .gitignore."
			}),
			y && /* @__PURE__ */ S("p", {
				role: "status",
				className: "text-muted-foreground",
				children: "Looking for untracked files…"
			}),
			!t.data && !m && /* @__PURE__ */ S("p", {
				role: "status",
				className: "text-muted-foreground",
				children: "Reading changed files…"
			}),
			t.data && !p && !h && !y && !m && /* @__PURE__ */ S("p", {
				className: "text-muted-foreground",
				children: "T3 Code returned no list of changed files here."
			}),
			p && g === 0 && !h && !y && !m && /* @__PURE__ */ S("p", {
				className: "text-muted-foreground",
				children: "No uncommitted changes"
			})
		]
	});
}
// src/outcomes.ts
function Ne(e) {
	let t = e.allowed ? e.branch === null ? "No branch is checked out (detached HEAD). Check out a branch first." : e.running ? "A Git action is running in this repository." : null : "This connection cannot change source control.";
	if (t) return {
		commit: t,
		commit_push: t,
		push: t,
		pull: t
	};
	let n = e.hasRemote ? null : "This repository has no remote.", r = e.ahead > 0 && e.behind > 0 ? `${e.branch} and its upstream have both moved on. Merge or rebase first.` : null, i = e.files === null ? "The changed files have not loaded." : e.files === 0 ? "There are no changes to commit." : e.ticked === 0 ? "No files are ticked." : e.messageLength > 1e4 ? "The message is longer than 10,000 characters." : null, a = n ?? r ?? (e.behind > 0 ? `${e.branch} is behind its upstream by ${e.behind}. Pull first.` : null);
	return {
		commit: i,
		commit_push: i ?? a,
		push: a ?? (e.hasUpstream && e.ahead === 0 ? "There is nothing to push." : null),
		pull: n ?? (e.hasUpstream ? null : `No upstream branch has been found for ${e.branch}.`) ?? r
	};
}
var Pe = {
	started: !1,
	pushing: !1,
	committed: !1,
	failedHook: null,
	lastLine: null,
	failure: null
}, Fe = /^\[.*? [0-9a-f]{40}(?:[0-9a-f]{24})?\](?: |$)/;
function Ie(e, t) {
	let n = {
		...e,
		started: !0
	};
	switch (t.kind) {
		case "phase_started": return {
			...n,
			pushing: e.pushing || t.phase === "push"
		};
		case "hook_output": return {
			...n,
			lastLine: t.text,
			committed: e.committed || t.stream === "stdout" && Fe.test(t.text)
		};
		case "hook_finished": return t.exitCode ? {
			...n,
			failedHook: t.hookName
		} : n;
		case "action_failed": return {
			...n,
			pushing: e.pushing || t.phase === "push",
			failure: t.message
		};
		default: return n;
	}
}
var Le = /* @__PURE__ */ new Set([
	"EnvironmentAuthorizationError",
	"GitCommandError",
	"GitManagerError",
	"GitPullRequestMaterializationError",
	"SourceControlProviderError",
	"TextGenerationError",
	"VcsActionRemoteFailureError"
]);
function Re(e, t) {
	if (t.failure !== null) return !0;
	if (e.interrupted) return !1;
	let n = e.error?._tag;
	return Le.has(n) || n === "EnvironmentRpcUnavailableError" && !t.started;
}
var ze = (e) => e.replace(/^(?:Git command failed in \S+ \(.*?\)|(?:Git manager|Text generation) failed in \S+): /, "").replace(/\(([a-z]+(?:_[a-z]+)+)\)$/, (e, t) => `(${t.replaceAll("_", " ")})`), Be = (e) => e.replace(/^Cannot commit selected files during a (.+?)\. .*$/, "A $1 is in progress. Finish it in a terminal or with T3's own Git menu."), W = (e) => e instanceof Error ? e.message : String(e), G = (...e) => e.filter(Boolean).join(" ") || null, Ve = (e) => ({
	tone: "warning",
	title: "Something went wrong",
	detail: `${W(e)} Check the repository before you try again.`,
	committed: !1
}), K = (e, t) => ({
	tone: "error",
	title: e,
	detail: t,
	committed: !1
});
function He(e, t, n, r, i) {
	if (n.ok) return Ue(e, t, n.value);
	let { committed: a } = r;
	if (!Re(n, r)) {
		let t = e !== "commit";
		return {
			tone: "warning",
			title: n.cancelled ? "Cancelled" : n.interrupted ? "The connection dropped" : "No answer from the server",
			detail: G(a && "The commit was made.", e !== "push" && !a && "The commit may already have been made.", t && "The push may have gone through.", "Check the repository before you try again."),
			committed: a
		};
	}
	let o = Be(ze(r.failure ?? W(n.error))), s = r.failedHook && !r.pushing && !a ? G(`The ${r.failedHook} hook failed.`, r.lastLine) : o;
	return a ? {
		tone: "warning",
		title: e === "commit_push" ? "Committed, but not pushed" : "Committed, but Git had a problem",
		detail: s,
		committed: a
	} : e !== "push" && r.started && i !== !1 && !/Nothing was (?:changed|committed)\./.test(o) ? {
		tone: "warning",
		title: "The commit may have been made",
		detail: G(s, i && `${t} is on a different commit than before.`, "Check the history before you try again."),
		committed: a
	} : e === "commit_push" && r.pushing ? {
		tone: "error",
		title: "Not pushed",
		detail: G(s, "There was nothing new to commit."),
		committed: a
	} : {
		tone: "error",
		title: {
			commit: "Commit failed",
			commit_push: "Commit failed",
			push: "Push failed"
		}[e],
		detail: s,
		committed: a
	};
}
function Ue(e, t, n) {
	let { push: r, toast: i } = n, a = n.commit.status === "created", o = r.status === "pushed", s = n.commit.status === "skipped_no_changes", c = r.setUpstream && r.upstreamBranch && `${r.branch ?? t} now tracks ${r.upstreamBranch}.`;
	return !a && !o ? {
		tone: "info",
		title: e === "push" ? "Already up to date" : "Nothing to commit",
		detail: G(s && "The ticked files had no changes left to commit.", r.status === "skipped_up_to_date" && `${t} had nothing to push.`, c),
		committed: a
	} : {
		tone: "success",
		title: i.title,
		detail: [
			i.description,
			s && "There was nothing new to commit.",
			r.status === "skipped_up_to_date" && "There was nothing to push.",
			c
		].filter(Boolean).join("\n") || null,
		committed: a
	};
}
function We(e) {
	if (e.ok) {
		let { status: t, refName: n, upstreamRef: r } = e.value, i = r ?? "its upstream";
		return t === "pulled" ? {
			tone: "success",
			title: `Updated ${n}`,
			detail: `Pulled from ${i}.`,
			committed: !1
		} : {
			tone: "info",
			title: "Already up to date",
			detail: `${n} has everything in ${i}.`,
			committed: !1
		};
	}
	return Re(e, Pe) ? {
		tone: "error",
		title: "Pull failed",
		detail: ze(W(e.error)),
		committed: !1
	} : {
		tone: "warning",
		title: e.interrupted ? "The connection dropped" : "No answer from the server",
		detail: "The pull may have finished. Check the repository before you try again.",
		committed: !1
	};
}
function Ge(e, t, n) {
	return n.committed && e.message === t ? {
		...e,
		message: ""
	} : e;
}
// src/checks.ts
var Ke = (e) => JSON.stringify([
	e.path,
	e.previousPath,
	e.changeType,
	e.additions,
	e.deletions,
	e.fingerprint
]);
function qe(e, t) {
	let n = new Set(t.map(Ke)), r = e.find((e) => !n.has(Ke(e)));
	if (r) return `${r.path} changed since the list was read. Review the list, then try again.`;
	let i = new Set(e.flatMap((e) => [e.path, e.previousPath ?? e.path]));
	for (let { path: e } of t) for (let t = e.indexOf("/"); t > 0; t = e.indexOf("/", t + 1)) if (i.has(e.slice(0, t))) return `A file and a folder named ${e.slice(0, t)} replaced each other. Commit that change in a terminal.`;
	return null;
}
var Je = (e) => e.flatMap(({ path: e, previousPath: t }) => t && t.toLowerCase() !== e.toLowerCase() ? [t] : []), Ye = (e) => /^\+<{7,} /m.test(e) && /^\+>{7,} /m.test(e);
function Xe(e) {
	let t = Math.max(0, ...e.map((e) => e.startedAt === null ? 0 : e.ordinal));
	return e.some((e) => e.ordinal > t && e.workspacePreparation?.type === "worktree");
}
// src/preflight.ts
var Ze = 64, Qe = 6e4;
async function q(e, t) {
	e.refresh(t);
	let n = await te(j(ne(e, t, { suspendOnWaiting: !0 }), Qe));
	if (n._tag === "Failure") throw Error("The repository could not be checked.");
	return n.value;
}
async function $e(e, t, n, r) {
	let { environmentId: i, cwd: a } = t, o = await q(e, p.diffPreview({
		environmentId: i,
		input: H(a)
	})), s = o.sources.find((e) => e.kind === "working-tree")?.files;
	if (!s || o.incomplete) throw Error("The changed files could not be read.");
	let c = qe(n, s);
	if (c) return c;
	let l = Je(n);
	if (l.length > 0 && !r) throw Error("The repository's folder could not be read.");
	for (let t = 0; t < l.length; t += Ze) {
		let n = l.slice(t, t + Ze), { entries: a } = await q(e, M.getMetadata({
			environmentId: i,
			input: { paths: n.map((e) => `${r}/${e}`) }
		})), o = n.find((e, t) => a[t] !== null);
		if (o) return `${o} was renamed, but a new ${o} exists too and has no row here. Commit this rename in a terminal.`;
	}
	let u = await Promise.all(n.filter((e) => e.changeType !== "deleted" && e.additions > 0).map(async ({ path: n, ...r }) => {
		let i = _e(t, {
			path: n,
			...r
		}), { diff: a, truncated: o } = await q(e, p.diffFilePatch(i));
		return {
			path: n,
			truncated: o,
			conflict: Ye(a)
		};
	})), d = u.find((e) => e.conflict);
	if (d) return `${d.path} has conflict markers (<<<<<<< and >>>>>>>). Resolve them first. If they belong in the file, commit it in a terminal.`;
	let f = u.find((e) => e.truncated);
	return f ? `The changes in ${f.path} are too large to check for conflicts. Commit it in a terminal.` : null;
}
// src/useGitActions.ts
var J = {
	running: !1,
	cancelled: !1,
	outcome: null
}, Y = /* @__PURE__ */ new Map(), X = /* @__PURE__ */ new Set();
function Z(e, t) {
	Y.set(e, t);
	for (let e of X) e();
}
var et = (e) => (X.add(e), () => void X.delete(e)), Q = (e) => K("Nothing was changed", `${e instanceof Error ? e.message : String(e)} Refresh, then try again.`);
function tt(e, t) {
	return e._tag === "Success" ? {
		ok: !0,
		value: e.value
	} : {
		ok: !1,
		error: A(e.cause),
		interrupted: e.cause.reasons.every((e) => e._tag === "Interrupt"),
		cancelled: Y.get(t)?.cancelled ?? !1
	};
}
function nt(t, i) {
	let a = JSON.stringify([t.environmentId, t.cwd]), o = r(ee), s = y.stateAtom(t), c = k(s), { environmentId: u } = t, d = v(b.refreshStatus, { reportFailure: !1 }), f = e(t), p = n(t), m = l(et, () => Y.get(a) ?? J), h = (e) => e.isRunning && e.operation !== "refresh_status", g = () => Y.get(a)?.running || h(o.get(s)) ? !1 : (Z(a, {
		...J,
		running: !0
	}), !0), _ = (e) => {
		Z(a, {
			...J,
			outcome: e
		}), i();
	}, x = () => d({
		environmentId: u,
		input: {
			cwd: t.cwd,
			localOnly: !0
		}
	});
	return {
		isAllowed: f.isAllowed,
		running: m.running || h(c),
		state: h(c) ? c : null,
		outcome: m.outcome,
		dismiss: () => Z(a, {
			...m,
			outcome: null
		}),
		cancel: c.cancel && {
			requested: m.cancelled,
			run: () => {
				m.running && Z(a, {
					...m,
					cancelled: !0
				}), c.cancel?.();
			}
		},
		run: async ({ action: e, branch: n, message: r, files: i, threadId: s, projectId: c }) => {
			let l = oe(i);
			if (e !== "push" && l.length === 0) throw Error("A commit needs at least one file.");
			if (!g()) return;
			let u = `source-control-${Date.now()}-${Math.random().toString(36).slice(2)}`, d = r.trim(), p = async () => {
				let r = await x();
				if (r._tag === "Failure") return Q(A(r.cause));
				if (e !== "push") {
					let e = await $e(o, t, i, "omitted" in r.value ? void 0 : r.value.workingTree.rootPath).then((e) => e && K("Not committed", e), (e) => Q(e));
					if (e) return e;
				}
				let p = Pe, m = await f.run({
					actionId: u,
					action: e,
					expectedBranch: n,
					...e === "push" ? {} : {
						filePaths: l,
						...d ? { commitMessage: d } : {}
					},
					threadId: s,
					...c ? { projectId: c } : {},
					onProgress: (e) => {
						p = Ie(p, e);
					}
				}), h = m._tag === "Failure" ? await x() : null, g = h?._tag === "Success" && !("omitted" in h.value) && !("omitted" in r.value) && h.value.refName === r.value.refName ? h.value.headSha !== r.value.headSha : null;
				return He(e, n, tt(m, a), p, g);
			}, m;
			await y.track(o, t, {
				operation: "run_change_request",
				label: "Checking the repository",
				actionId: u
			}, async () => (m = await p().catch(Ve), { _tag: "Success" }));
			let h = m;
			V(t, (e) => Ge(e, r, h)), _(h);
		},
		pull: async (e) => {
			g() && _(await (async () => {
				let t = await x();
				return t._tag === "Failure" ? Q(A(t.cause)) : "omitted" in t.value || t.value.refName !== e ? K("Not pulled", `${e} is no longer checked out. Nothing was changed.`) : We(tt(await p.run(), a));
			})().catch(Ve));
		}
	};
}
// src/CommitBox.tsx
function $(e) {
	return /* @__PURE__ */ C(E, {
		disabled: e.reason === null,
		children: [/* @__PURE__ */ S(O, {
			render: /* @__PURE__ */ S(u, {
				size: "compact",
				variant: e.primary ? "default" : "outline",
				className: e.wide ? "col-span-2 min-w-0" : "min-w-0",
				"aria-label": e.label,
				"aria-disabled": e.reason !== null,
				onClick: e.reason === null ? e.onClick : void 0
			}),
			children: e.children
		}), /* @__PURE__ */ S(D, { children: e.reason })]
	});
}
var rt = {
	success: "text-success",
	info: "text-foreground",
	warning: "text-warning",
	error: "text-destructive"
};
function it({ checkout: e, status: t, files: n, threadId: r, projectId: i, refresh: a }) {
	let o = fe(e), s = nt(e, a), { refName: l, aheadCount: d, behindCount: f } = t, p = (n ?? []).filter((e) => R(e, o.ticks)), m = Ne({
		branch: l,
		hasRemote: t.hasPrimaryRemote,
		hasUpstream: t.hasUpstream,
		ahead: d,
		behind: f,
		files: n?.length ?? null,
		ticked: p.length,
		messageLength: o.message.trim().length,
		allowed: s.isAllowed,
		running: s.running
	}), [h, g] = c(null), _ = o.message.trim() === "", v = (e) => {
		l !== null && m[e] === null && s.run({
			action: e,
			branch: l,
			message: o.message,
			files: p,
			threadId: r,
			projectId: i
		});
	};
	return /* @__PURE__ */ C("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ S(T, {
				size: "sm",
				rows: 2,
				"aria-label": "Commit message",
				placeholder: "Commit message",
				value: o.message,
				onChange: (t) => {
					let n = t.currentTarget.value;
					V(e, (e) => ({
						...e,
						message: n
					}));
				},
				onKeyDown: (e) => {
					e.key === "Enter" && (e.ctrlKey || e.metaKey) && (e.preventDefault(), g(m.commit), v("commit"));
				}
			}),
			/* @__PURE__ */ C("div", {
				className: "grid grid-cols-2 gap-1.5",
				children: [
					/* @__PURE__ */ S($, {
						primary: !0,
						wide: !0,
						reason: m.commit,
						onClick: () => v("commit"),
						children: _ ? "Generate message & commit" : "Commit"
					}),
					/* @__PURE__ */ S($, {
						wide: !0,
						reason: m.commit_push,
						onClick: () => v("commit_push"),
						children: _ ? "Generate message, commit & push" : "Commit & push"
					}),
					/* @__PURE__ */ C($, {
						reason: m.pull,
						label: f > 0 ? `Pull, ${f} behind` : void 0,
						onClick: () => {
							l !== null && s.pull(l);
						},
						children: ["Pull", f > 0 && /* @__PURE__ */ C("span", {
							className: "tabular-nums",
							children: ["↓", f]
						})]
					}),
					/* @__PURE__ */ C($, {
						reason: m.push,
						label: d > 0 ? `Push, ${d} ahead` : void 0,
						onClick: () => v("push"),
						children: ["Push", d > 0 && /* @__PURE__ */ C("span", {
							className: "tabular-nums",
							children: ["↑", d]
						})]
					})
				]
			}),
			m.commit && !s.running && (!s.isAllowed || l === null || h === m.commit) && /* @__PURE__ */ S("p", {
				className: "text-xs text-muted-foreground",
				children: m.commit
			}),
			s.running ? /* @__PURE__ */ C("div", {
				className: "flex items-start gap-2 text-xs",
				children: [
					/* @__PURE__ */ S(w, { className: "mt-0.5 size-3.5 shrink-0" }),
					/* @__PURE__ */ C("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ S("p", {
								role: "status",
								className: "wrap-anywhere",
								children: s.state?.currentPhaseLabel ?? s.state?.currentLabel ?? "Starting…"
							}),
							s.state?.hookName && /* @__PURE__ */ C("p", {
								className: "text-muted-foreground wrap-anywhere",
								children: [s.state.hookName, " hook"]
							}),
							s.state?.lastOutputLine && /* @__PURE__ */ S("p", {
								className: "truncate font-mono text-muted-foreground",
								children: s.state.lastOutputLine
							})
						]
					}),
					s.cancel && /* @__PURE__ */ S(u, {
						size: "micro",
						variant: "outline",
						disabled: s.cancel.requested,
						onClick: s.cancel.run,
						children: "Cancel"
					})
				]
			}) : s.outcome && /* @__PURE__ */ C("div", {
				role: s.outcome.tone === "error" ? "alert" : "status",
				className: "flex items-start gap-2 text-xs",
				children: [/* @__PURE__ */ C("div", {
					className: "min-w-0 flex-1 wrap-anywhere",
					children: [/* @__PURE__ */ S("p", {
						className: `font-medium ${rt[s.outcome.tone]}`,
						children: s.outcome.title
					}), s.outcome.detail && /* @__PURE__ */ S("p", {
						className: "whitespace-pre-line text-muted-foreground",
						children: s.outcome.detail
					})]
				}), /* @__PURE__ */ S(u, {
					size: "micro",
					variant: "ghost",
					onClick: s.dismiss,
					children: "Dismiss"
				})]
			})
		]
	});
}
// src/useRepositories.ts
var at = (e) => e && (e.runs.length === 0 ? "no runs" : Xe(e.runs)), ot = { reportFailure: !1 };
function st(e) {
	let t = e.environmentId, n = e.threadId, { isReady: i, connection: a } = re(t), o = a?.phase === "connected", l = !i || a?.phase === "connecting" || a?.phase === "reconnecting", u = _({
		environmentId: t,
		threadId: n
	}), d = m(u && {
		environmentId: t,
		projectId: u.projectId
	}), p = u?.worktreePath ?? null, h = g({
		environmentId: t,
		threadId: n
	}, at), x = f(u && p === null && h === "no runs" ? b.worktreeSetup({
		environmentId: t,
		input: { threadId: n }
	}) : null), S = h === "no runs" ? x.isSuccess ? x.data !== null && x.data.phase !== "done" : null : h, C = u !== null && p === null && S === !1, w = C ? d?.workspaceRoot ?? null : null, T = f(w === null ? null : b.status({
		environmentId: t,
		input: {
			cwd: w,
			includeRemote: !1
		}
	})), E = f(C ? M.listFolders({
		environmentId: t,
		input: { projectId: u.projectId }
	}) : null), D = f(p === null ? null : M.taskFolder({
		environmentId: t,
		input: { worktreePath: p }
	})), O = f(w !== null && T.data?.isRepo === !1 ? M.getMetadata({
		environmentId: t,
		input: { paths: [w] }
	}) : null), k = ie({
		awaitsWorktree: S !== !1,
		rootMissing: O.data?.entries[0] === null,
		workspace: u,
		project: d,
		task: D.data,
		rootStatus: T.data,
		listing: E.data
	}), A = v(b.refreshStatus, ot), te = v(b.refreshLocalStatusForPicker, ot), j = JSON.stringify([t, n]), ne = r(ee), N = s(0), [P, F] = c({
		thread: j,
		id: 0,
		running: !1,
		failed: []
	}), I = P.thread === j ? P : {
		id: 0,
		running: !1,
		failed: []
	};
	async function L(e) {
		let n = ++N.current;
		F({
			thread: j,
			id: n,
			running: !0,
			failed: I.failed
		}), T.error && T.refresh(), E.refresh(), O.refresh(), D.refresh();
		let r = (e) => ne.get(y.stateAtom({
			environmentId: t,
			cwd: e
		})).isRunning, i = new Map(w !== null && d ? [[w, d.title]] : []);
		for (let e of k ?? []) e.missing || i.set(e.cwd, e.name);
		let a = await Promise.all(Array.from(i, async ([n, i]) => r(n) ? [] : (n === e ? await A({
			environmentId: t,
			input: {
				cwd: n,
				omitResult: !0
			}
		}) : await te({
			environmentId: t,
			input: { cwd: n }
		}))._tag === "Failure" ? [i] : []));
		N.current === n && F({
			thread: j,
			id: n,
			running: !1,
			failed: a.flat()
		});
	}
	return {
		environmentId: t,
		repositories: k,
		awaitsWorktree: p === null && S === !0,
		connected: o,
		connectionNotice: o ? null : [l ? "Connecting to this environment…" : "This environment is not connected.", a?.error].filter(Boolean).join(" "),
		error: o ? x.error ?? T.error ?? D.error ?? E.error : null,
		refresh: L,
		refreshing: I.running || E.isPending || D.isPending,
		refreshId: I.id,
		failedRefreshes: I.failed
	};
}
function ct(e) {
	let t = a(e);
	i(() => {
		let e, n = () => {
			document.visibilityState === "visible" && (window.clearTimeout(e), e = window.setTimeout(() => t(), 250));
		};
		return window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
			window.clearTimeout(e), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
		};
	}, []);
}
// src/RepositoryList.tsx
function lt({ open: e }) {
	return /* @__PURE__ */ S("svg", {
		"aria-hidden": !0,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		className: `mt-0.5 size-4 shrink-0 text-muted-foreground ${e ? "rotate-90" : ""}`,
		children: /* @__PURE__ */ S("path", {
			d: "m9 18 6-6-6-6",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function ut({ children: e }) {
	return /* @__PURE__ */ S("p", {
		role: "alert",
		className: "px-3 pb-2 text-xs text-destructive wrap-anywhere",
		children: e
	});
}
function dt({ repository: e, label: t }) {
	return /* @__PURE__ */ C("div", {
		className: "py-2 ps-9 pe-3",
		children: [/* @__PURE__ */ C("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ S("span", {
				className: "min-w-0 flex-1 truncate text-sm text-muted-foreground",
				title: e.name,
				children: e.name
			}), /* @__PURE__ */ S(N, {
				size: "sm",
				variant: "warning",
				children: t
			})]
		}), /* @__PURE__ */ S("p", {
			className: "truncate text-xs text-muted-foreground",
			title: e.cwd,
			children: e.cwd
		})]
	});
}
function ft({ repository: e, checkout: t }) {
	let { environmentId: n, cwd: r } = t, i = f(M.getMetadata({
		environmentId: n,
		input: { paths: [r] }
	})).data?.entries[0] === null;
	return /* @__PURE__ */ S(dt, {
		repository: e,
		label: i ? "Missing" : "Not a Git repository"
	});
}
function pt(e) {
	let t = I(e.workingTree);
	return t === null ? "Changes unknown" : t === 0 ? "No changes" : `${t} changed`;
}
function mt({ status: e }) {
	let t = `${e.aheadCount} to push, ${e.behindCount} to pull`;
	return /* @__PURE__ */ C("span", {
		className: "shrink-0 tabular-nums",
		title: t,
		children: [/* @__PURE__ */ C("span", {
			"aria-hidden": !0,
			children: [
				"↑",
				e.aheadCount,
				" ↓",
				e.behindCount
			]
		}), /* @__PURE__ */ S("span", {
			className: "sr-only",
			children: t
		})]
	});
}
function ht({ repository: e, checkout: t, connected: n, refreshId: r, open: o, onToggle: s, children: c }) {
	let { data: l, error: u, refresh: d } = pe(t, o), f = a(() => {
		u && d();
	});
	if (i(() => {
		r > 0 && f();
	}, [r]), l && !l.isRepo) return /* @__PURE__ */ S(ft, {
		repository: e,
		checkout: t
	});
	let p = l && (l.refName ?? "Detached HEAD");
	return /* @__PURE__ */ C(x, { children: [
		/* @__PURE__ */ C("button", {
			type: "button",
			"aria-expanded": o,
			onClick: s,
			className: "flex w-full cursor-pointer items-start gap-2 px-3 py-2 text-start outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
			children: [/* @__PURE__ */ S(lt, { open: o }), /* @__PURE__ */ C("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ C("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ S("span", {
						className: "min-w-0 flex-1 truncate text-sm font-medium",
						title: `${e.name}\n${e.cwd}`,
						children: e.name
					}), /* @__PURE__ */ S("span", {
						className: "shrink-0 text-xs text-muted-foreground tabular-nums",
						children: l ? pt(l) : n && !u ? /* @__PURE__ */ S(w, { size: "xs" }) : "Status unknown"
					})]
				}), l && p && /* @__PURE__ */ C("span", {
					className: "flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ S("span", {
						className: "min-w-0 flex-1 truncate",
						title: p,
						children: p
					}), o && l.hasUpstream && /* @__PURE__ */ S(mt, { status: l })]
				})]
			})]
		}),
		!o && n && u && /* @__PURE__ */ S(ut, { children: u }),
		o && c(t)
	] });
}
function gt({ found: e, open: t, onOpenChange: n, children: r }) {
	let { environmentId: o, repositories: s, connected: c, connectionNotice: l, error: d } = e, f = s && F(s), p = a(() => {
		f !== null && t === void 0 && n(f);
	});
	return i(() => p(), [f]), ct(() => {
		c && e.refresh(t);
	}), /* @__PURE__ */ C("section", {
		"aria-label": "Repositories",
		children: [
			/* @__PURE__ */ C("div", {
				className: "flex items-center justify-between gap-2 py-1.5 ps-3 pe-2",
				children: [/* @__PURE__ */ S("h2", {
					className: "text-xs font-medium text-muted-foreground",
					children: "Repositories"
				}), /* @__PURE__ */ S(u, {
					size: "icon-xs",
					variant: "ghost",
					"aria-label": "Refresh repositories",
					title: "Refresh repositories",
					disabled: !c,
					onClick: () => void e.refresh(t),
					children: /* @__PURE__ */ S(P, { refreshing: c && e.refreshing })
				})]
			}),
			l && /* @__PURE__ */ C("p", {
				role: "status",
				className: "px-3 pb-2 text-xs text-muted-foreground wrap-anywhere",
				children: [l, s && " Showing what was last known."]
			}),
			d && /* @__PURE__ */ S(ut, { children: d }),
			c && e.failedRefreshes.length > 0 && /* @__PURE__ */ C(ut, { children: [
				"Couldn’t refresh ",
				e.failedRefreshes.join(", "),
				". What is shown may be out of date."
			] }),
			e.awaitsWorktree && /* @__PURE__ */ S("p", {
				className: "px-3 py-2 text-xs text-muted-foreground",
				children: "This thread's worktree isn't ready yet."
			}),
			!s && !e.awaitsWorktree && c && !d && /* @__PURE__ */ C("p", {
				className: "flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ S(w, { size: "xs" }), "Loading repositories…"]
			}),
			s?.length === 0 && /* @__PURE__ */ S("p", {
				className: "px-3 py-2 text-sm text-muted-foreground",
				children: "No Git repositories. You can add folders in Settings → Projects → Repositories."
			}),
			s && s.length > 0 && /* @__PURE__ */ S("ul", {
				className: "divide-y border-y",
				children: s.map((i) => /* @__PURE__ */ S("li", { children: i.missing ? /* @__PURE__ */ S(dt, {
					repository: i,
					label: "Missing"
				}) : /* @__PURE__ */ S(ht, {
					repository: i,
					checkout: {
						environmentId: o,
						cwd: i.cwd
					},
					connected: c,
					refreshId: e.refreshId,
					open: i.cwd === t,
					onToggle: () => n(i.cwd === t ? null : i.cwd),
					children: r
				}) }, i.cwd))
			})
		]
	});
}
// src/Panel.tsx
function _t({ checkout: e, chat: n, repositories: r, refreshId: i }) {
	let a = pe(e, !0), o = ge(e, a.data, n.threadId, i), s = a.data?.workingTree.rootPath, c = new Set(r.map((e) => e.cwd)), l = new Set((o.files ?? []).flatMap((t) => t.changeType === "new" && [s, e.cwd].some((e) => c.has(`${e}/${t.path.replace(/\/$/, "")}`)) ? [t.path] : [])), u = t(e, ["runStackedAction", "pull"]);
	return /* @__PURE__ */ C("div", {
		className: "space-y-3 px-3 pb-3",
		children: [
			a.error && /* @__PURE__ */ S("p", {
				role: "alert",
				className: "text-xs text-destructive wrap-anywhere",
				children: a.error
			}),
			a.data && /* @__PURE__ */ S(it, {
				checkout: e,
				status: a.data,
				files: o.data?.incomplete ? null : o.files?.filter((e) => !l.has(e.path)) ?? null,
				threadId: n.threadId,
				projectId: n.projectId ?? null,
				refresh: o.refresh
			}),
			/* @__PURE__ */ S(Me, {
				checkout: e,
				changes: o,
				nested: l,
				viewKey: JSON.stringify([
					n.threadId,
					e.environmentId,
					e.cwd
				]),
				disabled: u
			})
		]
	});
}
function vt({ chat: e }) {
	let t = st(e), [n, r] = De(`open:${JSON.stringify([e.environmentId, e.threadId])}`, void 0);
	return /* @__PURE__ */ S("div", {
		className: "h-full overflow-y-auto",
		children: /* @__PURE__ */ S(gt, {
			found: t,
			open: n,
			onOpenChange: r,
			children: (n) => /* @__PURE__ */ S(_t, {
				checkout: n,
				chat: e,
				repositories: t.repositories ?? [],
				refreshId: t.refreshId
			}, JSON.stringify([n.environmentId, n.cwd]))
		})
	});
}
// src/entry.tsx
function yt({ active: e, chat: t }) {
	return e && t ? /* @__PURE__ */ S(vt, { chat: t }, JSON.stringify([t.environmentId, t.threadId])) : null;
}
function bt() {
	return {
		id: "source-control",
		contribute: { views: [{
			id: "main",
			places: ["panel"],
			needsChat: !0,
			title: "Source Control",
			Component: yt
		}] }
	};
}


return bt;
})(__host("~/state/sourceControlActions"),__host("react"),__host("~/components/ui/button"),__host("~/components/ui/checkbox"),__host("~/state/query"),__host("~/state/review"),__host("~/state/entities"),__host("~/state/use-atom-command"),__host("~/state/vcs"),__host("react/jsx-runtime"),__host("~/components/ui/spinner"),__host("~/components/ui/textarea"),__host("~/components/ui/tooltip"),__host("@effect/atom-react"),__host("effect/Cause"),__host("effect/Effect"),__host("effect/reactivity/AtomRegistry"),__host("~/state/filesystem"),__host("~/components/ui/badge"),__host("~/components/ui/refresh-icon"),__host("~/state/presentation"));
export default function activate(context) { return __t3PluginFactory(context); }
