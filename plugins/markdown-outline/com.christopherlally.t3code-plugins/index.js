// @t3-plugin-imports {"@effect/atom-react":["useAtomValue"],"@t3tools/contracts/auth":["AuthFilesystemWriteScope"],"@t3tools/shared/markdownFrontmatter":["maskMarkdownFrontmatter"],"react":["Suspense","useCallback","useLayoutEffect","useMemo","useRef","useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/chat/markdownRenderer":["createMarkdownRenderer"],"~/components/files/fileSaveSessions":["changeFileSaveSession","dropFileDraft","saveOverChangedFile","useFileSaveSession"],"~/components/files/projectFilesQueryState":["getProjectFileContents","optimisticFileAtom","setProjectFileQueryData","useProjectFilePickerQuery","useProjectFileQuery"],"~/components/ui/button":["Button"],"~/components/ui/combobox":["Combobox","ComboboxItem","ComboboxList","ComboboxPopup","ComboboxSearchInput","ComboboxTrigger"],"~/components/ui/select":["SelectButton"],"~/components/ui/toggle-group":["Toggle","ToggleGroup"],"~/hooks/useSettings":["useClientSettings"],"~/hooks/useTheme":["useTheme"],"~/plugins/SourceFileBrowser":["SourceCodeFile"],"~/state/session":["useEnvironmentScope"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"Suspense":e,"useCallback":t,"useLayoutEffect":n,"useMemo":r,"useRef":i,"useState":a},{"getProjectFileContents":o,"optimisticFileAtom":s,"setProjectFileQueryData":c,"useProjectFilePickerQuery":l,"useProjectFileQuery":u},{"Button":d},{"Combobox":f,"ComboboxItem":p,"ComboboxList":m,"ComboboxPopup":h,"ComboboxSearchInput":g,"ComboboxTrigger":_},{"SelectButton":v},{"Toggle":y,"ToggleGroup":b},{"Fragment":x,"jsx":S,"jsxs":C},{"useAtomValue":w},{"AuthFilesystemWriteScope":T},{"maskMarkdownFrontmatter":E},{"createMarkdownRenderer":D},{"changeFileSaveSession":O,"dropFileDraft":k,"saveOverChangedFile":A,"useFileSaveSession":j},{"useClientSettings":M},{"useTheme":N},{"SourceCodeFile":P},{"useEnvironmentScope":F}) => {
















// src/path.ts
var I = "README.md", L = "docs/README.md";
function R(e) {
	let t = e.trim().replaceAll("\\", "/").replace(/^\.\//, "");
	return /[:\x00-\x1f]/.test(t) || t.split("/").some((e) => !e || e === "." || e === "..") || !/\.(md|markdown)$/i.test(t) ? null : t;
}
function z(e, t, n) {
	let r = e.trim().toLowerCase(), i = R(e), a = /* @__PURE__ */ new Set();
	i && a.add(i);
	for (let e of [
		...t,
		I,
		L
	]) e.toLowerCase().includes(r) && a.add(e);
	for (let e of n) {
		let t = R(e.path);
		t && t === e.path && a.add(t);
	}
	return [...a];
}
// src/Header.tsx
function B(e) {
	let t = e.query.trim(), n = l(e.environmentId, e.cwd, t, 200), r = n.isPending || !n.error && n.matchedQuery !== t;
	return /* @__PURE__ */ S(V, {
		...e,
		pending: r,
		error: n.error,
		entries: r || n.error ? [] : n.entries
	});
}
function V({ recent: e, query: t, entries: n, pending: r, error: i }) {
	let a = z(t, e, n);
	return /* @__PURE__ */ C(x, { children: [/* @__PURE__ */ S(m, {
		scrollAreaClassName: "max-h-64",
		children: a.map((r) => /* @__PURE__ */ C(p, {
			value: r,
			children: [/* @__PURE__ */ S("span", {
				style: { overflowWrap: "anywhere" },
				children: r
			}), /* @__PURE__ */ S("small", {
				style: {
					marginInlineStart: "auto",
					opacity: .65
				},
				children: e.includes(r) ? "Recent" : n.some((e) => e.path === r) ? "" : R(t) === r ? "Open path" : "Suggested"
			})]
		}, r))
	}), (i || r || !a.length) && /* @__PURE__ */ S("small", {
		role: "status",
		style: {
			display: "block",
			padding: "6px 12px"
		},
		children: i || (r ? "Searching…" : "No matches. Enter a relative .md or .markdown path.")
	})] });
}
function H({ environmentId: e, cwd: t, path: n, recent: r, open: i, refresh: o, pending: s, source: c, setSource: u }) {
	let [p, m] = a(!1), [x, w] = a(""), T = {
		environmentId: e,
		cwd: t,
		query: x,
		recent: r
	};
	return /* @__PURE__ */ C("header", {
		style: {
			display: "flex",
			alignItems: "center",
			gap: 6,
			flexWrap: "wrap"
		},
		children: [
			/* @__PURE__ */ C(f, {
				filter: null,
				autoHighlight: !0,
				open: p,
				onOpenChange: (e) => {
					m(e), e || w("");
				},
				inputValue: x,
				onInputValueChange: w,
				value: null,
				onValueChange: (e) => {
					e && (i(e), m(!1), w(""));
				},
				children: [/* @__PURE__ */ S(_, {
					"aria-label": "Choose Markdown file, " + n,
					title: n,
					render: /* @__PURE__ */ S(v, {
						size: "sm",
						style: {
							flex: "1 1 100px",
							minWidth: 0
						}
					}),
					children: /* @__PURE__ */ S("span", {
						style: {
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap"
						},
						children: n
					})
				}), /* @__PURE__ */ C(h, {
					align: "start",
					style: { width: "min(26rem, var(--available-width))" },
					children: [/* @__PURE__ */ S(g, {
						"aria-label": "Find Markdown file",
						placeholder: "Search or enter a relative Markdown path…",
						maxLength: 256
					}), p && (typeof l == "function" ? /* @__PURE__ */ S(B, { ...T }) : /* @__PURE__ */ S(V, {
						...T,
						entries: [],
						error: "Update the frontend for workspace search. You can open a relative path now."
					}))]
				})]
			}),
			/* @__PURE__ */ S(d, {
				size: "sm",
				variant: "ghost",
				disabled: s,
				"aria-label": "Refresh file",
				title: "Refresh file",
				onClick: () => o(),
				children: /* @__PURE__ */ S("svg", {
					width: "15",
					height: "15",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.8",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					"aria-hidden": "true",
					children: /* @__PURE__ */ S("path", { d: "M3 11a9 9 0 0 1 15.4-5.4L21 8m0-5v5h-5M21 13a9 9 0 0 1-15.4 5.4L3 16m0 5v-5h5" })
				})
			}),
			/* @__PURE__ */ C(b, {
				"aria-label": "Markdown view",
				value: [c ? "source" : "preview"],
				onValueChange: ([e]) => {
					e && u(e === "source");
				},
				children: [/* @__PURE__ */ S(y, {
					value: "preview",
					children: "Preview"
				}), /* @__PURE__ */ S(y, {
					value: "source",
					children: "Source"
				})]
			})
		]
	});
}
// src/MarkdownDocument.tsx
var U = D({
	markdown: {
		math: !1,
		breaks: !1,
		escapeHtml: !0,
		insights: !1,
		extensions: { inert: !0 }
	},
	components: {
		img: ({ alt: e }) => /* @__PURE__ */ S("span", { children: e || "[image]" }),
		a: ({ children: e }) => /* @__PURE__ */ S("span", { children: e })
	},
	urlTransform: () => ""
});
function W({ contents: e }) {
	let t = i(null), [o, s] = a([]), c = r(() => U.element(U.parse(E(e))), [e]);
	return n(() => {
		s(Array.from(t.current.querySelectorAll("h1,h2,h3,h4,h5,h6")));
	}, [c]), /* @__PURE__ */ C(x, { children: [o.length > 0 && /* @__PURE__ */ C("select", {
		"aria-label": "Jump to heading",
		value: "",
		style: {
			maxWidth: "100%",
			padding: 6,
			background: "var(--card)",
			border: "1px solid var(--border)",
			borderRadius: 6
		},
		onChange: (e) => o[Number(e.target.value)]?.scrollIntoView({ block: "start" }),
		children: [/* @__PURE__ */ S("option", {
			value: "",
			disabled: !0,
			children: "Jump to heading…"
		}), o.map((e, t) => /* @__PURE__ */ C("option", {
			value: t,
			children: ["\xA0\xA0".repeat(Number(e.tagName[1]) - 1), e.textContent]
		}, t))]
	}), /* @__PURE__ */ S("article", {
		ref: t,
		className: "chat-markdown text-sm leading-relaxed wrap-anywhere",
		style: {
			overflow: "auto",
			minHeight: 0
		},
		children: e ? c : "This file is empty."
	})] });
}
function G({ target: e, contents: t, editable: n }) {
	let { environmentId: r, cwd: i, relativePath: s } = e, l = M((e) => e.wordWrap), { resolvedTheme: u } = N(), [d, f] = a({
		contents: t,
		revision: 0
	});
	return t !== d.contents && f({
		contents: t,
		revision: d.revision + 1
	}), /* @__PURE__ */ S(P, {
		path: s,
		contents: t,
		wordWrap: l,
		onChange: n ? (n) => {
			n !== o(r, i, s) && (c(r, i, s, n, t), O(e, n), f({
				contents: n,
				revision: d.revision
			}));
		} : void 0
	}, u + d.revision);
}
function K({ target: n, file: r, source: i }) {
	let { environmentId: o, cwd: c, relativePath: l } = n, [u, f] = a(!1), p = t((e, t, n) => f(!!n), []);
	j(n, p);
	let m = w(s(o, c, l)), h = F(o, T), g = r.data, _ = g.truncated ? "Only part of the file was loaded." : g.readOnly ? "This file is read-only." : h ? null : "This connection cannot write files.", v = m?.saved === !1, y = r.changedOnDisk && !r.isOverwriting;
	return /* @__PURE__ */ C(x, { children: [
		(i || v || _) && /* @__PURE__ */ C("div", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: 8,
				flexWrap: "wrap"
			},
			children: [/* @__PURE__ */ S("small", {
				role: "status",
				children: v ? u || _ || y ? "Unsaved changes" : "Saving…" : _ ? "Read-only" : i ? "Autosave on" : ""
			}), v && u && !_ && !y && /* @__PURE__ */ S(d, {
				size: "xs",
				variant: "outline",
				onClick: () => O(n, m.data.contents),
				children: "Retry save"
			})]
		}),
		_ && /* @__PURE__ */ S("small", { children: _ }),
		r.changedOnDisk && /* @__PURE__ */ C("div", {
			role: "alert",
			style: {
				display: "flex",
				flexWrap: "wrap",
				gap: 8
			},
			children: [
				/* @__PURE__ */ S("span", { children: "This file changed on disk while you were editing." }),
				!_ && /* @__PURE__ */ S(d, {
					size: "xs",
					variant: "outline",
					disabled: r.isOverwriting,
					onClick: () => A(n, p),
					children: "Overwrite file"
				}),
				/* @__PURE__ */ S(d, {
					size: "xs",
					variant: "outline",
					disabled: r.isOverwriting,
					onClick: () => {
						k(n), f(!1), r.refresh();
					},
					children: "Discard my edits and reload"
				})
			]
		}),
		i ? /* @__PURE__ */ S(e, {
			fallback: /* @__PURE__ */ S("p", { children: "Opening editor…" }),
			children: /* @__PURE__ */ S(G, {
				target: n,
				contents: g.contents,
				editable: !_ && !r.isOverwriting
			})
		}) : /* @__PURE__ */ S(W, { contents: g.contents })
	] });
}
// src/Reader.tsx
function q(e, t, n) {
	function r({ environmentId: r, workspaceRoot: i, active: o }) {
		let [s, c] = a([]), [l, u] = a(!1), [d, f] = a(null), p = d ?? "README.md", m = e(r, i ?? "", p, o && !!i);
		if (!o) return null;
		if (!i) return /* @__PURE__ */ S("p", {
			role: "status",
			children: "This thread has no workspace folder."
		});
		!d && !m.isPending && (m.data || m.readError) && f(m.readError?.operation === "realpath-target" ? L : I), m.data && !m.error && !m.isPending && s[0] !== p && c([p, ...s.filter((e) => e !== p)].slice(0, 8));
		function h(e) {
			e === p ? m.refresh() : u(!1), f(e);
		}
		return /* @__PURE__ */ C("section", {
			style: {
				display: "flex",
				flexDirection: "column",
				flex: 1,
				minHeight: 0,
				minWidth: 0,
				padding: 12,
				gap: 8,
				color: "var(--foreground)"
			},
			children: [/* @__PURE__ */ S(n, {
				environmentId: r,
				cwd: i,
				path: p,
				recent: s,
				open: h,
				refresh: m.refresh,
				pending: m.isPending,
				source: l,
				setSource: u
			}), m.error ? /* @__PURE__ */ S("p", {
				role: "alert",
				children: m.error
			}) : m.data ? /* @__PURE__ */ S(t, {
				source: l,
				target: {
					environmentId: r,
					cwd: i,
					relativePath: p
				},
				file: m
			}, p) : /* @__PURE__ */ S("p", {
				role: "status",
				children: m.isPending ? "Reading…" : "File unavailable in this checkout."
			})]
		});
	}
	return {
		id: "markdown-outline",
		contribute: { surface: {
			title: "Outline",
			Component: r
		} }
	};
}
// src/entry.tsx
function J() {
	return q(u, K, H);
}


return J;
})(__host("react"),__host("~/components/files/projectFilesQueryState"),__host("~/components/ui/button"),__host("~/components/ui/combobox"),__host("~/components/ui/select"),__host("~/components/ui/toggle-group"),__host("react/jsx-runtime"),__host("@effect/atom-react"),__host("@t3tools/contracts/auth"),__host("@t3tools/shared/markdownFrontmatter"),__host("~/components/chat/markdownRenderer"),__host("~/components/files/fileSaveSessions"),__host("~/hooks/useSettings"),__host("~/hooks/useTheme"),__host("~/plugins/SourceFileBrowser"),__host("~/state/session"));
export default function activate(context) { return __t3PluginFactory(context); }
