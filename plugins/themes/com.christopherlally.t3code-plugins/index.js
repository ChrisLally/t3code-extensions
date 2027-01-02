// @t3-plugin-imports {"react":["useEffect","useEffectEvent","useLayoutEffect","useRef","useState","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/settings/themeEditorStore":["useThemeEditorStore"],"~/components/ui/dialog":["Dialog","DialogHeader","DialogPanel","DialogPopup","DialogTitle"],"~/components/ui/toast":["toastManager"],"~/hooks/useTheme":["refreshTheme","useTheme"],"~/themePalette":["applyThemeColorPreview","getCustomThemes","getThemeColorsForMode","getThemeModes","installCustomTheme","parseThemeFile","subscribeToCustomThemes"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useEffect":e,"useEffectEvent":t,"useLayoutEffect":n,"useRef":r,"useState":i,"useSyncExternalStore":a},{"useThemeEditorStore":o},{"Dialog":s,"DialogHeader":c,"DialogPanel":l,"DialogPopup":u,"DialogTitle":d},{"toastManager":f},{"refreshTheme":p,"useTheme":m},{"applyThemeColorPreview":h,"getCustomThemes":g,"getThemeColorsForMode":_,"getThemeModes":v,"installCustomTheme":y,"parseThemeFile":b,"subscribeToCustomThemes":x},{"Fragment":S,"jsx":C,"jsxs":w}) => {







// src/themes.ts
var T = "https://raw.githubusercontent.com/ChrisLally/t3code-plugin-catalog/main/themes/themes.json", E = ({ id: e }) => `https://t3themes.com/themes/${e}/`, D = (e, t) => `https://t3themes.com/shots/${e.id}-${k(e.modes, t)}.png`, O = ({ id: e, commit: t }) => `https://raw.githubusercontent.com/SunkenInTime/t3-themes/${t}/themes/${e}.json`;
function k(e, t) {
	return e.includes(t) ? t : e[0];
}
async function A(e, t, n) {
	let r;
	try {
		r = await n(e, {
			signal: AbortSignal.any([t, AbortSignal.timeout(2e4)]),
			credentials: "omit",
			referrerPolicy: "no-referrer"
		});
	} catch (e) {
		throw t.throwIfAborted(), Error("Could not reach GitHub. Check your connection.", { cause: e });
	}
	if (!r.ok) throw Error(`GitHub returned an error (${r.status}).`);
	return r.json();
}
function j(e) {
	if (!e || typeof e != "object") return !1;
	let t = e, n = (e, t) => typeof e == "string" && t.test(e);
	return n(t.id, /^[a-z0-9][a-z0-9-]*$/) && n(t.commit, /^[0-9a-f]{40}$/) && n(t.author, /^[a-zA-Z0-9-]+$/) && typeof t.name == "string" && (t.description === void 0 || typeof t.description == "string") && typeof t.css == "boolean" && Array.isArray(t.modes) && t.modes.length > 0 && t.modes.every((e) => e === "light" || e === "dark");
}
async function M(e, t = fetch) {
	let n = (await A(T, e, t))?.themes;
	if (!Array.isArray(n) || !n.every(j)) throw Error("The theme list has an unexpected format. Check for a Themes plugin update.");
	return n;
}
async function N(e, t, n, r = fetch) {
	let i = t(await A(O(e), n, r));
	if (i.id !== e.id) throw Error(`The file for ${e.name} contains a different theme.`);
	return i;
}
function P(e, t, n) {
	let r = t.toLowerCase().split(/\s+/).filter(Boolean);
	return e.filter(({ name: e, author: t, modes: i }) => (n === "all" || i.includes(n)) && r.every((n) => (e + " " + t).toLowerCase().includes(n)));
}
function F({ id: e, label: t }, n, { setTheme: r, setThemeHalf: i }) {
	let [a] = n;
	if (!(n.length === 1 ? i(a, e) : r(e))) throw Error(`${t} is saved, but T3 could not select it. Choose it in Settings → Appearance.`);
	return n.length === 1 ? `It’s now your ${a} theme.` : "It’s now active.";
}
// src/Gallery.tsx
var I = 12, L = {
	query: "",
	mode: "all",
	shown: I
}, R = "\n.themes-gallery { display:flex; flex:1; flex-direction:column; gap:12px; min-width:0; min-height:0; color:var(--foreground); font-size:14px; }\n.themes-bar { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }\n.themes-bar input { flex:1; min-width:180px; padding:6px 10px; border:1px solid var(--input); border-radius:8px; background:var(--background); color:inherit; }\n.themes-gallery button { padding:5px 10px; border:1px solid var(--border); border-radius:8px; background:transparent; color:inherit; font-size:13px; cursor:pointer; }\n.themes-gallery button:hover:not(:disabled) { background:var(--muted); }\n.themes-gallery button[aria-pressed=true] { background:var(--secondary); color:var(--secondary-foreground); border-color:var(--ring); }\n.themes-gallery button:disabled { opacity:.6; cursor:default; }\n.themes-gallery button.themes-try { border-color:transparent; background:var(--primary); color:var(--primary-foreground); }\n.themes-gallery button.themes-try:hover:not(:disabled) { background:var(--primary); opacity:.9; }\n.themes-gallery :is(button,input,a):focus-visible { outline:2px solid var(--ring); outline-offset:2px; }\n.themes-quiet { color:var(--muted-foreground); font-size:12px; }\n.themes-scroll { flex:1; min-height:0; overflow-y:auto; padding:2px; }\n.themes-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr)); gap:16px; margin:0; padding:0; list-style:none; }\n.themes-card { display:flex; flex-direction:column; overflow:hidden; border:1px solid var(--border); border-radius:12px; background:var(--card); color:var(--card-foreground); }\n.themes-shot { display:grid; place-items:center; aspect-ratio:16/10; background:var(--muted); }\n.themes-shot img { width:100%; height:100%; object-fit:cover; }\n.themes-info { display:flex; flex:1; flex-direction:column; gap:6px; padding:10px 12px 12px; }\n.themes-info h3 { margin:0; font-weight:600; overflow-wrap:anywhere; }\n.themes-about { display:-webkit-box; margin:0; overflow:hidden; -webkit-box-orient:vertical; -webkit-line-clamp:2; }\n.themes-actions { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:auto; padding-top:4px; }\n.themes-gallery a { text-decoration:underline; text-underline-offset:2px; }\n.themes-tag { padding:1px 6px; border:1px solid var(--border); border-radius:6px; }\n.themes-message { display:grid; flex:1; place-content:center; justify-items:center; gap:10px; text-align:center; }\n.themes-more { display:flex; justify-content:center; padding:16px; }\n";
function z({ entry: e, mode: t }) {
	let [n, r] = i(!1);
	return /* @__PURE__ */ C("div", {
		className: "themes-shot",
		children: n ? /* @__PURE__ */ C("span", {
			className: "themes-quiet",
			children: "No screenshot available"
		}) : /* @__PURE__ */ C("img", {
			src: D(e, t),
			alt: `T3 Code using ${e.name}`,
			loading: "lazy",
			decoding: "async",
			referrerPolicy: "no-referrer",
			onError: () => r(!0)
		})
	});
}
var B = (e) => e instanceof Error ? e.message : String(e);
function V({ load: t, mode: n, saved: a, trying: o, blocked: s, onTry: c, onUse: l }) {
	let [u, d] = i(), [f, p] = i(""), [m, h] = i(""), [g, _] = i(0), [v, y] = i(L), [b, x] = i(""), T = r(null), D = r(null);
	e(() => {
		let e = new AbortController();
		return T.current = e, () => e.abort();
	}, []), e(() => {
		let e = new AbortController();
		return t(e.signal).then(d, (t) => {
			e.signal.aborted || p(B(t));
		}), () => e.abort();
	}, [t, g]), e(() => {
		L = v;
	}, [v]), e(() => {
		u && L.id && D.current?.querySelector(`[data-theme="${L.id}"]`)?.scrollIntoView({ block: "center" });
	}, [u]);
	let O = async (e) => {
		let { signal: t } = T.current;
		h(""), L = {
			...v,
			id: e.id
		};
		try {
			if (a.has(e.id)) return l(e);
			x(e.id), await c(e, t);
		} catch (t) {
			t instanceof Error && t.name === "AbortError" || h(`${e.name}: ${B(t)}`);
		}
		x("");
	}, k = u && P(u, v.query, v.mode);
	return /* @__PURE__ */ w("div", {
		className: "themes-gallery",
		children: [/* @__PURE__ */ C("style", { children: R }), k ? /* @__PURE__ */ w(S, { children: [
			/* @__PURE__ */ w("div", {
				className: "themes-bar",
				children: [/* @__PURE__ */ C("input", {
					type: "search",
					"aria-label": "Search themes by name or author",
					placeholder: "Search by name or author",
					value: v.query,
					onChange: (e) => y({
						...v,
						query: e.target.value,
						shown: I
					})
				}), /* @__PURE__ */ C("div", {
					role: "group",
					"aria-label": "Show themes for",
					className: "themes-bar",
					children: [
						"all",
						"light",
						"dark"
					].map((e) => /* @__PURE__ */ C("button", {
						type: "button",
						"aria-pressed": v.mode === e,
						onClick: () => y({
							...v,
							mode: e,
							shown: I
						}),
						children: {
							all: "All",
							light: "Light",
							dark: "Dark"
						}[e]
					}, e))
				})]
			}),
			/* @__PURE__ */ w("div", {
				role: "status",
				className: "themes-quiet",
				children: [k.length === 1 ? "1 theme" : `${k.length} themes`, ", newest first"]
			}),
			(s || m) && /* @__PURE__ */ C("div", {
				role: "alert",
				children: s || m
			}),
			/* @__PURE__ */ w("div", {
				className: "themes-scroll",
				children: [
					!k.length && /* @__PURE__ */ C("p", { children: "No themes match. Try another search or choose All." }),
					/* @__PURE__ */ C("ul", {
						className: "themes-grid",
						ref: D,
						children: k.slice(0, v.shown).map((e) => /* @__PURE__ */ w("li", {
							className: "themes-card",
							"data-theme": e.id,
							children: [/* @__PURE__ */ C(z, {
								entry: e,
								mode: n
							}, n), /* @__PURE__ */ w("div", {
								className: "themes-info",
								children: [
									/* @__PURE__ */ C("h3", { children: e.name }),
									/* @__PURE__ */ w("div", {
										className: "themes-quiet themes-bar",
										children: [
											"by ",
											e.author,
											e.modes.length === 1 && /* @__PURE__ */ C("span", {
												className: "themes-tag",
												children: e.modes[0] === "light" ? "Light only" : "Dark only"
											}),
											e.css && /* @__PURE__ */ C("span", {
												className: "themes-tag",
												children: "Changes layout"
											}),
											a.has(e.id) && /* @__PURE__ */ C("span", {
												className: "themes-tag",
												children: "Added"
											})
										]
									}),
									e.description && /* @__PURE__ */ C("p", {
										className: "themes-quiet themes-about",
										children: e.description
									}),
									/* @__PURE__ */ w("div", {
										className: "themes-actions",
										children: [/* @__PURE__ */ C("a", {
											className: "themes-quiet",
											href: E(e),
											target: "_blank",
											rel: "noreferrer",
											children: "View on T3 Themes"
										}), /* @__PURE__ */ C("button", {
											type: "button",
											className: "themes-try",
											"aria-label": `${o === e.id ? "Trying" : a.has(e.id) ? "Use" : "Try"} ${e.name}`,
											disabled: !!b || !!s || o === e.id,
											onClick: () => void O(e),
											children: o === e.id ? "Trying" : b === e.id ? "Loading…" : a.has(e.id) ? "Use it" : "Try it"
										})]
									})
								]
							})]
						}, e.id))
					}),
					k.length > v.shown && /* @__PURE__ */ C("div", {
						className: "themes-more",
						children: /* @__PURE__ */ C("button", {
							type: "button",
							onClick: () => y({
								...v,
								shown: v.shown + I
							}),
							children: "Show more"
						})
					})
				]
			})
		] }) : f ? /* @__PURE__ */ w("div", {
			className: "themes-message",
			role: "alert",
			children: [
				/* @__PURE__ */ C("strong", { children: "Couldn’t load themes" }),
				/* @__PURE__ */ C("span", { children: f }),
				/* @__PURE__ */ C("button", {
					type: "button",
					onClick: () => {
						p(""), _(g + 1);
					},
					children: "Try again"
				})
			]
		}) : /* @__PURE__ */ C("div", {
			className: "themes-message",
			role: "status",
			children: "Loading themes…"
		})]
	});
}
// src/trialBar.ts
var H = "\n.bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:8px; max-width:calc(100vw - 32px); box-sizing:border-box; padding:8px 8px 8px 14px; border:1px solid #52525b; border-radius:12px; background:#18181b; color:#fafafa; box-shadow:0 8px 30px #0008; font:13px/1.4 system-ui,sans-serif; }\n.note { color:#d4d4d8; }\nbutton { padding:5px 11px; border:1px solid #71717a; border-radius:8px; background:transparent; color:inherit; font:inherit; cursor:pointer; }\nbutton:hover { background:#3f3f46; }\nbutton.keep { border-color:#fafafa; background:#fafafa; color:#18181b; }\nbutton.keep:hover { background:#e4e4e7; }\nbutton:focus-visible { outline:2px solid #93c5fd; outline-offset:2px; }\n";
function U(e, t, n, r = window) {
	let i = document.createElement("div"), a = {
		all: "initial",
		direction: "ltr",
		"unicode-bidi": "isolate",
		display: "block",
		top: "60px",
		left: "50%",
		"z-index": "2147483647",
		"-webkit-app-region": "no-drag"
	}, o = (e) => {
		for (let [t, n] of Object.entries(e)) i.style.setProperty(t, n, "important");
	};
	o(a);
	let s = i.attachShadow({ mode: "open" }), c = document.createElement("style");
	c.textContent = H;
	let l = document.createElement("div");
	l.className = "bar", l.setAttribute("role", "region"), l.setAttribute("aria-label", "Theme trial");
	let u = document.createElement("span");
	u.setAttribute("role", "status"), u.append("Trying ", Object.assign(document.createElement("strong"), { textContent: e })), t && u.append(Object.assign(document.createElement("span"), {
		className: "note",
		textContent: " · " + t
	}));
	let d = (e, t, n = "") => Object.assign(document.createElement("button"), {
		type: "button",
		textContent: e,
		onclick: t,
		className: n
	});
	l.append(u, d("Keep", n.keep, "keep"), d("Undo (Esc)", n.undo)), n.back && l.append(d("Back to themes", n.back)), s.append(c, l);
	let { body: f } = r.document, p = () => {
		let e = f.querySelector("[data-slot=\"sheet-popup\"][data-open]"), t = e ?? f;
		i.parentElement !== t && (o(e ? {
			position: "static",
			transform: "none",
			flex: "none",
			margin: "8px"
		} : {
			position: "fixed",
			transform: "translateX(-50%)",
			margin: "0"
		}), i.popover = e ? null : "manual", t.append(i), e || i.showPopover());
	};
	p();
	let m = new MutationObserver(p);
	m.observe(f, {
		subtree: !0,
		childList: !0,
		attributeFilter: ["data-open"]
	});
	let h = (e) => {
		if (e.key !== "Escape" || e.isComposing || e.keyCode === 229) return;
		let t = e.target?.closest?.("[role=\"dialog\"],[role=\"alertdialog\"],[role=\"menu\"],[role=\"listbox\"],[role=\"combobox\"][aria-expanded=\"true\"]");
		t && t !== i.parentElement || (e.preventDefault(), e.stopImmediatePropagation(), n.undo());
	};
	return r.addEventListener("keydown", h, !0), () => {
		m.disconnect(), r.removeEventListener("keydown", h, !0), i.remove();
	};
}
// src/entry.tsx
var W = {}, G, K = /* @__PURE__ */ new Set();
function q(e) {
	G?.abort(), W = e;
	for (let e of K) e();
}
function J(e) {
	return K.add(e), () => K.delete(e);
}
function Y(e = {}) {
	q(e), p();
}
function X(e, t) {
	f.add({
		type: "error",
		title: e,
		description: t instanceof Error ? t.message : String(t)
	});
}
function Z({ close: e }) {
	let t = r(null), { trial: n } = a(J, () => W), { resolvedTheme: i, setTheme: s, setThemeHalf: c } = m(), l = a(x, g), u = o((e) => e.session !== null);
	return /* @__PURE__ */ C("div", {
		ref: t,
		style: {
			display: "flex",
			flex: 1,
			minHeight: 0,
			padding: e ? 0 : "12px 12px 0"
		},
		children: /* @__PURE__ */ C(V, {
			load: M,
			mode: i,
			saved: new Set(l.map(({ id: e }) => e)),
			trying: n?.theme.id,
			blocked: u ? "Close T3’s theme editor to try a theme." : void 0,
			onTry: async (n, r) => {
				G?.abort(), G = new AbortController();
				let i = AbortSignal.any([r, G.signal]), a = await N(n, b, i);
				i.throwIfAborted(), q({ trial: {
					theme: a,
					place: e ? "dialog" : "panel",
					view: t.current.ownerDocument.defaultView
				} }), e?.();
			},
			onUse: (t) => {
				let n = l.find(({ id: e }) => e === t.id), r = F(n, v(n), {
					setTheme: s,
					setThemeHalf: c
				});
				f.add({
					type: "success",
					title: `Using ${n.label}`,
					description: r
				}), Y(), e?.();
			}
		})
	});
}
function Q() {
	let { trial: r, reopened: i } = a(J, () => W), { theme: p, themeHalves: g, appearanceMode: b, resolvedTheme: x, setTheme: S, setThemeHalf: T } = m(), E = o((e) => e.session !== null), D = t((e) => {
		if (r === e) {
			try {
				y(r.theme);
				let e = F(r.theme, v(r.theme), {
					setTheme: S,
					setThemeHalf: T
				});
				f.add({
					type: "success",
					title: `${r.theme.label} added`,
					description: e
				});
			} catch (e) {
				X(`Couldn’t keep ${r.theme.label}`, e);
			}
			Y();
		}
	}), O = r?.theme;
	n(() => {
		if (!O) return;
		let e = k(v(O), x);
		h(_(O, e), e, O.syntax, O.css);
	}, [O, x]), e(() => {
		if (!r) return;
		let { theme: e, place: t, view: n } = r, i = v(e), a = U(e.label, i.length === 1 ? `${i[0]} theme only` : void 0, {
			keep: () => D(r),
			undo: () => Y(),
			back: t === "dialog" ? () => Y({ reopened: !0 }) : void 0
		}, n), o = () => q({ trial: {
			...r,
			view: window
		} });
		return n !== window && n.addEventListener("pagehide", o), () => {
			n.removeEventListener("pagehide", o), a();
		};
	}, [r]), n(() => {
		E && (W.trial ? Y() : G?.abort());
	}, [E]);
	let A = JSON.stringify([
		p,
		g,
		b
	]);
	e(() => () => {
		W.trial ? Y() : q({});
	}, [A]);
	let j = () => q({});
	return i ? /* @__PURE__ */ C(s, {
		open: !0,
		onOpenChange: (e) => !e && j(),
		children: /* @__PURE__ */ w(u, {
			style: {
				width: "90vw",
				maxWidth: "56rem"
			},
			children: [/* @__PURE__ */ C(c, { children: /* @__PURE__ */ C(d, { children: "Themes" }) }), /* @__PURE__ */ C(l, {
				style: {
					display: "flex",
					flexDirection: "column",
					height: "70dvh",
					minHeight: 0
				},
				children: /* @__PURE__ */ C(Z, { close: () => W.reopened && j() })
			})]
		})
	}) : null;
}
function $(e) {
	return e.place === "dialog" ? /* @__PURE__ */ C(Z, { close: e.close }) : /* @__PURE__ */ C(Z, {});
}
function ee({ className: e }) {
	return /* @__PURE__ */ w("svg", {
		"aria-hidden": !0,
		className: e,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children: [
			/* @__PURE__ */ C("path", { d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" }),
			/* @__PURE__ */ C("circle", {
				cx: "13.5",
				cy: "6.5",
				r: ".5"
			}),
			/* @__PURE__ */ C("circle", {
				cx: "17.5",
				cy: "10.5",
				r: ".5"
			}),
			/* @__PURE__ */ C("circle", {
				cx: "6.5",
				cy: "12.5",
				r: ".5"
			}),
			/* @__PURE__ */ C("circle", {
				cx: "8.5",
				cy: "7.5",
				r: ".5"
			})
		]
	});
}
function te() {
	return {
		id: "themes",
		Runtime: Q,
		contribute: { views: [{
			id: "gallery",
			title: "Themes",
			icon: ee,
			Component: $,
			places: ["panel", "dialog"],
			needsChat: !1,
			defaults: {
				sidebar: !0,
				sidebarOpens: "dialog"
			},
			dialogSize: "wide"
		}] }
	};
}


return te;
})(__host("react"),__host("~/components/settings/themeEditorStore"),__host("~/components/ui/dialog"),__host("~/components/ui/toast"),__host("~/hooks/useTheme"),__host("~/themePalette"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
