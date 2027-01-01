// @t3-plugin-imports {"@t3tools/client-runtime/clock":["toServerClock"],"react":["useMemo","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/shared-tooltip":["SharedTooltipTrigger"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useMemo":e,"useSyncExternalStore":t},{"SharedTooltipTrigger":n},{"toServerClock":r},{"Fragment":i,"jsx":a,"jsxs":o}) => {




// src/clock.ts
var s = new Intl.NumberFormat(void 0, {
	notation: "compact",
	maximumSignificantDigits: 3
});
function c(e, t) {
	if (e === null || !Number.isSafeInteger(e) || e < 0) return null;
	let n = e.toLocaleString();
	if (t === null || !Number.isSafeInteger(t) || t <= 0) return {
		label: s.format(e),
		detail: `${n} context tokens used`
	};
	let r = Math.min(100, Math.round(100 * e / t));
	return {
		label: e > 0 && r === 0 ? "<1%" : r + "%",
		detail: `${n} of ${t.toLocaleString()} context tokens used`
	};
}
function l(e) {
	if (!e || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(e)) return null;
	let t = Date.parse(e);
	if (!Number.isFinite(t)) return null;
	let n = e.slice(0, 10);
	return new Date(n).toISOString().startsWith(n) ? t : null;
}
function u(e) {
	let t = (e) => String(e).padStart(2, "0"), n = Math.floor(e / 60);
	return (n >= 60 ? Math.floor(n / 60) + ":" + t(n % 60) : n) + ":" + t(e % 60);
}
function d(e, t) {
	return e > 0 ? "Prompt cache may expire in " + u(e) + ". Some content may expire sooner." : l(t) === null ? "No cache expiry estimate for this turn. Only Claude currently reports cache lifetimes to T3." : "The estimated cache window has ended.";
}
function f(e, t) {
	let n = e === null ? 0 : Math.max(0, Math.ceil((e - t()) / 1e3));
	return {
		snapshot: () => n,
		subscribe(r) {
			if (e === null || n === 0) return () => {};
			let i;
			function a() {
				if (clearTimeout(i), document.hidden) return;
				let o = e - t(), s = Math.max(0, Math.ceil(o / 1e3));
				s > 0 ? i = setTimeout(a, o - (s - 1) * 1e3) : document.removeEventListener("visibilitychange", a), s !== n && (n = s, r());
			}
			return document.addEventListener("visibilitychange", a), a(), () => {
				clearTimeout(i), document.removeEventListener("visibilitychange", a);
			};
		}
	};
}
// src/Reading.tsx
function p(e, t) {
	let n = c(e.contextTokens, e.contextLimit);
	if (!n && !t) return null;
	let r = t > 0 ? u(t) : null;
	return {
		detail: [n?.detail, d(t, e.promptCacheExpiresAt)].filter(Boolean).join(". "),
		content: /* @__PURE__ */ o(i, { children: [n && /* @__PURE__ */ o("span", { children: ["Ctx ", n.label] }), r && /* @__PURE__ */ o("span", {
			style: {
				display: "inline-flex",
				alignItems: "center",
				gap: 4,
				color: "var(--foreground)"
			},
			children: [/* @__PURE__ */ o("svg", {
				"aria-hidden": "true",
				width: "14",
				height: "14",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinecap: "round",
				children: [/* @__PURE__ */ a("circle", {
					cx: "12",
					cy: "12",
					r: "9"
				}), /* @__PURE__ */ a("path", { d: "M12 7v5l3 2" })]
			}), r]
		})] })
	};
}
var m = {
	display: "inline-flex",
	alignItems: "center",
	gap: 9,
	padding: "3px 6px",
	borderRadius: 6,
	whiteSpace: "nowrap",
	fontSize: 12,
	lineHeight: "18px",
	fontVariantNumeric: "tabular-nums",
	color: "var(--muted-foreground)",
	cursor: "help",
	outlineOffset: -2
};
// src/entry.tsx
function h(i) {
	let { environmentId: o, promptCacheExpiresAt: s } = i, c = e(() => f(l(s), () => r(o, Date.now())), [o, s]), u = p(i, t(c.subscribe, c.snapshot, c.snapshot));
	return u ? /* @__PURE__ */ a(n, {
		side: "bottom",
		align: "end",
		render: /* @__PURE__ */ a("span", {
			role: "group",
			tabIndex: 0,
			"aria-label": u.detail,
			style: m
		}),
		label: u.detail,
		children: u.content
	}) : null;
}
function g() {
	return {
		id: "cache-clock",
		contribute: { chatHeader: [{
			id: "usage",
			value: h
		}] }
	};
}


return g;
})(__host("react"),__host("~/components/ui/shared-tooltip"),__host("@t3tools/client-runtime/clock"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
