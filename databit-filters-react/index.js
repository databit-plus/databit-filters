"use no memo";
import { addEventListener, classList, createComponent, delegateEvents, effect, insert, render, setStyleProperty, template, use } from "solid-js/web";
import { For, Show, batch, createContext, createEffect, createMemo, createSignal, mergeProps, onMount, untrack, useContext } from "solid-js";
import { useEffect, useRef } from "react";
import { jsx } from "react/jsx-runtime";
var _tmpl$$6 = /* @__PURE__ */ template("<span class=dbi-text-fragment>");
function TextFragment(e) {
	let d = createMemo(() => {
		let u = {};
		return e.class.forEach((e) => {
			u[e] = !0;
		}), u;
	});
	return (() => {
		var f = _tmpl$$6(), h = e.ref;
		return typeof h == "function" ? use(h, f) : e.ref = f, insert(f, () => e.value), effect((e) => classList(f, d(), e)), f;
	})();
}
var [defaultValue] = createSignal(void 0), PointerPositionContext = createContext(defaultValue);
function usePointerPositionContext() {
	return useContext(PointerPositionContext);
}
function pointerWithinRect(e, u) {
	let d = e.x > u.offsetLeft && e.x < u.offsetLeft + u.offsetWidth, f = e.y > u.offsetTop && e.y < u.offsetTop + u.offsetHeight;
	return d && f;
}
var MessageBoxContext = createContext(() => {});
function useMessageBoxContext() {
	return useContext(MessageBoxContext);
}
function HoverableTextFragment(e) {
	let u, [f, p] = createSignal(!1), m = createMemo(() => (f(), u === void 0 ? {
		offsetTop: 0,
		offsetLeft: 0,
		offsetWidth: 0,
		offsetHeight: 0
	} : {
		offsetTop: u.offsetTop,
		offsetLeft: u.offsetLeft,
		offsetWidth: u.offsetWidth,
		offsetHeight: u.offsetHeight
	})), h = usePointerPositionContext(), g = createMemo(() => {
		let e = h();
		return e === void 0 ? !1 : pointerWithinRect(e, m());
	}), _ = createMemo(() => {
		let u = e.class;
		return g() ? [...u, "dbi-pointer-over"] : u;
	}), v = useMessageBoxContext();
	return createEffect(() => {
		let u = m(), d = e.messages;
		g() ? v({
			x: u.offsetLeft,
			y: u.offsetTop + u.offsetHeight,
			messages: d
		}) : v(void 0);
	}), onMount(() => {
		p(!0);
	}), createComponent(TextFragment, {
		ref(e) {
			var d = u;
			typeof d == "function" ? d(e) : u = e;
		},
		get class() {
			return _();
		},
		get value() {
			return e.value;
		}
	});
}
var _tmpl$$5 = /* @__PURE__ */ template("<div class=dbi-text-line>");
function TextLine(e) {
	return (() => {
		var u = _tmpl$$5();
		return insert(u, createComponent(For, {
			get each() {
				return e.line;
			},
			children: (e) => e.messages === void 0 ? createComponent(TextFragment, {
				get class() {
					return e.classes;
				},
				get value() {
					return e.value;
				}
			}) : createComponent(HoverableTextFragment, {
				get class() {
					return e.classes;
				},
				get value() {
					return e.value;
				},
				get messages() {
					return e.messages;
				}
			})
		})), u;
	})();
}
var _tmpl$$4 = /* @__PURE__ */ template("<div class=dbi-scrollable-container>");
function ScrollableContainer(u) {
	let d, f = mergeProps({ onScroll: () => {} }, u);
	return (() => {
		var u = _tmpl$$4();
		return addEventListener(u, "scroll", () => {
			f.onScroll({
				scrollLeft: d?.scrollLeft || 0,
				scrollTop: d?.scrollTop || 0
			});
		}), use((e) => {
			d = e, f.ref(e);
		}, u), insert(u, () => f.children), u;
	})();
}
function caretPosition({ source: e, selectionStart: u }) {
	let d = e.substring(0, u).split("\n");
	return {
		lineno: d.length - 1,
		offset: d.at(-1).length
	};
}
function cssVarValueToNumber(e) {
	return Number(e.split("px").join("").trim());
}
function isIOS() {
	let e = navigator.userAgent.toLocaleLowerCase();
	return e.includes("iphone") || e.includes("ipad") || e.includes("ipod");
}
function detectSafariVersion() {
	let e = navigator.userAgent.match(/\d+\_\d+(_\d+)?/g);
	return !e || e?.length === 0 ? {
		version: "unknown",
		major: 0
	} : {
		version: e[0],
		major: Number(e[0].split("_")[0])
	};
}
function detectBrowser() {
	return isIOS() ? {
		os: "ios",
		browser: "safari",
		version: detectSafariVersion()
	} : {
		os: "unknown",
		browser: "unknown",
		version: {
			version: "unknown",
			major: 0
		}
	};
}
var _tmpl$$3 = /* @__PURE__ */ template("<textarea spellcheck=false class=dbi-text-area>");
function TextArea(e) {
	let u, d = mergeProps({ completionBoxOpened: !1 }, e), f = "", p = createMemo(() => {
		let e = detectBrowser();
		return !(e.os === "ios" && e.browser === "safari" && e.version.major < 18);
	});
	createEffect(() => {
		let e = d.value;
		e !== u.value && (u.value = e || "", f = e || "");
	});
	function m(e) {}
	function h() {
		let e = u.value;
		e !== f && (d.onValueChange(u.value), p() || y()), f = e;
	}
	function g() {}
	function _(e) {
		!p && (e.key === "ArrowLeft" || e.key === "ArrowRight") && y(), (e.key === " " || e.key === "Unidentified") && e.ctrlKey && d.onShowCompletionBox !== void 0 ? (e.preventDefault(), d.onShowCompletionBox()) : e.key === "Escape" && d.onHideCompletionBox !== void 0 && (e.preventDefault(), d.onHideCompletionBox()), d.completionBoxOpened && d.onCompletionBoxEvent && (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "Enter") && (e.preventDefault(), d.onCompletionBoxEvent(e)), d.onShowCompletionBox && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== " " && e.key !== "Enter" && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "Escape" && e.key !== "Shift" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowDown" && e.key !== "ArrowLeft" && e.key !== "Alt" && e.key !== "Meta" && d.onShowCompletionBox();
	}
	function y() {
		let e = {
			selectionStart: u.selectionStart,
			selectionEnd: u.selectionEnd
		};
		d.onSelectionChange(e);
	}
	function b(e) {
		d.onHideCompletionBox && d.onHideCompletionBox(), d.onBlur && d.onBlur(e);
	}
	function x() {
		p || y();
	}
	return (() => {
		var e = _tmpl$$3();
		e.$$click = x, e.addEventListener("blur", b), e.addEventListener("selectionchange", y), e.$$keydown = _, e.$$keyup = g, e.$$input = h, e.$$beforeinput = m;
		var d = u;
		return typeof d == "function" ? use(d, e) : u = e, e;
	})();
}
delegateEvents([
	"beforeinput",
	"input",
	"keyup",
	"keydown",
	"click"
]);
function defaultCompletionHandler(e) {}
var _tmpl$$2 = /* @__PURE__ */ template("<div class=dbi-completion-box--empty-message>"), _tmpl$2$2 = /* @__PURE__ */ template("<div class=dbi-completion-box>"), _tmpl$3$1 = /* @__PURE__ */ template("<div class=dbi-completion-box--completion>");
function CompletionBox(u) {
	let f, h = mergeProps({
		emptyMessage: "No completions available",
		onCompletion: defaultCompletionHandler
	}, u), [_, x] = createSignal(0);
	function S() {
		let e = _();
		e * 18 < f.scrollTop && (f.scrollTop = e * 18), e * 18 > f.scrollTop + 162 && (f.scrollTop = e * 18 - 162);
	}
	function C(e) {
		let u = _();
		e.key === "ArrowUp" ? (x(u > 0 ? (e) => e - 1 : Math.max(h.completions.length, 1) - 1), S()) : e.key === "ArrowDown" ? (u < h.completions.length - 1 ? x((e) => e + 1) : x(0), S()) : e.key === "Enter" && h.completions[u] && h.onCompletion(h.completions[u]);
	}
	return createEffect(() => {
		h.completions, untrack(() => {
			x(0);
		});
	}), onMount(() => {
		h.getKeyboardHandler && h.getKeyboardHandler(C);
	}), (() => {
		var u = _tmpl$2$2(), x = f;
		return typeof x == "function" ? use(x, u) : f = u, insert(u, createComponent(For, {
			get each() {
				return h.completions;
			},
			children: (u, d) => (() => {
				var f = _tmpl$3$1();
				return addEventListener(f, "mousedown", (e) => {
					e.preventDefault(), h.onCompletion(u);
				}), insert(f, () => u.value), effect(() => f.classList.toggle("active", _() === d())), f;
			})()
		}), null), insert(u, createComponent(Show, {
			get when() {
				return h.completions.length === 0;
			},
			get children() {
				var e = _tmpl$$2();
				return insert(e, () => h.emptyMessage), e;
			}
		}), null), effect((e) => {
			var d = `${h.x}px`, f = `${h.y}px`;
			return d !== e.e && setStyleProperty(u, "left", e.e = d), f !== e.t && setStyleProperty(u, "top", e.t = f), e;
		}, {
			e: void 0,
			t: void 0
		}), u;
	})();
}
var canvasEl = null, ctx = null;
function completionBoxPosition({ source: e, selectionStart: u, font: d, lineHeight: f }) {
	canvasEl === null && (canvasEl = document.createElement("canvas"), ctx = canvasEl.getContext("2d")), ctx.font = d;
	let p = caretPosition({
		source: e,
		selectionStart: u
	}), m = e.substring(u - p.offset, u);
	return {
		x: ctx.measureText(m).width,
		y: f * p.lineno
	};
}
function defaultParser({ source: e }) {
	return e.split("\n").map((e) => [{
		value: e,
		classes: []
	}]);
}
function defaultCodeCompletionHandler(e) {
	return [];
}
function defaultOnValueChange$1(e) {}
var _tmpl$$1 = /* @__PURE__ */ template("<div class=dbi-message-box--empty-message>"), _tmpl$2$1 = /* @__PURE__ */ template("<div class=dbi-message-box>"), _tmpl$3 = /* @__PURE__ */ template("<div class=dbi-message-box--message>");
function MessageBox(e) {
	let u = mergeProps({ emptyMessage: "No messages" }, e);
	return (() => {
		var e = _tmpl$2$1();
		return insert(e, createComponent(For, {
			get each() {
				return u.messages;
			},
			children: (e) => (() => {
				var u = _tmpl$3();
				return insert(u, e), u;
			})()
		}), null), insert(e, createComponent(Show, {
			get when() {
				return u.messages.length === 0;
			},
			get children() {
				var e = _tmpl$$1();
				return insert(e, () => u.emptyMessage), e;
			}
		}), null), effect((d) => {
			var f = `${u.x}px`, p = `${u.y}px`;
			return f !== d.e && setStyleProperty(e, "left", d.e = f), p !== d.t && setStyleProperty(e, "top", d.t = p), d;
		}, {
			e: void 0,
			t: void 0
		}), e;
	})();
}
var _tmpl$$7 = /* @__PURE__ */ template("<div class=dbi-text-container>"), _tmpl$2$3 = /* @__PURE__ */ template("<div class=dbi-container>");
function Input(f) {
	let h, g, _ = mergeProps({
		placeholder: "",
		onCodeCompletion: defaultCodeCompletionHandler,
		parser: defaultParser,
		onValueChange: defaultOnValueChange$1
	}, f), [S, E] = createSignal(!1), [D, O] = createSignal(f.value || ""), [k, A] = createSignal({
		selectionStart: 0,
		selectionEnd: 0
	}), [j, M] = createSignal([]), [N, P] = createSignal({
		scrollLeft: 0,
		scrollTop: 0
	}), [F, I] = createSignal(!1), [L, R] = createSignal(void 0), [z, B] = createSignal([]), [V, H] = createSignal(void 0), [U, W] = createSignal(!1), [G, K] = createSignal(void 0);
	function q(e) {
		H(e);
	}
	let J = createMemo(() => {
		if (S(), h === void 0) return "12px Consolas, 'Courier New', Courier, monospace";
		let e = getComputedStyle(h);
		return `${e.getPropertyValue("--dbi-text-font-size")} ${e.getPropertyValue("--dbi-text-font-family")}`;
	}), Y = createMemo(() => (S(), h === void 0 ? 18 : cssVarValueToNumber(getComputedStyle(h).getPropertyValue("--dbi-text-line-height")))), X = createMemo(() => completionBoxPosition({
		source: untrack(() => D()),
		selectionStart: k().selectionStart,
		font: untrack(() => J()),
		lineHeight: untrack(() => Y())
	})), Z = createMemo(() => {
		let e = {};
		return f.class && f.class.forEach((u) => {
			e[u] = !0;
		}), e;
	});
	function Q(e) {
		A(e), M(_.onCodeCompletion({
			source: D(),
			selectionStart: e.selectionStart,
			selectionEnd: e.selectionEnd
		}));
	}
	createEffect(() => {
		let e = D();
		untrack(() => {
			B(_.parser({ source: e })), _.onValueChange(e);
		});
	});
	function $(e) {
		let u = D(), d = u.slice(0, e.begin), f = u.slice(e.end, u.length);
		batch(() => {
			O(d + e.value + f), W(!1);
		});
	}
	return createEffect(() => {
		let e = _.value;
		e !== void 0 && O(e);
	}), onMount(() => {
		let e = k();
		M(_.onCodeCompletion({
			source: D(),
			selectionStart: e.selectionStart,
			selectionEnd: e.selectionEnd
		})), E(!0);
	}), createComponent(MessageBoxContext.Provider, {
		value: q,
		get children() {
			return createComponent(PointerPositionContext.Provider, {
				value: L,
				get children() {
					var f = _tmpl$2$3(), x = h;
					return typeof x == "function" ? use(x, f) : h = f, insert(f, createComponent(ScrollableContainer, {
						ref(e) {
							var u = g;
							typeof u == "function" ? u(e) : g = e;
						},
						onScroll: (e) => {
							P({
								scrollLeft: e.scrollLeft,
								scrollTop: e.scrollTop
							});
						},
						get children() {
							var u = _tmpl$$7();
							return addEventListener(u, "mouseout", () => {
								I(!1), R(void 0);
							}), addEventListener(u, "mousemove", (e) => {
								untrack(() => !F()) || R({
									x: e.offsetX,
									y: e.offsetY
								});
							}), addEventListener(u, "mouseover", () => {
								I(!0);
							}), insert(u, createComponent(Show, {
								get when() {
									return D() !== "";
								},
								get fallback() {
									return createComponent(TextLine, { get line() {
										return [{
											value: _.placeholder,
											classes: ["dbi-placeholder"]
										}];
									} });
								},
								get children() {
									return createComponent(For, {
										get each() {
											return z();
										},
										children: (e) => createComponent(TextLine, { line: e })
									});
								}
							}), null), insert(u, createComponent(TextArea, {
								get value() {
									return D();
								},
								get completionBoxOpened() {
									return U();
								},
								onValueChange: (e) => {
									O(e);
								},
								onSelectionChange: Q,
								onShowCompletionBox: () => W(!0),
								onHideCompletionBox: () => W(!1),
								onCompletionBoxEvent: (e) => {
									let u = G();
									u !== void 0 && u(e);
								},
								get onBlur() {
									return _.onBlur;
								}
							}), null), u;
						}
					}), null), insert(f, createComponent(Show, {
						get when() {
							return U();
						},
						get children() {
							return createComponent(CompletionBox, {
								get x() {
									return g.offsetLeft + X().x - N().scrollLeft;
								},
								get y() {
									return g.offsetTop + X().y + Y() - N().scrollTop;
								},
								get completions() {
									return j();
								},
								onCompletion: $,
								getKeyboardHandler: (e) => {
									K(() => e);
								}
							});
						}
					}), null), insert(f, createComponent(Show, {
						get when() {
							return V() !== void 0;
						},
						get children() {
							return createComponent(MessageBox, {
								get messages() {
									return V().messages;
								},
								get x() {
									return g.offsetLeft + V().x - N().scrollLeft;
								},
								get y() {
									return g.offsetTop + V().y - N().scrollTop;
								}
							});
						}
					}), null), effect((e) => classList(f, Z(), e)), f;
				}
			});
		}
	});
}
function defaultVariableCompletionsFn() {
	return [];
}
function defaultValueCompletionsFn() {
	return [];
}
function defaultOnValueChange() {}
var defaultFiltersProps = {
	value: "",
	placeholder: "",
	errorMessage: "Error in filters: hover the underlined areas to see more details.",
	variables: {},
	onValueChange: defaultOnValueChange,
	valueCompletionsFn: defaultValueCompletionsFn,
	variableCompletionsFn: defaultVariableCompletionsFn
}, SyntaxKind = /* @__PURE__ */ function(e) {
	return e[e.Error = 0] = "Error", e[e.ParenOpen = 1] = "ParenOpen", e[e.ParenClose = 2] = "ParenClose", e[e.Identifier = 3] = "Identifier", e[e.Operator = 4] = "Operator", e[e.EOF = 5] = "EOF", e[e.String = 6] = "String", e[e.Integer = 7] = "Integer", e[e.Float = 8] = "Float", e[e.Boolean = 9] = "Boolean", e[e.PropertyAccessor = 10] = "PropertyAccessor", e[e.Whitespace = 11] = "Whitespace", e[e.LogicOperator = 12] = "LogicOperator", e;
}({});
function isWhitespace(e) {
	return e === " " || e === "	" || e === "\n" || e === "\r";
}
function isDigit(e) {
	return e >= "0" && e <= "9" && e.length === 1;
}
function isAlpha(e) {
	return (e >= "a" && e <= "z" || e >= "A" && e <= "Z") && e.length === 1;
}
var Scanner = class {
	constructor() {
		this.source = "", this.tokens = [], this.pos = 0, this.logicOperators = [
			"or",
			"OR",
			"and",
			"AND"
		], this.operators = [
			"=",
			"!=",
			">",
			">=",
			"<",
			"<="
		], this.booleans = ["true", "false"], this.operatorFirstCharacters = [], this.operatorSymbolicCharacters = [];
	}
	setupOperatorsFirstCharacters() {
		this.operatorFirstCharacters = this.operators.map((e) => e[0]);
	}
	setupOperatorsSymbolicCharacters() {
		this.operatorSymbolicCharacters = [], this.operators.forEach((e) => {
			this.operatorSymbolicCharacters.push(...Array.from(e));
		});
	}
	setup(e) {
		this.source = e, this.tokens = [], this.pos = 0, this.setupOperatorsFirstCharacters(), this.setupOperatorsSymbolicCharacters();
	}
	currentPosition() {
		return this.pos;
	}
	current() {
		return this.source[this.currentPosition()];
	}
	peek() {
		return this.source[this.peekPosition()];
	}
	peekPosition() {
		return this.currentPosition() + 1;
	}
	advancePosition() {
		return ++this.pos;
	}
	eat() {
		let e = this.currentPosition();
		return this.advancePosition(), e;
	}
	slice(e, u) {
		return this.source.slice(e, u);
	}
	getLastToken() {
		return this.tokens.length === 0 ? null : this.tokens[this.tokens.length - 1];
	}
	createToken(e, u, d) {
		return {
			syntaxKind: e,
			begin: u,
			end: d,
			value: this.slice(u, d)
		};
	}
	pushToken(e, u, d) {
		let f = this.createToken(e, u, d);
		return this.tokens.push(f), f;
	}
	isFinished() {
		return this.currentPosition() === this.source.length;
	}
	isLogicOperator(e) {
		return this.logicOperators.includes(e);
	}
	isOperatorFirstCharacter(e) {
		return this.operatorFirstCharacters.includes(e);
	}
	isOperatorSymbolicCharacter(e) {
		return this.operatorSymbolicCharacters.includes(e);
	}
	isIdentifierFirstCharacter(e) {
		return isAlpha(e) || e === "_";
	}
	isIdentifierCharacter(e) {
		return isAlpha(e) || isDigit(e) || e === "_";
	}
	isBooleanValue(e) {
		return this.booleans.includes(e);
	}
	scanWhitespace() {
		let e = this.currentPosition();
		for (this.advancePosition(); isWhitespace(this.current());) this.advancePosition();
		this.pushToken(SyntaxKind.Whitespace, e, this.currentPosition());
	}
	scanEOF() {
		let e = this.currentPosition(), u = this.currentPosition();
		this.pushToken(SyntaxKind.EOF, e, u);
	}
	scanError() {
		let e = this.current(), u = this.currentPosition(), d = this.advancePosition(), f = this.getLastToken();
		f !== null && f.syntaxKind === SyntaxKind.Error ? (f.end = d, f.value += e) : this.pushToken(SyntaxKind.Error, u, d);
	}
	scanParenOpen() {
		let e = this.currentPosition(), u = this.advancePosition();
		this.pushToken(SyntaxKind.ParenOpen, e, u);
	}
	scanParenClose() {
		let e = this.currentPosition(), u = this.advancePosition();
		this.pushToken(SyntaxKind.ParenClose, e, u);
	}
	scanString() {
		let e = this.current(), u = this.currentPosition();
		this.advancePosition();
		let d = !1;
		for (; !this.isFinished();) {
			let u = this.current();
			if (u === "\"" && e !== "\\") {
				this.advancePosition(), d = !0;
				break;
			}
			e = u, this.advancePosition();
		}
		let f = this.currentPosition();
		d ? this.pushToken(SyntaxKind.String, u, f) : this.pushToken(SyntaxKind.Error, u, f);
	}
	scanNumberBase10() {
		let e = this.currentPosition();
		this.advancePosition();
		let u = 0, d = !1;
		for (; isDigit(this.current()) || this.current() === ".";) this.current() === "." ? (++u, d = !0) : d = !1, this.advancePosition();
		u === 0 && !d ? this.pushToken(SyntaxKind.Integer, e, this.currentPosition()) : u === 1 && !d ? this.pushToken(SyntaxKind.Float, e, this.currentPosition()) : this.pushToken(SyntaxKind.Error, e, this.currentPosition());
	}
	scanIdentifier() {
		let e = this.currentPosition();
		for (this.advancePosition(); this.isIdentifierCharacter(this.current());) this.advancePosition();
		let u = this.currentPosition(), d = this.slice(e, u);
		this.isLogicOperator(d) ? this.pushToken(SyntaxKind.LogicOperator, e, u) : this.isBooleanValue(d) ? this.pushToken(SyntaxKind.Boolean, e, u) : this.pushToken(SyntaxKind.Identifier, e, u);
	}
	scanOperator() {
		let e = this.currentPosition();
		for (; this.isOperatorSymbolicCharacter(this.current());) this.advancePosition();
		let u = this.currentPosition(), d = this.slice(e, u);
		this.operators.includes(d) ? this.pushToken(SyntaxKind.Operator, e, u) : this.pushToken(SyntaxKind.Error, e, u);
	}
	scan(e) {
		for (this.setup(e); !this.isFinished();) {
			let e = this.current();
			isWhitespace(e) ? this.scanWhitespace() : e === "(" ? this.scanParenOpen() : e === ")" ? this.scanParenClose() : e === "\"" ? this.scanString() : isDigit(e) && e !== "0" ? this.scanNumberBase10() : this.isIdentifierFirstCharacter(e) ? this.scanIdentifier() : this.isOperatorFirstCharacter(e) ? this.scanOperator() : this.scanError();
		}
		return this.scanEOF(), this.tokens;
	}
}, NodeKind = /* @__PURE__ */ function(e) {
	return e[e.Error = 0] = "Error", e[e.Root = 1] = "Root", e[e.SingleCondition = 2] = "SingleCondition", e[e.Identifier = 3] = "Identifier", e[e.Operator = 4] = "Operator", e[e.Value = 5] = "Value", e[e.Group = 6] = "Group", e[e.BinaryOperation = 7] = "BinaryOperation", e[e.LogicOperator = 8] = "LogicOperator", e[e.ParenOpen = 9] = "ParenOpen", e[e.ParenClose = 10] = "ParenClose", e;
}({});
function isToken(e) {
	return "syntaxKind" in e;
}
function isErrorNode(e) {
	return "kind" in e && e.kind === NodeKind.Error;
}
function isBinaryOperationNode(e) {
	return "kind" in e && e.kind === NodeKind.BinaryOperation;
}
function isLogicOperatorNode(e) {
	return "kind" in e && e.kind === NodeKind.LogicOperator;
}
function emptyRootNode(e = 0, u = 0) {
	return {
		kind: NodeKind.Root,
		begin: e,
		end: u,
		children: []
	};
}
var ValueTypeKind = /* @__PURE__ */ function(e) {
	return e.Integer = "integer", e.Float = "float", e.String = "string", e.Boolean = "boolean", e;
}({}), Parser = class {
	constructor() {
		this.tokens = [], this.pos = 0, this.logicalOperatorPrecedence = [["or", "OR"], ["and", "AND"]];
	}
	setup(e) {
		this.tokens = e.filter((e) => e.syntaxKind !== SyntaxKind.Whitespace), this.pos = 0;
	}
	currentPosition() {
		return this.pos;
	}
	current() {
		return this.tokens[this.currentPosition()];
	}
	peek() {
		return this.tokens[this.peekPosition()];
	}
	peekPosition() {
		let e = this.currentPosition();
		return e < this.tokens.length - 1 ? e + 1 : e;
	}
	advancePosition() {
		return this.pos < this.tokens.length - 1 && ++this.pos, this.pos;
	}
	eat(e) {
		return this.eatOneOf(e);
	}
	eatOneOf(...e) {
		let u = this.current();
		return this.advancePosition(), e.includes(u.syntaxKind) ? u : {
			kind: NodeKind.Error,
			begin: u.begin,
			end: u.end,
			message: `Unexpected token of type ${SyntaxKind[u.syntaxKind]}: ${u.value}`,
			value: u.value
		};
	}
	createIdentifierNode(e) {
		return {
			kind: NodeKind.Identifier,
			begin: e.begin,
			end: e.end,
			value: e.value,
			valueType: void 0
		};
	}
	createOperatorNode(e) {
		return {
			kind: NodeKind.Operator,
			begin: e.begin,
			end: e.end,
			value: e.value
		};
	}
	createValueNode(e) {
		let u = ValueTypeKind.Integer;
		switch (e.syntaxKind) {
			case SyntaxKind.Integer:
				u = ValueTypeKind.Integer;
				break;
			case SyntaxKind.Float:
				u = ValueTypeKind.Float;
				break;
			case SyntaxKind.String:
				u = ValueTypeKind.String;
				break;
			case SyntaxKind.Boolean:
				u = ValueTypeKind.Boolean;
				break;
			default: return {
				kind: NodeKind.Error,
				begin: e.begin,
				end: e.end,
				message: `Invalid token for value type: ${e.value}`,
				value: e.value
			};
		}
		return {
			kind: NodeKind.Value,
			begin: e.begin,
			end: e.end,
			value: e.value,
			valueTypeKind: u
		};
	}
	createParenOpenNode(e) {
		return {
			kind: NodeKind.ParenOpen,
			begin: e.begin,
			end: e.end,
			value: e.value
		};
	}
	createParenCloseNode(e) {
		return {
			kind: NodeKind.ParenClose,
			begin: e.begin,
			end: e.end,
			value: e.value
		};
	}
	getLogicalOperatorPrecedence(e) {
		for (let u = 0; u < this.logicalOperatorPrecedence.length; ++u) if (this.logicalOperatorPrecedence[u].includes(e)) return u;
		return -1;
	}
	parseSingleCondition(e, u) {
		let d = this.eat(SyntaxKind.Operator), f = this.eatOneOf(SyntaxKind.Integer, SyntaxKind.Float, SyntaxKind.String, SyntaxKind.Boolean), p = isToken(e) ? this.createIdentifierNode(e) : e, m = isToken(d) ? this.createOperatorNode(d) : d, h = isToken(f) ? this.createValueNode(f) : f;
		return {
			kind: NodeKind.SingleCondition,
			begin: e.begin,
			end: f.end,
			left: p,
			operator: m,
			right: h
		};
	}
	parseGroup(e, u) {
		let d = this.parseExpression(u), f = this.eat(SyntaxKind.ParenClose);
		return {
			kind: NodeKind.Group,
			begin: e.begin,
			end: f.end,
			parenOpen: this.createParenOpenNode(e),
			children: [d],
			parenClose: isToken(f) ? this.createParenCloseNode(f) : f
		};
	}
	parseLogicOperator(e) {
		let u = this.eat(SyntaxKind.LogicOperator);
		return isErrorNode(u) ? u : {
			kind: NodeKind.LogicOperator,
			begin: u.begin,
			end: u.end,
			value: u.value
		};
	}
	parseBinaryOperation(e, u) {
		let d = this.parseLogicOperator(u), f = u.binaryOperationMinimumPrecedence;
		isLogicOperatorNode(d) && (f = this.getLogicalOperatorPrecedence(d.value));
		let p = this.parseExpression({
			...u,
			binaryOperationMinimumPrecedence: f
		}), m = !1;
		if (isLogicOperatorNode(d) && isBinaryOperationNode(p) && isLogicOperatorNode(p.operator) && (m = this.getLogicalOperatorPrecedence(d.value) > this.getLogicalOperatorPrecedence(p.operator.value)), m && isBinaryOperationNode(p)) {
			let u = e.begin, f = p.left.end, m = p.right.end;
			return p.left = {
				kind: NodeKind.BinaryOperation,
				begin: u,
				end: f,
				left: e,
				operator: d,
				right: p.left
			}, p.begin = u, p.end = m, p;
		}
		return {
			kind: NodeKind.BinaryOperation,
			begin: e.begin,
			end: p.end,
			left: e,
			operator: d,
			right: p
		};
	}
	parseExpression(e) {
		let u = this.eatOneOf(SyntaxKind.Identifier, SyntaxKind.ParenOpen);
		if (isErrorNode(u)) return u;
		let d = {
			kind: NodeKind.Error,
			begin: u.begin,
			end: u.end,
			value: u.value,
			message: `[parseExpression()] Unexpected syntax kind ${SyntaxKind[u.syntaxKind]}`
		};
		switch (u.syntaxKind) {
			case SyntaxKind.Identifier:
				d = this.parseSingleCondition(u, {
					...e,
					binaryOperationMinimumPrecedence: -1
				});
				break;
			case SyntaxKind.ParenOpen:
				d = this.parseGroup(u, {
					...e,
					binaryOperationMinimumPrecedence: -1
				});
				break;
		}
		return this.current().syntaxKind === SyntaxKind.LogicOperator ? this.parseBinaryOperation(d, e) : d;
	}
	parse(e) {
		this.setup(e);
		let u = { binaryOperationMinimumPrecedence: -1 };
		if (this.tokens.length === 1 && this.current().syntaxKind === SyntaxKind.EOF) return emptyRootNode(e.at(0).begin, e.at(-1).end);
		let d = [], f = this.parseExpression(u);
		d.push(f);
		let p = this.eat(SyntaxKind.EOF);
		return isErrorNode(p) && d.push(p), {
			kind: NodeKind.Root,
			begin: e.at(0).begin,
			end: e.at(-1).end,
			children: d
		};
	}
}, NodeVisitor = class {
	visitNode(e, u) {
		switch (e.kind) {
			case NodeKind.Root: return this.visitRootNode(e, u);
			case NodeKind.Identifier: return this.visitIdentifierNode(e, u);
			case NodeKind.Operator: return this.visitOperatorNode(e, u);
			case NodeKind.Value: return this.visitValueNode(e, u);
			case NodeKind.SingleCondition: return this.visitSingleConditionNode(e, u);
			case NodeKind.Group: return this.visitGroupNode(e, u);
			case NodeKind.BinaryOperation: return this.visitBinaryOperationNode(e, u);
			case NodeKind.LogicOperator: return this.visitLogicOperatorNode(e, u);
			case NodeKind.ParenOpen: return this.visitParenOpenNode(e, u);
			case NodeKind.ParenClose: return this.visitParenCloseNode(e, u);
			case NodeKind.Error: return this.visitErrorNode(e, u);
		}
	}
}, CompletionKind = /* @__PURE__ */ function(e) {
	return e[e.Variable = 0] = "Variable", e[e.Operator = 1] = "Operator", e[e.StringValue = 2] = "StringValue", e[e.IntegerValue = 3] = "IntegerValue", e[e.FloatValue = 4] = "FloatValue", e[e.LogicOperator = 5] = "LogicOperator", e;
}({}), CodeCompletionHintsVisitor = class extends NodeVisitor {
	constructor(...e) {
		super(...e), this.pos = 0;
	}
	atBegin(e) {
		return this.pos === e.begin;
	}
	atEnd(e) {
		return this.pos === e.end;
	}
	inside(e) {
		return this.pos > e.begin && this.pos < e.end;
	}
	touches(e) {
		return this.pos >= e.begin && this.pos <= e.end;
	}
	beforeBegin(e) {
		return this.pos < e.begin;
	}
	afterEnd(e) {
		return this.pos > e.end;
	}
	visitRootNode(e, u) {
		if (this.atBegin(e)) {
			u.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (this.touches(e) && e.children.length === 0) {
			u.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (e.children.length > 0 && this.beforeBegin(e.children[0])) {
			u.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		e.children.forEach((e, d) => {
			this.touches(e) && (u.expectedKind = d === 0 ? void 0 : CompletionKind.LogicOperator, this.visitNode(e, u));
		});
		let d = e.children.at(-1);
		if (this.atEnd(e) && (!d || d && !this.atEnd(d))) {
			u.completionHintMap.set(CompletionKind.LogicOperator, {
				kind: CompletionKind.LogicOperator,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
	}
	visitSingleConditionNode(e, u) {
		u.currentVariableName = void 0, this.touches(e.left) && (u.expectedKind = CompletionKind.Variable, this.visitNode(e.left, u)), this.afterEnd(e.left) && this.beforeBegin(e.operator) && u.completionHintMap.set(CompletionKind.Operator, {
			kind: CompletionKind.Operator,
			variable: u.currentVariableName || "",
			value: "",
			begin: this.pos,
			end: e.operator.end
		}), this.touches(e.operator) && (this.visitNode(e.left, u), u.expectedKind = CompletionKind.Operator, this.visitNode(e.operator, u)), this.touches(e.right) && !this.atBegin(e.operator) && (this.visitNode(e.left, u), this.visitNode(e.operator, u), u.expectedKind = CompletionKind.StringValue, this.visitNode(e.right, u)), u.currentVariableName = void 0;
	}
	visitIdentifierNode(e, u) {
		u.currentVariableName = e.value, this.touches(e) && u.completionHintMap.set(CompletionKind.Variable, {
			kind: CompletionKind.Variable,
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitOperatorNode(e, u) {
		this.touches(e) && u.completionHintMap.set(CompletionKind.Operator, {
			kind: CompletionKind.Operator,
			variable: u.currentVariableName || "",
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitValueNode(e, u) {
		this.touches(e) && u.completionHintMap.set(CompletionKind.StringValue, {
			kind: CompletionKind.StringValue,
			variable: u.currentVariableName || "",
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitErrorNode(e, u) {
		if (this.touches(e)) switch (u.expectedKind) {
			case CompletionKind.Variable:
				u.completionHintMap.set(CompletionKind.Variable, {
					kind: CompletionKind.Variable,
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
			case CompletionKind.Operator:
				u.completionHintMap.set(CompletionKind.Operator, {
					kind: CompletionKind.Operator,
					variable: u.currentVariableName || "",
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
			case CompletionKind.IntegerValue:
			case CompletionKind.FloatValue:
			case CompletionKind.StringValue:
				u.completionHintMap.set(CompletionKind.StringValue, {
					kind: CompletionKind.StringValue,
					variable: u.currentVariableName || "",
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
			case CompletionKind.LogicOperator:
				u.completionHintMap.set(CompletionKind.LogicOperator, {
					kind: CompletionKind.LogicOperator,
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
		}
	}
	visitGroupNode(e, u) {
		if (this.atBegin(e)) {
			u.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (this.atEnd(e.parenOpen) && u.completionHintMap.set(CompletionKind.Variable, {
			kind: CompletionKind.Variable,
			value: "",
			begin: this.pos,
			end: this.pos
		}), e.children.length > 0 && this.beforeBegin(e.children[0])) {
			u.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (e.children.length > 0 && this.afterEnd(e.children.at(-1)) && !this.atEnd(e)) {
			u.completionHintMap.set(CompletionKind.LogicOperator, {
				kind: CompletionKind.LogicOperator,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		e.children.forEach((e) => {
			this.touches(e) && this.visitNode(e, u);
		}), this.atBegin(e.parenClose) && !(e.children.length > 0 && this.atBegin(e.children.at(-1)) && this.atEnd(e.children.at(-1))) && u.completionHintMap.set(CompletionKind.LogicOperator, {
			kind: CompletionKind.LogicOperator,
			value: "",
			begin: this.pos,
			end: this.pos
		});
	}
	visitBinaryOperationNode(e, u) {
		if (this.touches(e.left) && this.visitNode(e.left, u), this.touches(e.operator) && this.visitNode(e.operator, u), this.atBegin(e.right) && this.atEnd(e.right) && (u.expectedKind = CompletionKind.Variable), this.touches(e.right) && !this.atEnd(e.operator)) u.expectedKind = CompletionKind.Variable, this.visitNode(e.right, u);
		else if (this.afterEnd(e.operator) && this.beforeBegin(e.right)) {
			u.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
	}
	visitLogicOperatorNode(e, u) {
		u.completionHintMap.set(CompletionKind.LogicOperator, {
			kind: CompletionKind.LogicOperator,
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitParenOpenNode(e, u) {}
	visitParenCloseNode(e, u) {}
	visit(e, u) {
		let d = {
			completionHintMap: /* @__PURE__ */ new Map(),
			currentVariableName: void 0,
			expectedKind: CompletionKind.Variable
		};
		return this.pos = u, this.visitNode(e, d), [...d.completionHintMap.values()];
	}
}, CodeCompletions = class {
	constructor() {
		this.variableCompletionsFn = () => [], this.valueCompletionsFn = () => [], this.operatorCompletionsFn = () => [], this.logicOperatorCompletionsFn = () => [];
	}
	get(e) {
		let u = [];
		return e.forEach((e) => {
			let d = [];
			switch (e.kind) {
				case CompletionKind.Variable:
					d = this.variableCompletionsFn(e.value);
					break;
				case CompletionKind.FloatValue:
				case CompletionKind.IntegerValue:
				case CompletionKind.StringValue:
					d = this.valueCompletionsFn(e.value, e.variable);
					break;
				case CompletionKind.Operator:
					d = this.operatorCompletionsFn(e.value, e.variable);
					break;
				case CompletionKind.LogicOperator:
					d = this.logicOperatorCompletionsFn(e.value);
					break;
			}
			d.forEach((d) => {
				u.push({
					begin: e.begin,
					end: e.end,
					value: d
				});
			});
		}), u;
	}
};
function stringifyValueType(e) {
	return Array.isArray(e) ? e.map((e) => stringifyValueType(e)).join(" | ") : e.kind;
}
function canBeInteger(e) {
	return Array.isArray(e) ? e.some((e) => canBeInteger(e)) : e.kind === ValueTypeKind.Integer;
}
function canBeFloat(e) {
	return Array.isArray(e) ? e.some((e) => canBeFloat(e)) : e.kind === ValueTypeKind.Float;
}
function canBeString(e) {
	return Array.isArray(e) ? e.some((e) => canBeString(e)) : e.kind === ValueTypeKind.String;
}
function canBeBoolean(e) {
	return Array.isArray(e) ? e.some((e) => canBeBoolean(e)) : e.kind === ValueTypeKind.Boolean;
}
function getValueTypeKinds(e) {
	return Array.isArray(e) ? [...new Set(e.map((e) => getValueTypeKinds(e)).flat())] : [e.kind];
}
var SyntaxHighlightVisitor = class extends NodeVisitor {
	constructor(...e) {
		super(...e), this.source = "";
	}
	visitRootNode(e, u) {
		return this.fillMissingFragments(e, u, e.children.map((e) => this.visitNode(e, u)));
	}
	visitSingleConditionNode(e, u) {
		return this.fillMissingFragments(e, u, [
			this.visitNode(e.left, u),
			this.visitNode(e.operator, u),
			this.visitNode(e.right, u)
		]);
	}
	visitIdentifierNode(e, u) {
		let d = [e.value];
		return e.valueType && d.push(`Type: ${stringifyValueType(e.valueType)}`), [{
			classes: ["dbf-identifier", ...u.classes],
			value: e.value,
			begin: e.begin,
			end: e.end,
			messages: d
		}];
	}
	visitOperatorNode(e, u) {
		return [{
			classes: ["dbf-operator", ...u.classes],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitValueNode(e, u) {
		return [{
			classes: ["dbf-value", ...u.classes],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitErrorNode(e, u) {
		let d = e.end, f = e.value;
		return [{
			classes: ["dbf-error", ...u.classes],
			value: f,
			begin: e.begin,
			end: d,
			messages: [e.message]
		}];
	}
	visitGroupNode(e, u) {
		let d = {
			...u,
			parenLevel: u.parenLevel + 1
		}, f = this.visitNode(e.parenOpen, u), p = e.children.flatMap((e) => this.visitNode(e, d)), m = this.visitNode(e.parenClose, u);
		return this.fillMissingFragments(e, u, [
			f,
			p,
			m
		]);
	}
	visitBinaryOperationNode(e, u) {
		return this.fillMissingFragments(e, u, [
			this.visitNode(e.left, u),
			this.visitNode(e.operator, u),
			this.visitNode(e.right, u)
		]);
	}
	visitLogicOperatorNode(e, u) {
		return [{
			classes: ["dbf-logic-operator", ...u.classes],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitParenOpenNode(e, u) {
		return [{
			classes: [
				"dbf-paren",
				`dbf-level-${u.parenLevel}`,
				...u.classes
			],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitParenCloseNode(e, u) {
		return [{
			classes: [
				"dbf-paren",
				`dbf-level-${u.parenLevel}`,
				...u.classes
			],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	fillMissingFragments(e, u, d) {
		let f = [], p = d.flat();
		return p.length === 0 ? f : (e.begin < p[0].begin && f.push({
			classes: [...u.classes],
			value: this.source.substring(e.begin, p[0].begin),
			begin: e.begin,
			end: p[0].begin
		}), d.forEach((e) => {
			f.length > 0 && e.length > 0 && f.at(-1).end < e[0].begin && f.push({
				classes: [...u.classes],
				value: this.source.substring(f.at(-1).end, e[0].begin),
				begin: f.at(-1).end,
				end: e[0].begin
			}), f.push(...e);
		}), e.end > p.at(-1).end && f.push({
			classes: [...u.classes],
			value: this.source.substring(p.at(-1).end, e.end),
			begin: p.at(-1).end,
			end: e.end
		}), f);
	}
	visit(e, u) {
		let d = {
			parenLevel: 0,
			errorMessages: [],
			classes: /* @__PURE__ */ new Set()
		};
		this.source = u;
		let f = this.visitNode(e, d);
		return f.length > 0 && f.at(-1).value.endsWith("\n") ? [f, []] : [f];
	}
}, NodesToOutputVisitor = class extends NodeVisitor {
	visitRootNode(e, u) {
		return this.visitNode(e.children[0], u);
	}
	visitSingleConditionNode(e, u) {
		return {
			type: "condition",
			variable: this.visitNode(e.left, u),
			operator: this.visitNode(e.operator, u),
			value: this.visitNode(e.right, u)
		};
	}
	visitIdentifierNode(e, u) {
		return e.value;
	}
	visitOperatorNode(e, u) {
		return e.value;
	}
	visitValueNode(e, u) {
		return e.value;
	}
	visitErrorNode(e, u) {
		throw u.hasError = !0, Error("Error in AST");
	}
	visitGroupNode(e, u) {
		return this.visitNode(e.children[0], u);
	}
	visitBinaryOperationNode(e, u) {
		return {
			type: "logic",
			operator: this.visitNode(e.operator, u),
			children: [this.visitNode(e.left, u), this.visitNode(e.right, u)]
		};
	}
	visitLogicOperatorNode(e, u) {
		return e.value;
	}
	visitParenOpenNode(e, u) {
		throw Error("Invalid AST");
	}
	visitParenCloseNode(e, u) {
		throw Error("Invalid AST");
	}
	visit(e) {
		try {
			let u = this.visitNode(e, { hasError: !1 });
			if (typeof u == "string") throw Error("Invalid AST");
			return u;
		} catch {
			return null;
		}
	}
}, TypesVisitor = class extends NodeVisitor {
	visitRootNode(e, u) {
		return {
			...e,
			children: e.children.map((e) => this.visitNode(e, u))
		};
	}
	visitSingleConditionNode(e, u) {
		return u.variableType = void 0, {
			...e,
			left: this.visitNode(e.left, u),
			operator: this.visitNode(e.operator, u),
			right: this.visitNode(e.right, u)
		};
	}
	visitIdentifierNode(e, u) {
		return u.variableType = u.variables[e.value], u.variableType === void 0 ? {
			kind: NodeKind.Error,
			begin: e.begin,
			end: e.end,
			message: "Unknown variable name",
			value: e.value
		} : {
			...e,
			valueType: u.variableType
		};
	}
	visitOperatorNode(e, u) {
		let d = u.variableType, f = u.valueTypeKindOperators;
		return d === void 0 || canBeInteger(d) && f[ValueTypeKind.Integer].includes(e.value) || canBeFloat(d) && f[ValueTypeKind.Float].includes(e.value) || canBeString(d) && f[ValueTypeKind.String].includes(e.value) || canBeBoolean(d) && f[ValueTypeKind.Boolean].includes(e.value) ? e : {
			kind: NodeKind.Error,
			begin: e.begin,
			end: e.end,
			value: e.value,
			message: `${e.value} is an invalid operator for type ${stringifyValueType(d)}`
		};
	}
	visitValueNode(e, u) {
		let d = u.variableType, f = e.valueTypeKind;
		return d === void 0 ? e : f === ValueTypeKind.Integer && !canBeInteger(d) || f === ValueTypeKind.Float && !canBeFloat(d) || f === ValueTypeKind.String && !canBeString(d) || f === ValueTypeKind.Boolean && !canBeBoolean(d) ? {
			kind: NodeKind.Error,
			begin: e.begin,
			end: e.end,
			message: `This value cannot be ${f}, must be ${stringifyValueType(d)}`,
			value: e.value
		} : e;
	}
	visitErrorNode(e, u) {
		return e;
	}
	visitGroupNode(e, u) {
		return {
			...e,
			children: e.children.map((e) => this.visitNode(e, u))
		};
	}
	visitBinaryOperationNode(e, u) {
		return {
			...e,
			left: this.visitNode(e.left, u),
			operator: this.visitNode(e.operator, u),
			right: this.visitNode(e.right, u)
		};
	}
	visitLogicOperatorNode(e, u) {
		return e;
	}
	visitParenOpenNode(e, u) {
		return e;
	}
	visitParenCloseNode(e, u) {
		return e;
	}
	visit(e, u) {
		let d = {
			variableType: void 0,
			variables: u.variables,
			valueTypeKindOperators: u.valueTypeKindOperators
		};
		return this.visitNode(e, d);
	}
}, allOperators = [
	"=",
	"!=",
	">",
	"<",
	">=",
	"<="
], valueTypeKindOperators = {
	[ValueTypeKind.Integer]: [
		"=",
		"!=",
		">",
		"<",
		">=",
		"<="
	],
	[ValueTypeKind.Float]: [
		"=",
		"!=",
		">",
		"<",
		">=",
		"<="
	],
	[ValueTypeKind.String]: ["=", "!="],
	[ValueTypeKind.Boolean]: ["=", "!="]
};
function mergeErrors(e) {
	let u = [];
	return e.forEach((e) => {
		let d = [];
		e.forEach((u) => {
			let f = d.at(-1);
			u.classes.includes("error") && f && f.classes.includes("error") ? (f.classes = [...new Set([...u.classes, ...f.classes])], f.end = u.end, f.value += u.value, u.messages !== void 0 && (f.messages = [...new Set([...f.messages || [], ...u.messages])])) : d.push({ ...u });
			let p = e.at(-1), m = d.at(-1);
			p === u && m.value === "" && m.begin === m.end && (m.value += " ", m.end += 1);
		}), u.push(d);
	}), u;
}
function hasErrors(e) {
	for (let u = 0; u < e.length; ++u) for (let d = 0; d < e[u].length; ++d) if (e[u][d].classes.includes("dbf-error")) return !0;
	return !1;
}
var _tmpl$ = /* @__PURE__ */ template("<div class=dbf-error-message>"), _tmpl$2 = /* @__PURE__ */ template("<div class=dbf-details><div class=dbf-details-content></div><div class=dbf-copyright>Databit Filters");
function Filters(e) {
	let u = mergeProps(defaultFiltersProps, e), f = new Scanner(), p = new Parser(), h = new CodeCompletionHintsVisitor(), g = new CodeCompletions(), _ = new SyntaxHighlightVisitor(), v = new NodesToOutputVisitor(), y = new TypesVisitor();
	g.variableCompletionsFn = u.variableCompletionsFn, g.valueCompletionsFn = u.valueCompletionsFn, g.operatorCompletionsFn = (e, d) => {
		let f = u.variables[d];
		if (f === void 0) return allOperators.filter((u) => u.includes(e));
		let p = getValueTypeKinds(f);
		return [...new Set(p.map((e) => valueTypeKindOperators[e]).flat())].filter((u) => u.includes(e));
	}, g.logicOperatorCompletionsFn = (e) => ["and", "or"].filter((u) => u.includes(e));
	let x = emptyRootNode(), [S, C] = createSignal({
		selectionStart: 0,
		selectionEnd: 0
	}), [w, T] = createSignal(!1), [E, D] = createSignal(["dbf-filters-input"]);
	createEffect(() => {
		w() === !1 && D(["dbf-filters-input"]);
	});
	function O() {
		w() && D(["dbf-filters-input", "dbf-has-errors"]);
	}
	function k({ source: e }) {
		let d = f.scan(e), m = p.parse(d);
		x = y.visit(m, {
			variables: u.variables,
			valueTypeKindOperators
		});
		let h = mergeErrors(_.visit(x, e));
		return T(hasErrors(h)), u.onValueChange({
			value: e,
			output: v.visit(x)
		}), h;
	}
	function A({ selectionStart: e, selectionEnd: u }) {
		C({
			selectionStart: e,
			selectionEnd: u
		});
		let d = h.visit(x, e);
		return g.get(d);
	}
	return [createComponent(Input, {
		get value() {
			return u.value;
		},
		get class() {
			return E();
		},
		get placeholder() {
			return u.placeholder;
		},
		parser: k,
		onCodeCompletion: A,
		onBlur: O
	}), (() => {
		var e = _tmpl$2(), f = e.firstChild;
		return insert(f, createComponent(Show, {
			get when() {
				return E().includes("dbf-has-errors");
			},
			get children() {
				var e = _tmpl$();
				return insert(e, () => u.errorMessage), e;
			}
		})), e;
	})()];
}
function createDatabitFilters(e, u = {}) {
	let [f, p] = createSignal(u), m = render(() => createComponent(Filters, f), e);
	return {
		updateProps(e) {
			p((u) => ({
				...u,
				...e
			}));
		},
		updateProp(e, u) {
			p((d) => ({
				...d,
				[e]: u
			}));
		},
		dispose() {
			m();
		}
	};
}
function DatabitFilters(e) {
	let u = useRef(null), d = useRef(void 0), f = useRef(!0);
	return useEffect(() => {
		let f = u.current;
		if (!f) return;
		let p = createDatabitFilters(f, e);
		return d.current = p, () => {
			p.dispose();
		};
	}, []), useEffect(() => {
		if (f.current) {
			f.current = !1;
			return;
		}
		let u = d.current;
		u && u.updateProps(e);
	}, [e]), /* @__PURE__ */ jsx("div", { ref: u });
}
export { DatabitFilters };
