// @t3-plugin-imports {"react":["useEffect","useId","useRef","useState","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/alert-dialog":["AlertDialog","AlertDialogClose","AlertDialogDescription","AlertDialogFooter","AlertDialogHeader","AlertDialogPopup","AlertDialogTitle"],"~/components/ui/button":["Button"],"~/components/ui/dialog":["Dialog","DialogHeader","DialogPanel","DialogPopup","DialogTitle"],"~/components/ui/input":["Input"],"~/components/ui/label":["Label"],"~/components/ui/menu":["Menu","MenuItem","MenuPopup","MenuSeparator","MenuTrigger"],"~/components/ui/shared-tooltip":["SharedTooltipTrigger"],"~/components/ui/textarea":["Textarea"],"~/components/ui/toast":["toastManager"],"~/composerDraftStore":["readComposerDraftPrompt"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useEffect":e,"useId":t,"useRef":n,"useState":r,"useSyncExternalStore":i},{"Button":a},{"Dialog":o,"DialogHeader":s,"DialogPanel":c,"DialogPopup":l,"DialogTitle":u},{"Menu":d,"MenuItem":f,"MenuPopup":p,"MenuSeparator":m,"MenuTrigger":h},{"SharedTooltipTrigger":g},{"toastManager":_},{"readComposerDraftPrompt":v},{"Input":y},{"Label":b},{"Textarea":x},{"AlertDialog":S,"AlertDialogClose":C,"AlertDialogDescription":w,"AlertDialogFooter":T,"AlertDialogHeader":E,"AlertDialogPopup":D,"AlertDialogTitle":O},{"Fragment":k,"jsx":A,"jsxs":j}) => {












// src/ConfirmButton.tsx
function M({ title: e, description: t, confirm: i, cancel: o = "Cancel", onConfirm: s, focusAfter: c, ...l }) {
	let [u, d] = r(!1), f = n(!1);
	return /* @__PURE__ */ j(k, { children: [/* @__PURE__ */ A(a, {
		type: "button",
		size: "sm",
		...l,
		onClick: () => {
			f.current = !1, d(!0);
		}
	}), /* @__PURE__ */ A(S, {
		open: u,
		onOpenChange: d,
		children: /* @__PURE__ */ j(D, {
			finalFocus: () => f.current && c.current || !0,
			children: [/* @__PURE__ */ j(E, { children: [/* @__PURE__ */ A(O, { children: e }), /* @__PURE__ */ A(w, { children: t })] }), /* @__PURE__ */ j(T, { children: [/* @__PURE__ */ A(C, {
				render: /* @__PURE__ */ A(a, { variant: "outline" }),
				children: o
			}), /* @__PURE__ */ A(a, {
				variant: "destructive",
				onClick: () => {
					f.current = !0, d(!1), s();
				},
				children: i
			})] })]
		})
	})] });
}
// src/instructions.ts
var N = "saved-instructions", P = {
	id: "example",
	name: "Plan first",
	text: "Before changing anything, tell me your plan in a few short bullets and wait for my OK."
};
function F(e) {
	let t = e.getItem(N);
	if (t === null) return [P];
	let n = JSON.parse(t);
	if (!Array.isArray(n) || !n.every(I)) throw Error("Invalid saved instructions.");
	if (new Set(n.map(({ id: e }) => e)).size !== n.length) throw Error("Saved instructions share an ID.");
	return n;
}
function I(e) {
	let { id: t, name: n, text: r } = e ?? {};
	return [
		t,
		n,
		r
	].every((e) => typeof e == "string" && e.trim() !== "");
}
function L(e, t) {
	let n = F(e), r = n.some(({ id: e }) => e === t.id) ? n.map((e) => e.id === t.id ? t : e) : [...n, t];
	e.setItem(N, JSON.stringify(r));
}
function R(e, t) {
	let n = F(e).filter((e) => e.id !== t);
	e.setItem(N, JSON.stringify(n));
}
function z(e, t) {
	if (!e?.trim()) return t;
	let n = /\n*$/.exec(e)[0].length;
	return "\n".repeat(Math.max(0, 2 - n)) + t;
}
// src/store.ts
var B = null, V = /* @__PURE__ */ new Set(), H = () => V.forEach((e) => e());
function U(e) {
	return V.add(e), window.addEventListener("storage", e), () => {
		V.delete(e), window.removeEventListener("storage", e);
	};
}
var W = () => B;
function G(e) {
	B = e, H();
}
var K = () => i(U, W);
function q(e) {
	e(localStorage), H();
}
function J() {
	try {
		return localStorage.getItem(N);
	} catch {
		return;
	}
}
function Y() {
	i(U, J);
	try {
		return F(localStorage);
	} catch {
		return null;
	}
}
// src/InstructionsView.tsx
function X(e, t) {
	try {
		return q(t), !0;
	} catch (t) {
		return _.add({
			type: "error",
			title: e,
			description: t instanceof Error ? t.message : String(t)
		}), !1;
	}
}
function Z({ place: e }) {
	let t = Y(), i = K(), [a, o] = r(!1), s = n(null);
	return /* @__PURE__ */ A("div", {
		className: `mx-auto w-full max-w-2xl text-sm ${e === "panel" ? "p-4" : ""}`,
		children: t ? i ? /* @__PURE__ */ A($, {
			draft: i,
			autoFocus: a,
			focusAfter: s
		}) : /* @__PURE__ */ A(Q, {
			items: t,
			edit: (e) => {
				o(!0), G({
					original: e,
					name: e.name,
					text: e.text
				});
			},
			addButton: s
		}) : /* @__PURE__ */ j("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ A("p", {
				role: "alert",
				children: "Your saved instructions can’t be read. Nothing was changed. To start again with just the example, delete the saved data."
			}), /* @__PURE__ */ A(M, {
				variant: "destructive-outline",
				title: "Delete all saved instructions?",
				description: "You’ll start again with just the example. You can’t undo this.",
				confirm: "Delete",
				focusAfter: s,
				onConfirm: () => X("Couldn’t delete the saved data", (e) => e.removeItem(N)),
				children: "Delete saved data"
			})]
		})
	});
}
function Q({ items: e, edit: t, addButton: n }) {
	return /* @__PURE__ */ j("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ A("p", {
				className: "text-muted-foreground",
				children: "Add one to your message with the button beside the attachment button in a chat. Saved on this device."
			}),
			/* @__PURE__ */ A(a, {
				ref: n,
				type: "button",
				size: "sm",
				onClick: () => t({
					id: `${Date.now()}-${Math.random()}`,
					name: "",
					text: ""
				}),
				children: "Add instruction"
			}),
			e.length ? /* @__PURE__ */ A("ul", {
				className: "space-y-2",
				children: e.map((e) => /* @__PURE__ */ j("li", {
					className: "flex flex-wrap items-start gap-3 rounded-lg border p-3",
					children: [/* @__PURE__ */ j("div", {
						className: "min-w-48 flex-1",
						children: [/* @__PURE__ */ A("p", {
							className: "font-medium wrap-anywhere",
							children: e.name
						}), /* @__PURE__ */ A("p", {
							className: "line-clamp-3 whitespace-pre-line text-muted-foreground wrap-anywhere",
							children: e.text
						})]
					}), /* @__PURE__ */ j("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ A(a, {
							type: "button",
							size: "sm",
							variant: "outline",
							"aria-label": `Edit ${e.name}`,
							onClick: () => t(e),
							children: "Edit"
						}), /* @__PURE__ */ A(M, {
							variant: "destructive-outline",
							"aria-label": `Delete ${e.name}`,
							title: `Delete “${e.name}”?`,
							description: "You can’t undo this.",
							confirm: "Delete",
							focusAfter: n,
							onConfirm: () => X("Couldn’t delete the instruction", (t) => R(t, e.id)),
							children: "Delete"
						})]
					})]
				}, e.id))
			}) : /* @__PURE__ */ A("p", { children: "No saved instructions yet." })
		]
	});
}
function $({ draft: r, autoFocus: i, focusAfter: o }) {
	let s = t(), { original: c, name: l, text: u } = r, d = l !== c.name || u !== c.text, f = n(!1), p = () => {
		f.current = !0, G(null);
	};
	return e(() => () => {
		f.current && o.current?.focus();
	}, [o]), /* @__PURE__ */ j("form", {
		className: "space-y-4",
		"aria-labelledby": `${s}-title`,
		onSubmit: (e) => {
			e.preventDefault();
			let t = {
				id: c.id,
				name: l.trim(),
				text: u.trim()
			};
			X("Couldn’t save the instruction", (e) => L(e, t)) && p();
		},
		children: [
			/* @__PURE__ */ A("h3", {
				id: `${s}-title`,
				className: "font-medium",
				children: c.name ? "Edit instruction" : "New instruction"
			}),
			/* @__PURE__ */ j("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ A(b, {
					htmlFor: `${s}-name`,
					children: "Name"
				}), /* @__PURE__ */ A(y, {
					id: `${s}-name`,
					autoFocus: i,
					value: l,
					onChange: (e) => G({
						...r,
						name: e.target.value
					})
				})]
			}),
			/* @__PURE__ */ j("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ A(b, {
					htmlFor: `${s}-text`,
					children: "Instruction"
				}), /* @__PURE__ */ A(x, {
					id: `${s}-text`,
					rows: 6,
					value: u,
					onChange: (e) => G({
						...r,
						text: e.target.value
					})
				})]
			}),
			/* @__PURE__ */ j("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ A(a, {
					type: "submit",
					size: "sm",
					disabled: !l.trim() || !u.trim(),
					children: "Save"
				}), d ? /* @__PURE__ */ A(M, {
					variant: "outline",
					title: "Discard your changes?",
					description: "What you typed here will be lost.",
					confirm: "Discard",
					cancel: "Keep editing",
					focusAfter: o,
					onConfirm: p,
					children: "Cancel"
				}) : /* @__PURE__ */ A(a, {
					type: "button",
					size: "sm",
					variant: "outline",
					onClick: p,
					children: "Cancel"
				})]
			})
		]
	});
}
// src/InstructionsMenu.tsx
function ee({ environmentId: e, threadId: t, draftId: i, insertTextAtEnd: y, focus: b }) {
	let x = Y(), S = x ? x.length ? null : "No saved instructions yet. Choose Edit instructions to add one." : "Your saved instructions can’t be read. Nothing was changed. Choose Edit instructions to fix this.", [C, w] = r(!1), T = n(!1), E = ({ name: n, text: r }) => {
		let a = t === null ? i : {
			environmentId: e,
			threadId: t
		};
		T.current = a !== null && y(z(v(a), r)), T.current || _.add({
			type: "error",
			title: `“${n}” wasn’t added`,
			description: "Your message can’t be edited right now. Try again in a moment."
		});
	};
	return /* @__PURE__ */ j(k, { children: [/* @__PURE__ */ j(d, {
		onOpenChange: (e) => {
			e && (T.current = !1);
		},
		children: [/* @__PURE__ */ A(g, {
			label: "Saved instructions",
			render: /* @__PURE__ */ A(h, { render: /* @__PURE__ */ A(a, {
				type: "button",
				variant: "ghost",
				size: "icon-sm",
				"aria-label": "Saved instructions"
			}) }),
			children: /* @__PURE__ */ A("svg", {
				"aria-hidden": !0,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: /* @__PURE__ */ A("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM7 11h10M7 15h6M7 7h8" })
			})
		}), /* @__PURE__ */ j(p, {
			align: "start",
			className: "max-w-72",
			finalFocus: () => !T.current,
			children: [
				S && /* @__PURE__ */ A("p", {
					className: "px-2 py-1 text-sm text-muted-foreground",
					children: S
				}),
				x?.map((e) => /* @__PURE__ */ A(f, {
					onClick: () => E(e),
					children: /* @__PURE__ */ A("span", {
						className: "truncate",
						children: e.name
					})
				}, e.id)),
				/* @__PURE__ */ A(m, {}),
				/* @__PURE__ */ A(f, {
					onClick: () => {
						T.current = !0, w(!0);
					},
					children: "Edit instructions"
				})
			]
		})]
	}), /* @__PURE__ */ A(o, {
		open: C,
		onOpenChange: w,
		children: /* @__PURE__ */ j(l, {
			finalFocus: () => (b(), !1),
			children: [/* @__PURE__ */ A(s, { children: /* @__PURE__ */ A(u, { children: "Saved Instructions" }) }), /* @__PURE__ */ A(c, { children: /* @__PURE__ */ A(Z, { place: "dialog" }) })]
		})
	})] });
}
// src/entry.tsx
function te() {
	return {
		id: "saved-instructions",
		contribute: {
			composerActions: [{
				id: "menu",
				value: ee
			}],
			views: [{
				id: "manage",
				title: "Saved Instructions",
				icon: "message-square-text",
				Component: Z,
				needsChat: !1,
				defaults: {
					sidebar: !0,
					sidebarOpens: "dialog"
				}
			}]
		}
	};
}


return te;
})(__host("react"),__host("~/components/ui/button"),__host("~/components/ui/dialog"),__host("~/components/ui/menu"),__host("~/components/ui/shared-tooltip"),__host("~/components/ui/toast"),__host("~/composerDraftStore"),__host("~/components/ui/input"),__host("~/components/ui/label"),__host("~/components/ui/textarea"),__host("~/components/ui/alert-dialog"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
