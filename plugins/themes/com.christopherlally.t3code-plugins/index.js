// @t3-plugin-imports {"react":["useEffect","useEffectEvent","useRef","useState","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/settings/themeEditorStore":["useThemeEditorStore"],"~/components/ui/dialog":["Dialog","DialogHeader","DialogPanel","DialogPopup","DialogTitle"],"~/components/ui/toast":["toastManager"],"~/hooks/useTheme":["refreshTheme","useRenderedAppearance","useTheme"],"~/themePalette":["applyThemeColorPreview","getCustomThemes","getThemeColorsForMode","getThemeModes","installCustomTheme","parseThemeFile","subscribeToCustomThemes"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useEffect":e,"useEffectEvent":t,"useRef":n,"useState":r,"useSyncExternalStore":i},{"useThemeEditorStore":a},{"Dialog":o,"DialogHeader":s,"DialogPanel":c,"DialogPopup":l,"DialogTitle":u},{"toastManager":d},{"refreshTheme":f,"useRenderedAppearance":p,"useTheme":m},{"applyThemeColorPreview":h,"getCustomThemes":g,"getThemeColorsForMode":_,"getThemeModes":v,"installCustomTheme":y,"parseThemeFile":b,"subscribeToCustomThemes":x},{"Fragment":S,"jsx":C,"jsxs":w}) => {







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
}, R = "\n.themes-gallery { display:flex; flex:1; flex-direction:column; gap:12px; min-height:0; color:var(--foreground); font-size:14px; }\n.themes-bar { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }\n.themes-bar input { flex:1; min-width:180px; padding:6px 10px; border:1px solid var(--input); border-radius:8px; background:var(--background); color:inherit; }\n.themes-gallery button { padding:5px 10px; border:1px solid var(--border); border-radius:8px; background:transparent; color:inherit; font-size:13px; cursor:pointer; }\n.themes-gallery button:hover:not(:disabled) { background:var(--muted); }\n.themes-gallery button[aria-pressed=true] { background:var(--secondary); color:var(--secondary-foreground); border-color:var(--ring); }\n.themes-gallery button:disabled { opacity:.6; cursor:default; }\n.themes-gallery button.themes-try { border-color:transparent; background:var(--primary); color:var(--primary-foreground); }\n.themes-gallery button.themes-try:hover:not(:disabled) { background:var(--primary); opacity:.9; }\n.themes-gallery :is(button,input,a):focus-visible { outline:2px solid var(--ring); outline-offset:2px; }\n.themes-quiet { color:var(--muted-foreground); font-size:12px; }\n.themes-scroll { flex:1; min-height:0; overflow-y:auto; padding:2px; }\n.themes-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:16px; margin:0; padding:0; list-style:none; }\n.themes-card { display:flex; flex-direction:column; overflow:hidden; border:1px solid var(--border); border-radius:12px; background:var(--card); color:var(--card-foreground); }\n.themes-shot { display:grid; place-items:center; aspect-ratio:16/10; background:var(--muted); }\n.themes-shot img { width:100%; height:100%; object-fit:cover; }\n.themes-info { display:flex; flex:1; flex-direction:column; gap:6px; padding:10px 12px 12px; }\n.themes-info h3 { margin:0; font-weight:600; overflow-wrap:anywhere; }\n.themes-about { display:-webkit-box; margin:0; overflow:hidden; -webkit-box-orient:vertical; -webkit-line-clamp:2; }\n.themes-actions { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:auto; padding-top:4px; }\n.themes-gallery a { text-decoration:underline; text-underline-offset:2px; }\n.themes-tag { padding:1px 6px; border:1px solid var(--border); border-radius:6px; }\n.themes-message { display:grid; flex:1; place-content:center; justify-items:center; gap:10px; text-align:center; }\n.themes-more { display:flex; justify-content:center; padding:16px; }\n";
function z({ entry: e, mode: t }) {
	let [n, i] = r(!1);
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
			onError: () => i(!0)
		})
	});
}
var B = (e) => e instanceof Error ? e.message : String(e);
function V({ load: t, mode: i, saved: a, blocked: o, onTry: s, onUse: c }) {
	let [l, u] = r(), [d, f] = r(""), [p, m] = r(""), [h, g] = r(0), [_, v] = r(L), [y, b] = r(""), x = n(null), T = n(null);
	e(() => {
		let e = new AbortController();
		return x.current = e, () => e.abort();
	}, []), e(() => {
		let e = new AbortController();
		return t(e.signal).then(u, (t) => {
			e.signal.aborted || f(B(t));
		}), () => e.abort();
	}, [t, h]), e(() => {
		L = _;
	}, [_]), e(() => {
		l && L.id && T.current?.querySelector(`[data-theme="${L.id}"]`)?.scrollIntoView({ block: "center" });
	}, [l]);
	let D = async (e) => {
		let { signal: t } = x.current;
		m(""), L = {
			..._,
			id: e.id
		};
		try {
			if (a.has(e.id)) return c(e);
			b(e.id), await s(e, t);
		} catch (n) {
			if (t.aborted) return;
			m(`${e.name}: ${B(n)}`);
		}
		t.aborted || b("");
	}, O = l && P(l, _.query, _.mode);
	return /* @__PURE__ */ w("div", {
		className: "themes-gallery",
		children: [/* @__PURE__ */ C("style", { children: R }), O ? /* @__PURE__ */ w(S, { children: [
			/* @__PURE__ */ w("div", {
				className: "themes-bar",
				children: [/* @__PURE__ */ C("input", {
					type: "search",
					"aria-label": "Search themes by name or author",
					placeholder: "Search by name or author",
					value: _.query,
					onChange: (e) => v({
						..._,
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
						"aria-pressed": _.mode === e,
						onClick: () => v({
							..._,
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
				children: [O.length === 1 ? "1 theme" : `${O.length} themes`, ", newest first"]
			}),
			(o || p) && /* @__PURE__ */ C("div", {
				role: "alert",
				children: o || p
			}),
			/* @__PURE__ */ w("div", {
				className: "themes-scroll",
				children: [
					!O.length && /* @__PURE__ */ C("p", { children: "No themes match. Try another search or choose All." }),
					/* @__PURE__ */ C("ul", {
						className: "themes-grid",
						ref: T,
						children: O.slice(0, _.shown).map((e) => /* @__PURE__ */ w("li", {
							className: "themes-card",
							"data-theme": e.id,
							children: [/* @__PURE__ */ C(z, {
								entry: e,
								mode: i
							}, i), /* @__PURE__ */ w("div", {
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
											"aria-label": `${a.has(e.id) ? "Use" : "Try"} ${e.name}`,
											disabled: !!y || !!o,
											onClick: () => void D(e),
											children: y === e.id ? "Loading…" : a.has(e.id) ? "Use it" : "Try it"
										})]
									})
								]
							})]
						}, e.id))
					}),
					O.length > _.shown && /* @__PURE__ */ C("div", {
						className: "themes-more",
						children: /* @__PURE__ */ C("button", {
							type: "button",
							onClick: () => v({
								..._,
								shown: _.shown + I
							}),
							children: "Show more"
						})
					})
				]
			})
		] }) : d ? /* @__PURE__ */ w("div", {
			className: "themes-message",
			role: "alert",
			children: [
				/* @__PURE__ */ C("strong", { children: "Couldn’t load themes" }),
				/* @__PURE__ */ C("span", { children: d }),
				/* @__PURE__ */ C("button", {
					type: "button",
					onClick: () => {
						f(""), g(h + 1);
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
function U(e, t, n) {
	let r = document.createElement("div");
	for (let [e, t] of Object.entries({
		all: "initial",
		display: "block",
		position: "fixed",
		top: "60px",
		left: "50%",
		transform: "translateX(-50%)",
		"z-index": "2147483647",
		"-webkit-app-region": "no-drag"
	})) r.style.setProperty(e, t, "important");
	let i = r.attachShadow({ mode: "open" }), a = document.createElement("style");
	a.textContent = H;
	let o = document.createElement("div");
	o.className = "bar", o.setAttribute("role", "region"), o.setAttribute("aria-label", "Theme trial");
	let s = document.createElement("span");
	s.setAttribute("role", "status"), s.append("Trying ", Object.assign(document.createElement("strong"), { textContent: e })), t && s.append(Object.assign(document.createElement("span"), {
		className: "note",
		textContent: " · " + t
	}));
	let c = (e, t, n = "") => Object.assign(document.createElement("button"), {
		type: "button",
		textContent: e,
		onclick: t,
		className: n
	});
	o.append(s, c("Keep", n.keep, "keep"), c("Undo (Esc)", n.undo), c("Back to themes", n.back)), i.append(a, o), document.body.append(r);
	let l = (e) => {
		e.key !== "Escape" || e.isComposing || e.target instanceof Element && e.target.closest("[role=\"dialog\"],[role=\"alertdialog\"],[role=\"menu\"],[role=\"listbox\"]") || (e.preventDefault(), e.stopImmediatePropagation(), n.undo());
	};
	return window.addEventListener("keydown", l, !0), () => {
		window.removeEventListener("keydown", l, !0), r.remove();
	};
}
// src/entry.tsx
var W = {}, G = /* @__PURE__ */ new Set();
function K(e) {
	W = e;
	for (let e of G) e();
}
function q(e) {
	return G.add(e), () => G.delete(e);
}
function J(e = {}) {
	K(e), f();
}
function Y(e, t) {
	d.add({
		type: "error",
		title: e,
		description: t instanceof Error ? t.message : String(t)
	});
}
function X({ close: e }) {
	let t = p(), { setTheme: n, setThemeHalf: r } = m(), o = i(x, g), s = a((e) => e.session !== null);
	return /* @__PURE__ */ C(V, {
		load: M,
		mode: t,
		saved: new Set(o.map(({ id: e }) => e)),
		blocked: s ? "Close T3’s theme editor to try a theme." : void 0,
		onTry: async (n, r) => {
			let i = await N(n, b, r);
			r.throwIfAborted();
			let a = v(i), o = k(a, t);
			h(_(i, o), o, i.syntax, i.css), K({ trial: {
				theme: i,
				mode: o,
				oneMode: a.length === 1
			} }), e();
		},
		onUse: (t) => {
			let i = o.find(({ id: e }) => e === t.id), a = F(i, v(i), {
				setTheme: n,
				setThemeHalf: r
			});
			d.add({
				type: "success",
				title: `Using ${i.label}`,
				description: a
			}), e();
		}
	});
}
function Z() {
	let { trial: n, reopened: r } = i(q, () => W), { theme: f, themeHalves: p, appearanceMode: h, setTheme: g, setThemeHalf: _ } = m(), b = a((e) => e.session !== null), x = t(() => {
		if (n) {
			try {
				y(n.theme);
				let e = F(n.theme, v(n.theme), {
					setTheme: g,
					setThemeHalf: _
				});
				d.add({
					type: "success",
					title: `${n.theme.label} added`,
					description: e
				});
			} catch (e) {
				Y(`Couldn’t keep ${n.theme.label}`, e);
			}
			J();
		}
	});
	e(() => {
		if (n) return U(n.theme.label, n.oneMode ? `${n.mode} theme only` : void 0, {
			keep: x,
			undo: () => J(),
			back: () => J({ reopened: !0 })
		});
	}, [n]), e(() => {
		b && W.trial && K({});
	}, [b]);
	let S = JSON.stringify([
		f,
		p,
		h
	]);
	e(() => () => {
		W.trial ? J() : K({});
	}, [S]);
	let T = () => K({});
	return r ? /* @__PURE__ */ C(o, {
		open: !0,
		onOpenChange: (e) => !e && T(),
		children: /* @__PURE__ */ w(l, {
			style: {
				width: "90vw",
				maxWidth: "56rem"
			},
			children: [/* @__PURE__ */ C(s, { children: /* @__PURE__ */ C(u, { children: "Themes" }) }), /* @__PURE__ */ C(c, {
				style: {
					display: "flex",
					flexDirection: "column",
					height: "70dvh",
					minHeight: 0
				},
				children: /* @__PURE__ */ C(X, { close: () => W.reopened && T() })
			})]
		})
	}) : null;
}
function Q(e) {
	return e.place === "dialog" ? /* @__PURE__ */ C(X, { close: e.close }) : null;
}
function $({ className: e }) {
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
function ee() {
	return {
		id: "themes",
		Runtime: Z,
		contribute: { views: [{
			id: "gallery",
			title: "Themes",
			icon: $,
			Component: Q,
			places: ["dialog"],
			needsChat: !1,
			dialogSize: "wide"
		}] }
	};
}


return ee;
})(__host("react"),__host("~/components/settings/themeEditorStore"),__host("~/components/ui/dialog"),__host("~/components/ui/toast"),__host("~/hooks/useTheme"),__host("~/themePalette"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
