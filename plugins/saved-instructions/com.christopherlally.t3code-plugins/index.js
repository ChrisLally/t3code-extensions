// @t3-plugin-imports {"react":["useRef","useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/alert-dialog":["AlertDialog","AlertDialogClose","AlertDialogDescription","AlertDialogFooter","AlertDialogHeader","AlertDialogPopup","AlertDialogTitle"],"~/components/ui/button":["Button"],"~/components/ui/input":["Input"],"~/components/ui/label":["Label"],"~/components/ui/menu":["Menu","MenuItem","MenuPopup","MenuTrigger"],"~/components/ui/shared-tooltip":["SharedTooltipTrigger"],"~/components/ui/textarea":["Textarea"],"~/components/ui/toast":["toastManager"],"~/composerDraftStore":["readComposerDraftPrompt"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useRef":e,"useState":t},{"Button":n},{"Menu":r,"MenuItem":i,"MenuPopup":a,"MenuTrigger":o},{"SharedTooltipTrigger":s},{"toastManager":c},{"readComposerDraftPrompt":l},{"Fragment":u,"jsx":d,"jsxs":f},{"AlertDialog":p,"AlertDialogClose":m,"AlertDialogDescription":h,"AlertDialogFooter":g,"AlertDialogHeader":_,"AlertDialogPopup":v,"AlertDialogTitle":y},{"Input":b},{"Label":x},{"Textarea":S}) => {











// src/instructions.ts
var C = "saved-instructions";
function w(e) {
	let t = e.getItem(C);
	if (t === null) return [];
	let n = JSON.parse(t);
	if (!Array.isArray(n) || !n.every(T)) throw Error("Invalid saved instructions.");
	if (new Set(n.map(({ id: e }) => e)).size !== n.length) throw Error("Saved instructions share an ID.");
	return n;
}
function T(e) {
	let { id: t, name: n, text: r } = e ?? {};
	return [
		t,
		n,
		r
	].every((e) => typeof e == "string" && e.trim() !== "");
}
function E(e, t) {
	let n = w(e), r = n.some(({ id: e }) => e === t.id) ? n.map((e) => e.id === t.id ? t : e) : [...n, t];
	e.setItem(C, JSON.stringify(r));
}
function D(e, t) {
	let n = w(e).filter((e) => e.id !== t);
	n.length ? e.setItem(C, JSON.stringify(n)) : e.removeItem(C);
}
function O(e, t) {
	if (!e?.trim()) return t;
	let n = /\n*$/.exec(e)[0].length;
	return "\n".repeat(Math.max(0, 2 - n)) + t;
}
// src/InstructionsMenu.tsx
var k = "Settings → Plugins → Saved Instructions → Settings";
function A() {
	try {
		let e = w(localStorage);
		return {
			items: e,
			message: e.length ? null : `No saved instructions yet. Add one in ${k}.`
		};
	} catch {
		return {
			items: [],
			message: `Your saved instructions can’t be read. Nothing was changed. Open ${k} to fix this.`
		};
	}
}
function j({ environmentId: u, threadId: p, draftId: m, insertTextAtEnd: h }) {
	let [{ items: g, message: _ }, v] = t(A), y = e(!1), b = ({ name: e, text: t }) => {
		let n = p === null ? m : {
			environmentId: u,
			threadId: p
		};
		y.current = n !== null && h(O(l(n), t)), y.current || c.add({
			type: "error",
			title: `“${e}” wasn’t added`,
			description: "Your message can’t be edited right now. Try again in a moment."
		});
	};
	return /* @__PURE__ */ f(r, {
		onOpenChange: (e) => {
			e && (y.current = !1, v(A()));
		},
		children: [/* @__PURE__ */ d(s, {
			label: "Saved instructions",
			render: /* @__PURE__ */ d(o, { render: /* @__PURE__ */ d(n, {
				type: "button",
				variant: "ghost",
				size: "icon-sm",
				"aria-label": "Saved instructions"
			}) }),
			children: /* @__PURE__ */ d("svg", {
				"aria-hidden": !0,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: /* @__PURE__ */ d("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM7 11h10M7 15h6M7 7h8" })
			})
		}), /* @__PURE__ */ f(a, {
			align: "start",
			className: "max-w-72",
			finalFocus: () => !y.current,
			children: [_ && /* @__PURE__ */ d("p", {
				className: "px-2 py-1 text-sm text-muted-foreground",
				children: _
			}), g.map((e) => /* @__PURE__ */ d(i, {
				onClick: () => b(e),
				children: /* @__PURE__ */ d("span", {
					className: "truncate",
					children: e.name
				})
			}, e.id))]
		})]
	});
}
// src/InstructionsSettings.tsx
function M() {
	try {
		return w(localStorage);
	} catch {
		return null;
	}
}
function N() {
	let [e, r] = t(M), [i, a] = t(null), o = (e, t) => {
		try {
			t(), a(null);
		} catch (t) {
			c.add({
				type: "error",
				title: e,
				description: t instanceof Error ? t.message : String(t)
			});
		}
		r(M());
	};
	return e ? i ? /* @__PURE__ */ d(P, {
		instruction: i,
		onCancel: () => a(null),
		onSave: (e) => o("Couldn’t save the instruction", () => E(localStorage, e))
	}) : /* @__PURE__ */ f("div", {
		className: "space-y-3 text-sm",
		children: [
			/* @__PURE__ */ d("p", {
				className: "text-xs text-muted-foreground",
				children: "Use the button beside the attachment button in a chat to add one to your message. Saved on this device."
			}),
			e.length > 0 && /* @__PURE__ */ d("ul", {
				className: "space-y-2",
				children: e.map((e) => /* @__PURE__ */ f("li", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ f("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ d("p", {
								className: "truncate font-medium",
								children: e.name
							}), /* @__PURE__ */ d("p", {
								className: "truncate text-xs text-muted-foreground",
								children: e.text
							})]
						}),
						/* @__PURE__ */ d(n, {
							size: "sm",
							variant: "outline",
							"aria-label": `Edit ${e.name}`,
							onClick: () => a(e),
							children: "Edit"
						}),
						/* @__PURE__ */ d(F, {
							label: "Delete",
							ariaLabel: `Delete ${e.name}`,
							title: `Delete “${e.name}”?`,
							onConfirm: () => o("Couldn’t delete the instruction", () => D(localStorage, e.id))
						})
					]
				}, e.id))
			}),
			/* @__PURE__ */ d(n, {
				size: "sm",
				variant: "outline",
				onClick: () => a({
					id: `${Date.now()}-${Math.random()}`,
					name: "",
					text: ""
				}),
				children: "Add instruction"
			})
		]
	}) : /* @__PURE__ */ f("div", {
		className: "space-y-3 text-sm",
		children: [/* @__PURE__ */ d("p", {
			role: "alert",
			children: "Your saved instructions can’t be read. Nothing was changed. To start again, delete the saved data."
		}), /* @__PURE__ */ d(F, {
			label: "Delete saved data",
			title: "Delete all saved instructions?",
			onConfirm: () => o("Couldn’t delete the saved data", () => localStorage.removeItem(C))
		})]
	});
}
function P({ instruction: e, onCancel: r, onSave: i }) {
	let [a, o] = t(e.name), [s, c] = t(e.text);
	return /* @__PURE__ */ f("form", {
		className: "space-y-3",
		onSubmit: (t) => {
			t.preventDefault(), i({
				id: e.id,
				name: a.trim(),
				text: s.trim()
			});
		},
		children: [
			/* @__PURE__ */ f("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ d(x, {
					htmlFor: "saved-instruction-name",
					children: "Name"
				}), /* @__PURE__ */ d(b, {
					id: "saved-instruction-name",
					autoFocus: !0,
					value: a,
					onChange: (e) => o(e.target.value)
				})]
			}),
			/* @__PURE__ */ f("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ d(x, {
					htmlFor: "saved-instruction-text",
					children: "Instruction"
				}), /* @__PURE__ */ d(S, {
					id: "saved-instruction-text",
					rows: 5,
					value: s,
					onChange: (e) => c(e.target.value)
				})]
			}),
			/* @__PURE__ */ f("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ d(n, {
					type: "submit",
					size: "sm",
					disabled: !a.trim() || !s.trim(),
					children: "Save"
				}), /* @__PURE__ */ d(n, {
					type: "button",
					size: "sm",
					variant: "outline",
					onClick: r,
					children: "Cancel"
				})]
			})
		]
	});
}
function F({ label: e, ariaLabel: r, title: i, onConfirm: a }) {
	let [o, s] = t(!1);
	return /* @__PURE__ */ f(u, { children: [/* @__PURE__ */ d(n, {
		size: "sm",
		variant: "destructive-outline",
		"aria-label": r,
		onClick: () => s(!0),
		children: e
	}), /* @__PURE__ */ d(p, {
		open: o,
		onOpenChange: s,
		children: /* @__PURE__ */ f(v, { children: [/* @__PURE__ */ f(_, { children: [/* @__PURE__ */ d(y, { children: i }), /* @__PURE__ */ d(h, { children: "You can’t undo this." })] }), /* @__PURE__ */ f(g, { children: [/* @__PURE__ */ d(m, {
			render: /* @__PURE__ */ d(n, { variant: "outline" }),
			children: "Cancel"
		}), /* @__PURE__ */ d(n, {
			variant: "destructive",
			onClick: () => {
				s(!1), a();
			},
			children: "Delete"
		})] })] })
	})] });
}
// src/entry.tsx
function I() {
	return {
		id: "saved-instructions",
		SettingsPanel: N,
		contribute: { composerActions: [{
			id: "menu",
			value: j
		}] }
	};
}


return I;
})(__host("react"),__host("~/components/ui/button"),__host("~/components/ui/menu"),__host("~/components/ui/shared-tooltip"),__host("~/components/ui/toast"),__host("~/composerDraftStore"),__host("react/jsx-runtime"),__host("~/components/ui/alert-dialog"),__host("~/components/ui/input"),__host("~/components/ui/label"),__host("~/components/ui/textarea"));
export default function activate(context) { return __t3PluginFactory(context); }
