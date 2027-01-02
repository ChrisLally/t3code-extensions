// @t3-plugin-imports {"@effect/atom-react":["useAtomValue"],"@t3tools/contracts/auth":["AuthFilesystemWriteScope"],"@t3tools/shared/markdownFrontmatter":["maskMarkdownFrontmatter"],"react":["Suspense","useCallback","useLayoutEffect","useMemo","useRef","useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/chat/markdownRenderer":["createMarkdownRenderer"],"~/components/files/fileSaveSessions":["changeFileSaveSession","dropFileDraft","saveOverChangedFile","useFileSaveSession"],"~/components/files/projectFilesQueryState":["getProjectFileContents","optimisticFileAtom","setProjectFileQueryData","useProjectFilePickerQuery","useProjectFileQuery"],"~/components/ui/button":["Button"],"~/components/ui/combobox":["Combobox","ComboboxItem","ComboboxList","ComboboxPopup","ComboboxSearchInput","ComboboxTrigger"],"~/components/ui/refresh-icon":["RefreshIcon"],"~/components/ui/select":["SelectButton"],"~/components/ui/toggle-group":["Toggle","ToggleGroup"],"~/hooks/useSettings":["useClientSettings"],"~/hooks/useTheme":["useTheme"],"~/plugins/SourceFileBrowser":["SourceCodeFile"],"~/state/session":["useEnvironmentScope"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"Suspense":e,"useCallback":t,"useLayoutEffect":n,"useMemo":r,"useRef":i,"useState":a},{"getProjectFileContents":o,"optimisticFileAtom":s,"setProjectFileQueryData":c,"useProjectFilePickerQuery":l,"useProjectFileQuery":u},{"Button":d},{"Combobox":f,"ComboboxItem":p,"ComboboxList":m,"ComboboxPopup":h,"ComboboxSearchInput":g,"ComboboxTrigger":_},{"RefreshIcon":v},{"SelectButton":y},{"Toggle":b,"ToggleGroup":x},{"Fragment":S,"jsx":C,"jsxs":w},{"useAtomValue":T},{"AuthFilesystemWriteScope":E},{"maskMarkdownFrontmatter":D},{"createMarkdownRenderer":O},{"changeFileSaveSession":k,"dropFileDraft":A,"saveOverChangedFile":j,"useFileSaveSession":M},{"useClientSettings":N},{"useTheme":P},{"SourceCodeFile":F},{"useEnvironmentScope":I}) => {

















// src/path.ts
var L = "README.md", R = "docs/README.md";
function z(e) {
	let t = e.trim().replaceAll("\\", "/").replace(/^\.\//, "");
	return /[:\x00-\x1f]/.test(t) || t.split("/").some((e) => !e || e === "." || e === "..") || !/\.(md|markdown)$/i.test(t) ? null : t;
}
function B(e, t, n) {
	let r = e.trim().toLowerCase(), i = z(e), a = /* @__PURE__ */ new Set();
	i && a.add(i);
	for (let e of [
		...t,
		L,
		R
	]) e.toLowerCase().includes(r) && a.add(e);
	for (let e of n) {
		let t = z(e.path);
		t && t === e.path && a.add(t);
	}
	return [...a];
}
// src/Header.tsx
function V(e) {
	let t = e.query.trim(), n = l(e.environmentId, e.cwd, t, 200), r = n.isPending || !n.error && n.matchedQuery !== t;
	return /* @__PURE__ */ C(H, {
		...e,
		pending: r,
		error: n.error,
		entries: r || n.error ? [] : n.entries
	});
}
function H({ recent: e, query: t, entries: n, pending: r, error: i }) {
	let a = B(t, e, n);
	return /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C(m, {
		scrollAreaClassName: "max-h-64",
		children: a.map((r) => /* @__PURE__ */ w(p, {
			value: r,
			children: [/* @__PURE__ */ C("span", {
				style: { overflowWrap: "anywhere" },
				children: r
			}), /* @__PURE__ */ C("small", {
				style: {
					marginInlineStart: "auto",
					opacity: .65
				},
				children: e.includes(r) ? "Recent" : n.some((e) => e.path === r) ? "" : z(t) === r ? "Open path" : "Suggested"
			})]
		}, r))
	}), (i || r || !a.length) && /* @__PURE__ */ C("small", {
		role: "status",
		style: {
			display: "block",
			padding: "6px 12px"
		},
		children: i || (r ? "Searching…" : "No matches. Enter a relative .md or .markdown path.")
	})] });
}
function U({ environmentId: e, cwd: t, path: n, recent: r, open: i, refresh: o, pending: s, source: c, setSource: u }) {
	let [p, m] = a(!1), [S, T] = a(""), E = {
		environmentId: e,
		cwd: t,
		query: S,
		recent: r
	};
	return /* @__PURE__ */ w("header", {
		style: {
			display: "flex",
			alignItems: "center",
			gap: 6,
			flexWrap: "wrap"
		},
		children: [
			/* @__PURE__ */ w(f, {
				filter: null,
				autoHighlight: !0,
				open: p,
				onOpenChange: (e) => {
					m(e), e || T("");
				},
				inputValue: S,
				onInputValueChange: T,
				value: null,
				onValueChange: (e) => {
					e && (i(e), m(!1), T(""));
				},
				children: [/* @__PURE__ */ C(_, {
					"aria-label": "Choose Markdown file, " + n,
					title: n,
					render: /* @__PURE__ */ C(y, {
						size: "sm",
						style: {
							flex: "1 1 100px",
							minWidth: 0
						}
					}),
					children: /* @__PURE__ */ C("span", {
						style: {
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap"
						},
						children: n
					})
				}), /* @__PURE__ */ w(h, {
					align: "start",
					style: { width: "min(26rem, var(--available-width))" },
					children: [/* @__PURE__ */ C(g, {
						"aria-label": "Find Markdown file",
						placeholder: "Search or enter a relative Markdown path…",
						maxLength: 256
					}), p && (typeof l == "function" ? /* @__PURE__ */ C(V, { ...E }) : /* @__PURE__ */ C(H, {
						...E,
						entries: [],
						error: "Update the frontend for workspace search. You can open a relative path now."
					}))]
				})]
			}),
			/* @__PURE__ */ C(d, {
				size: "sm",
				variant: "ghost",
				disabled: s,
				"aria-label": "Refresh file",
				title: "Refresh file",
				onClick: () => o(),
				children: /* @__PURE__ */ C(v, {
					refreshing: s,
					size: "sm"
				})
			}),
			/* @__PURE__ */ w(x, {
				"aria-label": "Markdown view",
				value: [c ? "source" : "preview"],
				onValueChange: ([e]) => {
					e && u(e === "source");
				},
				children: [/* @__PURE__ */ C(b, {
					value: "preview",
					children: "Preview"
				}), /* @__PURE__ */ C(b, {
					value: "source",
					title: "Changes to writable files autosave in this checkout",
					"aria-description": "Changes to writable files autosave in this checkout",
					children: "Source"
				})]
			})
		]
	});
}
// src/outline.ts
function W(e) {
	let t = [];
	return e.map((e) => {
		for (; t.length && t.at(-1) >= e;) t.pop();
		return t.push(e), t.length - 1;
	});
}
function G(e, t, n) {
	let r = 0, i = e;
	for (; r < i;) {
		let e = r + i >>> 1;
		t(e) <= n ? r = e + 1 : i = e;
	}
	return Math.max(0, r - 1);
}
// src/OutlinePreview.tsx
function K({ children: e }) {
	let t = i(null), r = i(null), o = i(null), [s, c] = a([]), [l, u] = a(0), [d, f] = a(!1), [p, m] = a(!1), [h, g] = a(!1), _ = d ? h : !p;
	n(() => {
		let e = Array.from(t.current.querySelectorAll("h1,h2,h3,h4,h5,h6")), n = W(e.map((e) => Number(e.tagName[1])));
		c(e.map((e, t) => ({
			element: e,
			depth: n[t]
		})));
	}, [e]), n(() => {
		let e = t.current.parentElement, n = new ResizeObserver(() => {
			let t = e.clientWidth < 540;
			f(t), t || g(!1);
		});
		return n.observe(e), () => n.disconnect();
	}, []), n(() => {
		if (!s.length) return;
		let e = t.current, n = () => {
			let t = e.getBoundingClientRect().top + 20;
			u(G(s.length, (e) => s[e].element.getBoundingClientRect().top, t));
		};
		n();
		let r = e.firstElementChild, i = new ResizeObserver(() => {
			let t = s[s.length - 1].element, i = r.getBoundingClientRect().bottom - t.getBoundingClientRect().top;
			r.style.marginBottom = Math.max(0, e.clientHeight - i - 12) + "px", n();
		});
		return i.observe(e), i.observe(r), e.addEventListener("scroll", n), () => {
			r.style.marginBottom = "", e.removeEventListener("scroll", n), i.disconnect();
		};
	}, [s]), n(() => {
		let e = r.current, t = e?.querySelector("[aria-current=\"location\"]");
		if (!e || !t) return;
		let n = t.offsetTop, i = n + t.offsetHeight;
		n < e.scrollTop ? e.scrollTop = n : i > e.scrollTop + e.clientHeight && (e.scrollTop = i - e.clientHeight);
	}, [
		l,
		_,
		s
	]);
	function v() {
		g(!1), o.current?.focus();
	}
	return /* @__PURE__ */ w("div", {
		style: {
			position: "relative",
			display: "flex",
			flex: 1,
			minHeight: 0
		},
		onKeyDown: (e) => {
			e.key === "Escape" && h && (e.stopPropagation(), v());
		},
		children: [s.length > 0 && /* @__PURE__ */ w(S, { children: [h && /* @__PURE__ */ C("div", {
			"aria-hidden": "true",
			onClick: v,
			style: {
				position: "absolute",
				inset: 0,
				background: "rgb(0 0 0 / 25%)",
				zIndex: 1
			}
		}), /* @__PURE__ */ w("aside", {
			style: {
				display: "flex",
				flexDirection: "column",
				flexShrink: 0,
				width: _ ? d ? "min(250px, 85%)" : "clamp(160px, 29%, 240px)" : 34,
				...h ? {
					position: "absolute",
					inset: "0 auto 0 0",
					zIndex: 2
				} : {},
				background: _ ? "var(--sidebar, var(--background))" : void 0,
				borderRight: "1px solid var(--border)"
			},
			children: [/* @__PURE__ */ w("button", {
				type: "button",
				ref: o,
				"aria-expanded": _,
				"aria-label": _ ? "Hide outline" : "Show outline",
				title: _ ? "Hide outline" : "Show outline",
				onClick: () => d ? g(!h) : m(!p),
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: _ ? "space-between" : "center",
					border: 0,
					background: "transparent",
					color: "inherit",
					padding: _ ? "12px 12px 10px" : "12px 0",
					fontSize: 13,
					fontWeight: 600,
					cursor: "pointer"
				},
				children: [_ && "On this page", /* @__PURE__ */ w("svg", {
					"aria-hidden": "true",
					width: "16",
					height: "16",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.7",
					children: [/* @__PURE__ */ C("rect", {
						x: "3",
						y: "4",
						width: "18",
						height: "16",
						rx: "3"
					}), /* @__PURE__ */ C("path", { d: "M10 4v16" })]
				})]
			}), _ && /* @__PURE__ */ C("nav", {
				ref: r,
				"aria-label": "On this page",
				style: {
					position: "relative",
					overflow: "auto",
					padding: "0 5px 8px"
				},
				children: s.map(({ element: e, depth: n }, r) => /* @__PURE__ */ C("button", {
					type: "button",
					"aria-current": r === l ? "location" : void 0,
					className: "hover:bg-accent",
					style: {
						display: "block",
						width: "100%",
						textAlign: "left",
						fontSize: 13,
						lineHeight: 1.4,
						padding: "6px 7px",
						paddingLeft: 7 + n * 12,
						borderRadius: 6,
						cursor: "pointer",
						overflowWrap: "anywhere",
						color: r === l ? "var(--foreground)" : "var(--muted-foreground)",
						border: 0,
						backgroundColor: r === l ? "var(--sidebar-row-active, var(--accent-surface, var(--accent)))" : "transparent"
					},
					onClick: () => {
						let n = t.current;
						n.scrollTop += e.getBoundingClientRect().top - n.getBoundingClientRect().top - 12, h && v();
					},
					children: e.textContent?.trim() || "Untitled section"
				}, r))
			})]
		})] }), /* @__PURE__ */ C("article", {
			ref: t,
			style: {
				flex: 1,
				minWidth: 0,
				overflow: "auto"
			},
			children: /* @__PURE__ */ C("div", {
				className: "chat-markdown text-sm leading-relaxed wrap-anywhere",
				style: { padding: "12px 12px 16px 16px" },
				children: e
			})
		})]
	});
}
// src/MarkdownDocument.tsx
var q = O({
	markdown: {
		math: !1,
		breaks: !1,
		escapeHtml: !0,
		insights: !1,
		extensions: { inert: !0 }
	},
	components: {
		img: ({ alt: e }) => /* @__PURE__ */ C("span", { children: e || "[image]" }),
		a: ({ children: e }) => /* @__PURE__ */ C("span", { children: e })
	},
	urlTransform: () => ""
});
function J({ contents: e }) {
	let t = r(() => q.element(q.parse(D(e))), [e]);
	return /* @__PURE__ */ C(K, { children: e ? t : "This file is empty." });
}
function Y({ target: e, contents: t, editable: n }) {
	let { environmentId: r, cwd: i, relativePath: s } = e, l = N((e) => e.wordWrap), { resolvedTheme: u } = P(), [d, f] = a({
		contents: t,
		revision: 0
	});
	return t !== d.contents && f({
		contents: t,
		revision: d.revision + 1
	}), /* @__PURE__ */ C(F, {
		path: s,
		contents: t,
		wordWrap: l,
		onChange: n ? (n) => {
			n !== o(r, i, s) && (c(r, i, s, n, t), k(e, n), f({
				contents: n,
				revision: d.revision
			}));
		} : void 0
	}, u + d.revision);
}
function X({ target: n, file: r, source: i }) {
	let { environmentId: o, cwd: c, relativePath: l } = n, [u, f] = a(!1), p = t((e, t, n) => f(!!n), []);
	M(n, p);
	let m = T(s(o, c, l)), h = I(o, E), g = r.data, _ = g.truncated ? "Only part of the file was loaded." : g.readOnly ? "This file is read-only." : h ? null : "This connection cannot write files.", v = m?.saved === !1, y = r.changedOnDisk && !r.isOverwriting, b = {
		display: "flex",
		alignItems: "center",
		flexShrink: 0,
		flexWrap: "wrap",
		gap: 8,
		padding: "6px 12px",
		borderBottom: "1px solid var(--border)",
		fontSize: 12,
		color: "var(--muted-foreground)"
	};
	return /* @__PURE__ */ w(S, { children: [
		(v || _) && /* @__PURE__ */ w("div", {
			style: b,
			children: [
				/* @__PURE__ */ C("span", {
					role: "status",
					children: v ? u || _ || y ? "Unsaved changes" : "Saving…" : _ ? `Read-only — ${_}` : ""
				}),
				v && _ && /* @__PURE__ */ C("span", { children: _ }),
				v && u && !_ && !y && /* @__PURE__ */ C(d, {
					size: "xs",
					variant: "outline",
					onClick: () => k(n, m.data.contents),
					children: "Retry save"
				})
			]
		}),
		r.changedOnDisk && /* @__PURE__ */ w("div", {
			role: "alert",
			style: b,
			children: [
				/* @__PURE__ */ C("span", { children: "This file changed on disk while you were editing." }),
				!_ && /* @__PURE__ */ C(d, {
					size: "xs",
					variant: "outline",
					disabled: r.isOverwriting,
					onClick: () => j(n, p),
					children: "Overwrite file"
				}),
				/* @__PURE__ */ C(d, {
					size: "xs",
					variant: "outline",
					disabled: r.isOverwriting,
					onClick: () => {
						A(n), f(!1), r.refresh();
					},
					children: "Discard my edits and reload"
				})
			]
		}),
		i ? /* @__PURE__ */ C(e, {
			fallback: /* @__PURE__ */ C("p", {
				style: { padding: 12 },
				children: "Opening editor…"
			}),
			children: /* @__PURE__ */ C(Y, {
				target: n,
				contents: g.contents,
				editable: !_ && !r.isOverwriting
			})
		}) : /* @__PURE__ */ C(J, { contents: g.contents })
	] });
}
// src/Reader.tsx
function Z(e) {
	if (!e) return;
	function t(e) {
		let t = e.composedPath()[0];
		e.key === "Escape" && e.defaultPrevented && t instanceof Element && t.closest("[data-search-panel]") && e.stopPropagation();
	}
	return e.addEventListener("keydown", t), () => e.removeEventListener("keydown", t);
}
function Q(e, t, n) {
	function r({ chat: r, active: i, place: o }) {
		if (!r) throw Error("Outline requires a chat.");
		let { environmentId: s, workspaceRoot: c } = r, [l, u] = a([]), [d, f] = a(!1), [p, m] = a(null), h = p ?? "README.md", g = e(s, c ?? "", h, i && !!c);
		if (!i) return null;
		if (!c) return /* @__PURE__ */ C("p", {
			role: "status",
			style: { padding: 12 },
			children: "This thread has no workspace folder."
		});
		!p && !g.isPending && (g.data || g.readError) && m(g.readError?.operation === "realpath-target" ? R : L), g.data && !g.error && !g.isPending && l[0] !== h && u([h, ...l.filter((e) => e !== h)].slice(0, 8));
		function _(e) {
			e === h ? g.refresh() : f(!1), m(e);
		}
		return /* @__PURE__ */ w("section", {
			ref: o === "dialog" ? Z : void 0,
			style: {
				display: "flex",
				flexDirection: "column",
				...o === "dialog" ? {
					height: "min(70dvh, calc(100dvh - 9rem))",
					flexShrink: 0
				} : {
					flex: 1,
					minHeight: 0
				},
				minWidth: 0,
				color: "var(--foreground)"
			},
			children: [/* @__PURE__ */ C("div", {
				style: {
					flexShrink: 0,
					padding: "8px 12px",
					borderBottom: "1px solid var(--border)"
				},
				children: /* @__PURE__ */ C(n, {
					environmentId: s,
					cwd: c,
					path: h,
					recent: l,
					open: _,
					refresh: g.refresh,
					pending: g.isPending,
					source: d,
					setSource: f
				})
			}), g.error ? /* @__PURE__ */ C("p", {
				role: "alert",
				style: { padding: 12 },
				children: g.error
			}) : g.data ? /* @__PURE__ */ C(t, {
				source: d,
				target: {
					environmentId: s,
					cwd: c,
					relativePath: h
				},
				file: g
			}, h) : /* @__PURE__ */ C("p", {
				role: "status",
				style: { padding: 12 },
				children: g.isPending ? "Reading…" : "File unavailable in this checkout."
			})]
		});
	}
	return {
		id: "markdown-outline",
		contribute: { views: [{
			id: "main",
			places: ["panel", "dialog"],
			needsChat: !0,
			title: "Outline",
			Component: r
		}] }
	};
}
// src/entry.tsx
function $() {
	return Q(u, X, U);
}


return $;
})(__host("react"),__host("~/components/files/projectFilesQueryState"),__host("~/components/ui/button"),__host("~/components/ui/combobox"),__host("~/components/ui/refresh-icon"),__host("~/components/ui/select"),__host("~/components/ui/toggle-group"),__host("react/jsx-runtime"),__host("@effect/atom-react"),__host("@t3tools/contracts/auth"),__host("@t3tools/shared/markdownFrontmatter"),__host("~/components/chat/markdownRenderer"),__host("~/components/files/fileSaveSessions"),__host("~/hooks/useSettings"),__host("~/hooks/useTheme"),__host("~/plugins/SourceFileBrowser"),__host("~/state/session"));
export default function activate(context) { return __t3PluginFactory(context); }
