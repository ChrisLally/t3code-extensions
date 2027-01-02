// @t3-plugin-imports {"react":["useEffect","useId","useRef","useState","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/ui/alert-dialog":["AlertDialog","AlertDialogClose","AlertDialogDescription","AlertDialogFooter","AlertDialogHeader","AlertDialogPopup","AlertDialogTitle"],"~/components/ui/button":["Button"],"~/components/ui/dialog":["Dialog","DialogHeader","DialogPanel","DialogPopup","DialogTitle"],"~/components/ui/input":["Input"],"~/components/ui/label":["Label"],"~/components/ui/menu":["Menu","MenuItem","MenuPopup","MenuSeparator","MenuTrigger"],"~/components/ui/shared-tooltip":["SharedTooltipTrigger"],"~/components/ui/textarea":["Textarea"],"~/components/ui/toast":["toastManager"],"~/composerDraftStore":["readComposerDraftPrompt"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = (({"useEffect":e,"useId":t,"useRef":n,"useState":r,"useSyncExternalStore":i},{"Button":a},{"Dialog":o,"DialogHeader":s,"DialogPanel":c,"DialogPopup":l,"DialogTitle":u},{"Menu":d,"MenuItem":f,"MenuPopup":p,"MenuSeparator":m,"MenuTrigger":ee},{"SharedTooltipTrigger":te},{"toastManager":h},{"readComposerDraftPrompt":g},{"Input":_},{"Label":v},{"Textarea":y},{"AlertDialog":b,"AlertDialogClose":x,"AlertDialogDescription":S,"AlertDialogFooter":C,"AlertDialogHeader":w,"AlertDialogPopup":T,"AlertDialogTitle":E},{"Fragment":D,"jsx":O,"jsxs":k}) => {












// src/ConfirmButton.tsx
function A({ open: e, onOpenChange: t, title: n, description: r, confirm: i, cancel: o = "Cancel", onConfirm: s, finalFocus: c }) {
	return /* @__PURE__ */ O(b, {
		open: e,
		onOpenChange: t,
		children: /* @__PURE__ */ k(T, {
			...c && { finalFocus: c },
			children: [/* @__PURE__ */ k(w, { children: [/* @__PURE__ */ O(E, { children: n }), /* @__PURE__ */ O(S, { children: r })] }), /* @__PURE__ */ k(C, { children: [/* @__PURE__ */ O(x, {
				render: /* @__PURE__ */ O(a, { variant: "outline" }),
				children: o
			}), /* @__PURE__ */ O(a, {
				variant: "destructive",
				onClick: s,
				children: i
			})] })]
		})
	});
}
function j({ title: e, description: t, confirm: i, cancel: o, onConfirm: s, focusAfter: c, ...l }) {
	let [u, d] = r(!1), f = n(!1);
	return /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ O(a, {
		type: "button",
		size: "sm",
		...l,
		onClick: () => {
			f.current = !1, d(!0);
		}
	}), /* @__PURE__ */ O(A, {
		open: u,
		onOpenChange: d,
		title: e,
		description: t,
		confirm: i,
		...o && { cancel: o },
		onConfirm: () => {
			f.current = !0, d(!1), s();
		},
		finalFocus: () => f.current && c.current || !0
	})] });
}
// src/instructions.ts
var M = "saved-instructions", N = {
	id: "example",
	name: "Plan first",
	text: "Before changing anything, tell me your plan in a few short bullets and wait for my OK."
};
function P(e) {
	let t = e.getItem(M);
	if (t === null) return [N];
	let n = JSON.parse(t);
	if (!Array.isArray(n) || !n.every(F)) throw Error("Invalid saved instructions.");
	if (new Set(n.map(({ id: e }) => e)).size !== n.length) throw Error("Saved instructions share an ID.");
	return n;
}
function F(e) {
	let { id: t, name: n, text: r } = e ?? {};
	return [
		t,
		n,
		r
	].every((e) => typeof e == "string" && e.trim() !== "");
}
function I(e, t) {
	let n = P(e), r = n.some(({ id: e }) => e === t.id) ? n.map((e) => e.id === t.id ? t : e) : [...n, t];
	e.setItem(M, JSON.stringify(r));
}
function L(e, t) {
	let n = P(e).filter((e) => e.id !== t);
	e.setItem(M, JSON.stringify(n));
}
function R(e, t) {
	if (!e?.trim()) return t;
	let n = /\n*$/.exec(e)[0].length;
	return "\n".repeat(Math.max(0, 2 - n)) + t;
}
// src/store.ts
var z = null, B = null, V = /* @__PURE__ */ new Set(), H = () => V.forEach((e) => e());
function U(e) {
	return V.add(e), window.addEventListener("storage", e), () => {
		V.delete(e), window.removeEventListener("storage", e);
	};
}
var ne = () => z;
function W(e) {
	z = e, e || (B = null), H();
}
var G = () => i(U, ne), K = (e = "") => ({
	original: {
		id: `${Date.now()}-${Math.random()}`,
		name: "",
		text: e
	},
	name: "",
	text: e
}), q = ({ original: e, name: t, text: n }) => t !== e.name || n !== e.text, re = () => i(U, () => B);
function ie(e) {
	z && q(z) ? (B = {
		text: e,
		asking: !0
	}, H()) : J(e);
}
function J(e) {
	B = {
		text: e,
		asking: !1
	}, W(K(e));
}
function ae() {
	if (B && !B.asking && z && !q(z)) return W(null);
	B = null, H();
}
function oe(e) {
	e(localStorage), H();
}
function se() {
	try {
		return localStorage.getItem(M);
	} catch {
		return;
	}
}
function Y() {
	i(U, se);
	try {
		return P(localStorage);
	} catch {
		return null;
	}
}
// src/InstructionsView.tsx
function X(e, t) {
	try {
		return oe(t), !0;
	} catch (t) {
		return h.add({
			type: "error",
			title: e,
			description: t instanceof Error ? t.message : String(t)
		}), !1;
	}
}
function Z({ place: e }) {
	let t = Y(), i = G(), [a, o] = r(!1), s = n(null);
	return /* @__PURE__ */ O("div", {
		className: `mx-auto w-full max-w-2xl text-sm ${e === "panel" ? "p-4" : ""}`,
		children: t ? i ? /* @__PURE__ */ O($, {
			draft: i,
			autoFocus: a,
			focusAfter: s
		}) : /* @__PURE__ */ O(ce, {
			items: t,
			open: (e) => {
				o(!0), W(e);
			},
			addButton: s
		}) : /* @__PURE__ */ O(Q, { focusAfter: s })
	});
}
function Q({ focusAfter: e }) {
	return /* @__PURE__ */ k("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ O("p", {
			role: "alert",
			children: "Your saved instructions can’t be read. Nothing was changed. To start again with just the example, delete the saved data."
		}), /* @__PURE__ */ O(j, {
			variant: "destructive-outline",
			title: "Delete all saved instructions?",
			description: "You’ll start again with just the example. You can’t undo this.",
			confirm: "Delete",
			focusAfter: e,
			onConfirm: () => X("Couldn’t delete the saved data", (e) => e.removeItem(M)),
			children: "Delete saved data"
		})]
	});
}
function ce({ items: e, open: t, addButton: n }) {
	return /* @__PURE__ */ k("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ O("p", {
				className: "text-muted-foreground",
				children: "Add one to your message with the button beside the attachment button in a chat. Saved on this device."
			}),
			/* @__PURE__ */ O(a, {
				ref: n,
				type: "button",
				size: "sm",
				onClick: () => t(K()),
				children: "Add instruction"
			}),
			e.length ? /* @__PURE__ */ O("ul", {
				className: "space-y-2",
				children: e.map((e) => /* @__PURE__ */ k("li", {
					className: "flex flex-wrap items-start gap-3 rounded-lg border p-3",
					children: [/* @__PURE__ */ k("div", {
						className: "min-w-48 flex-1",
						children: [/* @__PURE__ */ O("p", {
							className: "font-medium wrap-anywhere",
							children: e.name
						}), /* @__PURE__ */ O("p", {
							className: "line-clamp-3 whitespace-pre-line text-muted-foreground wrap-anywhere",
							children: e.text
						})]
					}), /* @__PURE__ */ k("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ O(a, {
							type: "button",
							size: "sm",
							variant: "outline",
							"aria-label": `Edit ${e.name}`,
							onClick: () => t({
								original: e,
								name: e.name,
								text: e.text
							}),
							children: "Edit"
						}), /* @__PURE__ */ O(j, {
							variant: "destructive-outline",
							"aria-label": `Delete ${e.name}`,
							title: `Delete “${e.name}”?`,
							description: "You can’t undo this.",
							confirm: "Delete",
							focusAfter: n,
							onConfirm: () => X("Couldn’t delete the instruction", (t) => L(t, e.id)),
							children: "Delete"
						})]
					})]
				}, e.id))
			}) : /* @__PURE__ */ O("p", { children: "No saved instructions yet." })
		]
	});
}
function $({ draft: r, autoFocus: i, nameRef: o, focusAfter: s }) {
	let c = t(), { original: l, name: u, text: d } = r, f = n(!1), p = () => {
		f.current = !0, W(null);
	};
	return e(() => () => {
		f.current && s.current?.focus();
	}, [s]), /* @__PURE__ */ k("form", {
		className: "space-y-4",
		"aria-labelledby": `${c}-title`,
		onSubmit: (e) => {
			e.preventDefault();
			let t = {
				id: l.id,
				name: u.trim(),
				text: d
			};
			X("Couldn’t save the instruction", (e) => I(e, t)) && p();
		},
		children: [
			/* @__PURE__ */ O("h3", {
				id: `${c}-title`,
				className: "font-medium",
				children: l.name ? "Edit instruction" : "New instruction"
			}),
			!l.name && !l.text && /* @__PURE__ */ O("p", {
				className: "text-muted-foreground",
				children: "You can also ask an agent in any chat to write one in a code block, which keeps its formatting. Select the text in its reply, then choose “Save as instruction”."
			}),
			/* @__PURE__ */ k("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ O(v, {
					htmlFor: `${c}-name`,
					children: "Name"
				}), /* @__PURE__ */ O(_, {
					id: `${c}-name`,
					...o && { ref: o },
					autoFocus: i,
					value: u,
					onChange: (e) => W({
						...r,
						name: e.target.value
					})
				})]
			}),
			/* @__PURE__ */ k("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ O(v, {
					htmlFor: `${c}-text`,
					children: "Instruction"
				}), /* @__PURE__ */ O(y, {
					id: `${c}-text`,
					rows: 6,
					value: d,
					onChange: (e) => W({
						...r,
						text: e.target.value
					})
				})]
			}),
			/* @__PURE__ */ k("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ O(a, {
					type: "submit",
					size: "sm",
					disabled: !u.trim() || !d.trim(),
					children: "Save"
				}), q(r) ? /* @__PURE__ */ O(j, {
					variant: "outline",
					title: "Discard your changes?",
					description: "What you typed here will be lost.",
					confirm: "Discard",
					cancel: "Keep editing",
					focusAfter: s,
					onConfirm: p,
					children: "Cancel"
				}) : /* @__PURE__ */ O(a, {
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
function le({ environmentId: e, threadId: t, draftId: i, insertTextAtEnd: _, focus: v }) {
	let y = Y(), b = y ? y.length ? null : "No saved instructions yet. Choose Edit instructions to add one." : "Your saved instructions can’t be read. Nothing was changed. Choose Edit instructions to fix this.", [x, S] = r(!1), C = n(!1), w = ({ name: n, text: r }) => {
		let a = t === null ? i : {
			environmentId: e,
			threadId: t
		};
		C.current = a !== null && _(R(g(a), r)), C.current || h.add({
			type: "error",
			title: `“${n}” wasn’t added`,
			description: "Your message can’t be edited right now. Try again in a moment."
		});
	};
	return /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ k(d, {
		onOpenChange: (e) => {
			e && (C.current = !1);
		},
		children: [/* @__PURE__ */ O(te, {
			label: "Saved instructions",
			render: /* @__PURE__ */ O(ee, { render: /* @__PURE__ */ O(a, {
				type: "button",
				variant: "ghost",
				size: "icon-sm",
				"aria-label": "Saved instructions"
			}) }),
			children: /* @__PURE__ */ O("svg", {
				"aria-hidden": !0,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: /* @__PURE__ */ O("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM7 11h10M7 15h6M7 7h8" })
			})
		}), /* @__PURE__ */ k(p, {
			align: "start",
			className: "max-w-72",
			finalFocus: () => !C.current,
			children: [
				b && /* @__PURE__ */ O("p", {
					className: "px-2 py-1 text-sm text-muted-foreground",
					children: b
				}),
				y?.map((e) => /* @__PURE__ */ O(f, {
					onClick: () => w(e),
					children: /* @__PURE__ */ O("span", {
						className: "truncate",
						children: e.name
					})
				}, e.id)),
				/* @__PURE__ */ O(m, {}),
				/* @__PURE__ */ O(f, {
					onClick: () => {
						C.current = !0, S(!0);
					},
					children: "Edit instructions"
				})
			]
		})]
	}), /* @__PURE__ */ O(o, {
		open: x,
		onOpenChange: S,
		children: /* @__PURE__ */ k(l, {
			finalFocus: () => (v(), !1),
			children: [/* @__PURE__ */ O(s, { children: /* @__PURE__ */ O(u, { children: "Saved Instructions" }) }), /* @__PURE__ */ O(c, { children: /* @__PURE__ */ O(Z, { place: "dialog" }) })]
		})
	})] });
}
// src/SelectionDialog.tsx
function ue() {
	let e = re(), t = G(), r = Y(), i = n(null), a = (e) => {
		e || ae();
	};
	return /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ O(A, {
		open: e?.asking === !0,
		onOpenChange: a,
		title: "Replace your unfinished instruction?",
		description: "You have unsaved changes in Saved Instructions. Replacing them with the selected text loses what you typed.",
		confirm: "Replace",
		cancel: "Keep editing",
		onConfirm: () => e && J(e.text),
		finalFocus: () => i.current ?? !0
	}), /* @__PURE__ */ O(o, {
		open: e?.asking === !1,
		onOpenChange: a,
		children: /* @__PURE__ */ k(l, { children: [/* @__PURE__ */ O(s, { children: /* @__PURE__ */ O(u, { children: "Save as instruction" }) }), /* @__PURE__ */ O(c, { children: r ? t && /* @__PURE__ */ O($, {
			draft: t,
			autoFocus: !0,
			nameRef: i,
			focusAfter: i
		}) : /* @__PURE__ */ O(Q, { focusAfter: i }) })] })
	})] });
}
// src/entry.tsx
function de() {
	return {
		id: "saved-instructions",
		Runtime: ue,
		contribute: {
			selectionMenu: [{
				id: "save",
				label: "Save as instruction",
				run: ({ markdown: e }) => ie(e)
			}],
			composerActions: [{
				id: "menu",
				value: le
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


return de;
})(__host("react"),__host("~/components/ui/button"),__host("~/components/ui/dialog"),__host("~/components/ui/menu"),__host("~/components/ui/shared-tooltip"),__host("~/components/ui/toast"),__host("~/composerDraftStore"),__host("~/components/ui/input"),__host("~/components/ui/label"),__host("~/components/ui/textarea"),__host("~/components/ui/alert-dialog"),__host("react/jsx-runtime"));
export default function activate(context) { return __t3PluginFactory(context); }
