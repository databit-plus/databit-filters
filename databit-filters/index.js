"use no memo";
import { addEventListener, classList, createComponent, delegateEvents, effect, insert, render, setStyleProperty, template, use } from "solid-js/web";
import { For, Show, batch, createContext, createEffect, createMemo, createSignal, mergeProps, onMount, untrack, useContext } from "solid-js";
var _tmpl$$6 = /* @__PURE__ */ template("<span class=dbi-text-fragment>");
function TextFragment(e) {
	let u = createMemo(() => {
		let l = {};
		return e.class.forEach((e) => {
			l[e] = !0;
		}), l;
	});
	return (() => {
		var d = _tmpl$$6(), m = e.ref;
		return typeof m == "function" ? use(m, d) : e.ref = d, insert(d, () => e.value), effect((e) => classList(d, u(), e)), d;
	})();
}
var [defaultValue] = createSignal(void 0), PointerPositionContext = createContext(defaultValue);
function usePointerPositionContext() {
	return useContext(PointerPositionContext);
}
function pointerWithinRect(e, l) {
	let u = e.x > l.offsetLeft && e.x < l.offsetLeft + l.offsetWidth, d = e.y > l.offsetTop && e.y < l.offsetTop + l.offsetHeight;
	return u && d;
}
var MessageBoxContext = createContext(() => {});
function useMessageBoxContext() {
	return useContext(MessageBoxContext);
}
function HoverableTextFragment(e) {
	let l, [d, f] = createSignal(!1), p = createMemo(() => (d(), l === void 0 ? {
		offsetTop: 0,
		offsetLeft: 0,
		offsetWidth: 0,
		offsetHeight: 0
	} : {
		offsetTop: l.offsetTop,
		offsetLeft: l.offsetLeft,
		offsetWidth: l.offsetWidth,
		offsetHeight: l.offsetHeight
	})), m = usePointerPositionContext(), h = createMemo(() => {
		let e = m();
		return e === void 0 ? !1 : pointerWithinRect(e, p());
	}), g = createMemo(() => {
		let l = e.class;
		return h() ? [...l, "dbi-pointer-over"] : l;
	}), _ = useMessageBoxContext();
	return createEffect(() => {
		let l = p(), u = e.messages;
		h() ? _({
			x: l.offsetLeft,
			y: l.offsetTop + l.offsetHeight,
			messages: u
		}) : _(void 0);
	}), onMount(() => {
		f(!0);
	}), createComponent(TextFragment, {
		ref(e) {
			var u = l;
			typeof u == "function" ? u(e) : l = e;
		},
		get class() {
			return g();
		},
		get value() {
			return e.value;
		}
	});
}
var _tmpl$$5 = /* @__PURE__ */ template("<div class=dbi-text-line>");
function TextLine(e) {
	return (() => {
		var l = _tmpl$$5();
		return insert(l, createComponent(For, {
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
		})), l;
	})();
}
var _tmpl$$4 = /* @__PURE__ */ template("<div class=dbi-scrollable-container>");
function ScrollableContainer(l) {
	let u, d = mergeProps({ onScroll: (() => {}) }, l);
	return (() => {
		var l = _tmpl$$4();
		return addEventListener(l, "scroll", () => {
			d.onScroll({
				scrollLeft: u?.scrollLeft || 0,
				scrollTop: u?.scrollTop || 0
			});
		}), use((e) => {
			u = e, d.ref(e);
		}, l), insert(l, () => d.children), l;
	})();
}
function caretPosition({ source: e, selectionStart: l }) {
	let u = e.substring(0, l).split("\n");
	return {
		lineno: u.length - 1,
		offset: u.at(-1).length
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
	let l, u = mergeProps({ completionBoxOpened: !1 }, e), d = "", f = createMemo(() => {
		let e = detectBrowser();
		return !(e.os === "ios" && e.browser === "safari" && e.version.major < 18);
	});
	createEffect(() => {
		let e = u.value;
		e !== l.value && (l.value = e || "", d = e || "");
	});
	function p(e) {}
	function m() {
		let e = l.value;
		e !== d && (u.onValueChange(l.value), f() || v()), d = e;
	}
	function h() {}
	function g(e) {
		!f && (e.key === "ArrowLeft" || e.key === "ArrowRight") && v(), (e.key === " " || e.key === "Unidentified") && e.ctrlKey && u.onShowCompletionBox !== void 0 ? (e.preventDefault(), u.onShowCompletionBox()) : e.key === "Escape" && u.onHideCompletionBox !== void 0 && (e.preventDefault(), u.onHideCompletionBox()), u.completionBoxOpened && u.onCompletionBoxEvent && (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "Enter") && (e.preventDefault(), u.onCompletionBoxEvent(e)), u.onShowCompletionBox && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== " " && e.key !== "Enter" && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "Escape" && e.key !== "Shift" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowDown" && e.key !== "ArrowLeft" && e.key !== "Alt" && e.key !== "Meta" && u.onShowCompletionBox();
	}
	function v() {
		let e = {
			selectionStart: l.selectionStart,
			selectionEnd: l.selectionEnd
		};
		u.onSelectionChange(e);
	}
	function y(e) {
		u.onHideCompletionBox && u.onHideCompletionBox(), u.onBlur && u.onBlur(e);
	}
	function b() {
		f || v();
	}
	return (() => {
		var e = _tmpl$$3();
		e.$$click = b, e.addEventListener("blur", y), e.addEventListener("selectionchange", v), e.$$keydown = g, e.$$keyup = h, e.$$input = m, e.$$beforeinput = p;
		var u = l;
		return typeof u == "function" ? use(u, e) : l = e, e;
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
function CompletionBox(l) {
	let d, m = mergeProps({
		emptyMessage: "No completions available",
		onCompletion: defaultCompletionHandler
	}, l), [g, b] = createSignal(0);
	function x() {
		let e = g();
		e * 18 < d.scrollTop && (d.scrollTop = e * 18), e * 18 > d.scrollTop + 162 && (d.scrollTop = e * 18 - 162);
	}
	function S(e) {
		let l = g();
		e.key === "ArrowUp" ? (b(l > 0 ? (e) => e - 1 : Math.max(m.completions.length, 1) - 1), x()) : e.key === "ArrowDown" ? (l < m.completions.length - 1 ? b((e) => e + 1) : b(0), x()) : e.key === "Enter" && m.completions[l] && m.onCompletion(m.completions[l]);
	}
	return createEffect(() => {
		m.completions, untrack(() => {
			b(0);
		});
	}), onMount(() => {
		m.getKeyboardHandler && m.getKeyboardHandler(S);
	}), (() => {
		var l = _tmpl$2$2(), b = d;
		return typeof b == "function" ? use(b, l) : d = l, insert(l, createComponent(For, {
			get each() {
				return m.completions;
			},
			children: (l, u) => (() => {
				var d = _tmpl$3$1();
				return addEventListener(d, "mousedown", (e) => {
					e.preventDefault(), m.onCompletion(l);
				}), insert(d, () => l.value), effect(() => d.classList.toggle("active", g() === u())), d;
			})()
		}), null), insert(l, createComponent(Show, {
			get when() {
				return m.completions.length === 0;
			},
			get children() {
				var e = _tmpl$$2();
				return insert(e, () => m.emptyMessage), e;
			}
		}), null), effect((e) => {
			var u = `${m.x}px`, d = `${m.y}px`;
			return u !== e.e && setStyleProperty(l, "left", e.e = u), d !== e.t && setStyleProperty(l, "top", e.t = d), e;
		}, {
			e: void 0,
			t: void 0
		}), l;
	})();
}
var canvasEl = null, ctx = null;
function completionBoxPosition({ source: e, selectionStart: l, font: u, lineHeight: d }) {
	canvasEl === null && (canvasEl = document.createElement("canvas"), ctx = canvasEl.getContext("2d")), ctx.font = u;
	let f = caretPosition({
		source: e,
		selectionStart: l
	}), p = e.substring(l - f.offset, l);
	return {
		x: ctx.measureText(p).width,
		y: d * f.lineno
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
	let l = mergeProps({ emptyMessage: "No messages" }, e);
	return (() => {
		var e = _tmpl$2$1();
		return insert(e, createComponent(For, {
			get each() {
				return l.messages;
			},
			children: (e) => (() => {
				var l = _tmpl$3();
				return insert(l, e), l;
			})()
		}), null), insert(e, createComponent(Show, {
			get when() {
				return l.messages.length === 0;
			},
			get children() {
				var e = _tmpl$$1();
				return insert(e, () => l.emptyMessage), e;
			}
		}), null), effect((u) => {
			var d = `${l.x}px`, f = `${l.y}px`;
			return d !== u.e && setStyleProperty(e, "left", u.e = d), f !== u.t && setStyleProperty(e, "top", u.t = f), u;
		}, {
			e: void 0,
			t: void 0
		}), e;
	})();
}
var _tmpl$$7 = /* @__PURE__ */ template("<div class=dbi-text-container>"), _tmpl$2$3 = /* @__PURE__ */ template("<div class=dbi-container>");
function Input(d) {
	let m, h, g = mergeProps({
		placeholder: "",
		onCodeCompletion: defaultCodeCompletionHandler,
		parser: defaultParser,
		onValueChange: defaultOnValueChange$1
	}, d), [x, T] = createSignal(!1), [E, D] = createSignal(d.value || ""), [O, A] = createSignal({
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
		if (x(), m === void 0) return "12px Consolas, 'Courier New', Courier, monospace";
		let e = getComputedStyle(m);
		return `${e.getPropertyValue("--dbi-text-font-size")} ${e.getPropertyValue("--dbi-text-font-family")}`;
	}), Y = createMemo(() => (x(), m === void 0 ? 18 : cssVarValueToNumber(getComputedStyle(m).getPropertyValue("--dbi-text-line-height")))), X = createMemo(() => completionBoxPosition({
		source: untrack(() => E()),
		selectionStart: O().selectionStart,
		font: untrack(() => J()),
		lineHeight: untrack(() => Y())
	})), Z = createMemo(() => {
		let e = {};
		return d.class && d.class.forEach((l) => {
			e[l] = !0;
		}), e;
	});
	function Q(e) {
		A(e), M(g.onCodeCompletion({
			source: E(),
			selectionStart: e.selectionStart,
			selectionEnd: e.selectionEnd
		}));
	}
	createEffect(() => {
		let e = E();
		untrack(() => {
			B(g.parser({ source: e })), g.onValueChange(e);
		});
	});
	function $(e) {
		let l = E(), u = l.slice(0, e.begin), d = l.slice(e.end, l.length);
		batch(() => {
			D(u + e.value + d), W(!1);
		});
	}
	return createEffect(() => {
		let e = g.value;
		e !== void 0 && D(e);
	}), onMount(() => {
		let e = O();
		M(g.onCodeCompletion({
			source: E(),
			selectionStart: e.selectionStart,
			selectionEnd: e.selectionEnd
		})), T(!0);
	}), createComponent(MessageBoxContext.Provider, {
		value: q,
		get children() {
			return createComponent(PointerPositionContext.Provider, {
				value: L,
				get children() {
					var d = _tmpl$2$3(), b = m;
					return typeof b == "function" ? use(b, d) : m = d, insert(d, createComponent(ScrollableContainer, {
						ref(e) {
							var l = h;
							typeof l == "function" ? l(e) : h = e;
						},
						onScroll: (e) => {
							P({
								scrollLeft: e.scrollLeft,
								scrollTop: e.scrollTop
							});
						},
						get children() {
							var l = _tmpl$$7();
							return addEventListener(l, "mouseout", () => {
								I(!1), R(void 0);
							}), addEventListener(l, "mousemove", (e) => {
								untrack(() => !F()) || R({
									x: e.offsetX,
									y: e.offsetY
								});
							}), addEventListener(l, "mouseover", () => {
								I(!0);
							}), insert(l, createComponent(Show, {
								get when() {
									return E() !== "";
								},
								get fallback() {
									return createComponent(TextLine, { get line() {
										return [{
											value: g.placeholder,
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
							}), null), insert(l, createComponent(TextArea, {
								get value() {
									return E();
								},
								get completionBoxOpened() {
									return U();
								},
								onValueChange: (e) => {
									D(e);
								},
								onSelectionChange: Q,
								onShowCompletionBox: () => W(!0),
								onHideCompletionBox: () => W(!1),
								onCompletionBoxEvent: (e) => {
									let l = G();
									l !== void 0 && l(e);
								},
								get onBlur() {
									return g.onBlur;
								}
							}), null), l;
						}
					}), null), insert(d, createComponent(Show, {
						get when() {
							return U();
						},
						get children() {
							return createComponent(CompletionBox, {
								get x() {
									return h.offsetLeft + X().x - N().scrollLeft;
								},
								get y() {
									return h.offsetTop + X().y + Y() - N().scrollTop;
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
					}), null), insert(d, createComponent(Show, {
						get when() {
							return V() !== void 0;
						},
						get children() {
							return createComponent(MessageBox, {
								get messages() {
									return V().messages;
								},
								get x() {
									return h.offsetLeft + V().x - N().scrollLeft;
								},
								get y() {
									return h.offsetTop + V().y - N().scrollTop;
								}
							});
						}
					}), null), effect((e) => classList(d, Z(), e)), d;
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
const defaultFiltersProps = {
	value: "",
	placeholder: "",
	errorMessage: "Error in filters: hover the underlined areas to see more details.",
	variables: {},
	onValueChange: defaultOnValueChange,
	valueCompletionsFn: defaultValueCompletionsFn,
	variableCompletionsFn: defaultVariableCompletionsFn
};
let SyntaxKind = /* @__PURE__ */ function(e) {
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
	slice(e, l) {
		return this.source.slice(e, l);
	}
	getLastToken() {
		return this.tokens.length === 0 ? null : this.tokens[this.tokens.length - 1];
	}
	createToken(e, l, u) {
		return {
			syntaxKind: e,
			begin: l,
			end: u,
			value: this.slice(l, u)
		};
	}
	pushToken(e, l, u) {
		let d = this.createToken(e, l, u);
		return this.tokens.push(d), d;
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
		let e = this.currentPosition(), l = this.currentPosition();
		this.pushToken(SyntaxKind.EOF, e, l);
	}
	scanError() {
		let e = this.current(), l = this.currentPosition(), u = this.advancePosition(), d = this.getLastToken();
		d !== null && d.syntaxKind === SyntaxKind.Error ? (d.end = u, d.value += e) : this.pushToken(SyntaxKind.Error, l, u);
	}
	scanParenOpen() {
		let e = this.currentPosition(), l = this.advancePosition();
		this.pushToken(SyntaxKind.ParenOpen, e, l);
	}
	scanParenClose() {
		let e = this.currentPosition(), l = this.advancePosition();
		this.pushToken(SyntaxKind.ParenClose, e, l);
	}
	scanString() {
		let e = this.current(), l = this.currentPosition();
		this.advancePosition();
		let u = !1;
		for (; !this.isFinished();) {
			let l = this.current();
			if (l === "\"" && e !== "\\") {
				this.advancePosition(), u = !0;
				break;
			}
			e = l, this.advancePosition();
		}
		let d = this.currentPosition();
		u ? this.pushToken(SyntaxKind.String, l, d) : this.pushToken(SyntaxKind.Error, l, d);
	}
	scanNumberBase10() {
		let e = this.currentPosition();
		this.advancePosition();
		let l = 0, u = !1;
		for (; isDigit(this.current()) || this.current() === ".";) this.current() === "." ? (++l, u = !0) : u = !1, this.advancePosition();
		l === 0 && !u ? this.pushToken(SyntaxKind.Integer, e, this.currentPosition()) : l === 1 && !u ? this.pushToken(SyntaxKind.Float, e, this.currentPosition()) : this.pushToken(SyntaxKind.Error, e, this.currentPosition());
	}
	scanIdentifier() {
		let e = this.currentPosition();
		for (this.advancePosition(); this.isIdentifierCharacter(this.current());) this.advancePosition();
		let l = this.currentPosition(), u = this.slice(e, l);
		this.isLogicOperator(u) ? this.pushToken(SyntaxKind.LogicOperator, e, l) : this.isBooleanValue(u) ? this.pushToken(SyntaxKind.Boolean, e, l) : this.pushToken(SyntaxKind.Identifier, e, l);
	}
	scanOperator() {
		let e = this.currentPosition();
		for (; this.isOperatorSymbolicCharacter(this.current());) this.advancePosition();
		let l = this.currentPosition(), u = this.slice(e, l);
		this.operators.includes(u) ? this.pushToken(SyntaxKind.Operator, e, l) : this.pushToken(SyntaxKind.Error, e, l);
	}
	scan(e) {
		for (this.setup(e); !this.isFinished();) {
			let e = this.current();
			isWhitespace(e) ? this.scanWhitespace() : e === "(" ? this.scanParenOpen() : e === ")" ? this.scanParenClose() : e === "\"" ? this.scanString() : isDigit(e) && e !== "0" ? this.scanNumberBase10() : this.isIdentifierFirstCharacter(e) ? this.scanIdentifier() : this.isOperatorFirstCharacter(e) ? this.scanOperator() : this.scanError();
		}
		return this.scanEOF(), this.tokens;
	}
};
let NodeKind = /* @__PURE__ */ function(e) {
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
function emptyRootNode(e = 0, l = 0) {
	return {
		kind: NodeKind.Root,
		begin: e,
		end: l,
		children: []
	};
}
let ValueTypeKind = /* @__PURE__ */ function(e) {
	return e.Integer = "integer", e.Float = "float", e.String = "string", e.Boolean = "boolean", e;
}({});
var Parser = class {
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
		let l = this.current();
		return this.advancePosition(), e.includes(l.syntaxKind) ? l : {
			kind: NodeKind.Error,
			begin: l.begin,
			end: l.end,
			message: `Unexpected token of type ${SyntaxKind[l.syntaxKind]}: ${l.value}`,
			value: l.value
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
		let l = ValueTypeKind.Integer;
		switch (e.syntaxKind) {
			case SyntaxKind.Integer:
				l = ValueTypeKind.Integer;
				break;
			case SyntaxKind.Float:
				l = ValueTypeKind.Float;
				break;
			case SyntaxKind.String:
				l = ValueTypeKind.String;
				break;
			case SyntaxKind.Boolean:
				l = ValueTypeKind.Boolean;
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
			valueTypeKind: l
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
		for (let l = 0; l < this.logicalOperatorPrecedence.length; ++l) if (this.logicalOperatorPrecedence[l].includes(e)) return l;
		return -1;
	}
	parseSingleCondition(e, l) {
		let u = this.eat(SyntaxKind.Operator), d = this.eatOneOf(SyntaxKind.Integer, SyntaxKind.Float, SyntaxKind.String, SyntaxKind.Boolean), f = isToken(e) ? this.createIdentifierNode(e) : e, p = isToken(u) ? this.createOperatorNode(u) : u, m = isToken(d) ? this.createValueNode(d) : d;
		return {
			kind: NodeKind.SingleCondition,
			begin: e.begin,
			end: d.end,
			left: f,
			operator: p,
			right: m
		};
	}
	parseGroup(e, l) {
		let u = this.parseExpression(l), d = this.eat(SyntaxKind.ParenClose);
		return {
			kind: NodeKind.Group,
			begin: e.begin,
			end: d.end,
			parenOpen: this.createParenOpenNode(e),
			children: [u],
			parenClose: isToken(d) ? this.createParenCloseNode(d) : d
		};
	}
	parseLogicOperator(e) {
		let l = this.eat(SyntaxKind.LogicOperator);
		return isErrorNode(l) ? l : {
			kind: NodeKind.LogicOperator,
			begin: l.begin,
			end: l.end,
			value: l.value
		};
	}
	parseBinaryOperation(e, l) {
		let u = this.parseLogicOperator(l), d = l.binaryOperationMinimumPrecedence;
		isLogicOperatorNode(u) && (d = this.getLogicalOperatorPrecedence(u.value));
		let f = this.parseExpression({
			...l,
			binaryOperationMinimumPrecedence: d
		}), p = !1;
		if (isLogicOperatorNode(u) && isBinaryOperationNode(f) && isLogicOperatorNode(f.operator) && (p = this.getLogicalOperatorPrecedence(u.value) > this.getLogicalOperatorPrecedence(f.operator.value)), p && isBinaryOperationNode(f)) {
			let l = e.begin, d = f.left.end, p = f.right.end;
			return f.left = {
				kind: NodeKind.BinaryOperation,
				begin: l,
				end: d,
				left: e,
				operator: u,
				right: f.left
			}, f.begin = l, f.end = p, f;
		}
		return {
			kind: NodeKind.BinaryOperation,
			begin: e.begin,
			end: f.end,
			left: e,
			operator: u,
			right: f
		};
	}
	parseExpression(e) {
		let l = this.eatOneOf(SyntaxKind.Identifier, SyntaxKind.ParenOpen);
		if (isErrorNode(l)) return l;
		let u = {
			kind: NodeKind.Error,
			begin: l.begin,
			end: l.end,
			value: l.value,
			message: `[parseExpression()] Unexpected syntax kind ${SyntaxKind[l.syntaxKind]}`
		};
		switch (l.syntaxKind) {
			case SyntaxKind.Identifier:
				u = this.parseSingleCondition(l, {
					...e,
					binaryOperationMinimumPrecedence: -1
				});
				break;
			case SyntaxKind.ParenOpen:
				u = this.parseGroup(l, {
					...e,
					binaryOperationMinimumPrecedence: -1
				});
				break;
		}
		return this.current().syntaxKind === SyntaxKind.LogicOperator ? this.parseBinaryOperation(u, e) : u;
	}
	parse(e) {
		this.setup(e);
		let l = { binaryOperationMinimumPrecedence: -1 };
		if (this.tokens.length === 1 && this.current().syntaxKind === SyntaxKind.EOF) return emptyRootNode(e.at(0).begin, e.at(-1).end);
		let u = [], d = this.parseExpression(l);
		u.push(d);
		let f = this.eat(SyntaxKind.EOF);
		return isErrorNode(f) && u.push(f), {
			kind: NodeKind.Root,
			begin: e.at(0).begin,
			end: e.at(-1).end,
			children: u
		};
	}
}, NodeVisitor = class {
	visitNode(e, l) {
		switch (e.kind) {
			case NodeKind.Root: return this.visitRootNode(e, l);
			case NodeKind.Identifier: return this.visitIdentifierNode(e, l);
			case NodeKind.Operator: return this.visitOperatorNode(e, l);
			case NodeKind.Value: return this.visitValueNode(e, l);
			case NodeKind.SingleCondition: return this.visitSingleConditionNode(e, l);
			case NodeKind.Group: return this.visitGroupNode(e, l);
			case NodeKind.BinaryOperation: return this.visitBinaryOperationNode(e, l);
			case NodeKind.LogicOperator: return this.visitLogicOperatorNode(e, l);
			case NodeKind.ParenOpen: return this.visitParenOpenNode(e, l);
			case NodeKind.ParenClose: return this.visitParenCloseNode(e, l);
			case NodeKind.Error: return this.visitErrorNode(e, l);
		}
	}
};
let CompletionKind = /* @__PURE__ */ function(e) {
	return e[e.Variable = 0] = "Variable", e[e.Operator = 1] = "Operator", e[e.StringValue = 2] = "StringValue", e[e.IntegerValue = 3] = "IntegerValue", e[e.FloatValue = 4] = "FloatValue", e[e.LogicOperator = 5] = "LogicOperator", e;
}({});
var CodeCompletionHintsVisitor = class extends NodeVisitor {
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
	visitRootNode(e, l) {
		if (this.atBegin(e)) {
			l.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (this.touches(e) && e.children.length === 0) {
			l.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (e.children.length > 0 && this.beforeBegin(e.children[0])) {
			l.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		e.children.forEach((e, u) => {
			this.touches(e) && (l.expectedKind = u === 0 ? void 0 : CompletionKind.LogicOperator, this.visitNode(e, l));
		});
		let u = e.children.at(-1);
		if (this.atEnd(e) && (!u || u && !this.atEnd(u))) {
			l.completionHintMap.set(CompletionKind.LogicOperator, {
				kind: CompletionKind.LogicOperator,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
	}
	visitSingleConditionNode(e, l) {
		l.currentVariableName = void 0, this.touches(e.left) && (l.expectedKind = CompletionKind.Variable, this.visitNode(e.left, l)), this.afterEnd(e.left) && this.beforeBegin(e.operator) && l.completionHintMap.set(CompletionKind.Operator, {
			kind: CompletionKind.Operator,
			variable: l.currentVariableName || "",
			value: "",
			begin: this.pos,
			end: e.operator.end
		}), this.touches(e.operator) && (this.visitNode(e.left, l), l.expectedKind = CompletionKind.Operator, this.visitNode(e.operator, l)), this.touches(e.right) && !this.atBegin(e.operator) && (this.visitNode(e.left, l), this.visitNode(e.operator, l), l.expectedKind = CompletionKind.StringValue, this.visitNode(e.right, l)), l.currentVariableName = void 0;
	}
	visitIdentifierNode(e, l) {
		l.currentVariableName = e.value, this.touches(e) && l.completionHintMap.set(CompletionKind.Variable, {
			kind: CompletionKind.Variable,
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitOperatorNode(e, l) {
		this.touches(e) && l.completionHintMap.set(CompletionKind.Operator, {
			kind: CompletionKind.Operator,
			variable: l.currentVariableName || "",
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitValueNode(e, l) {
		this.touches(e) && l.completionHintMap.set(CompletionKind.StringValue, {
			kind: CompletionKind.StringValue,
			variable: l.currentVariableName || "",
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitErrorNode(e, l) {
		if (this.touches(e)) switch (l.expectedKind) {
			case CompletionKind.Variable:
				l.completionHintMap.set(CompletionKind.Variable, {
					kind: CompletionKind.Variable,
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
			case CompletionKind.Operator:
				l.completionHintMap.set(CompletionKind.Operator, {
					kind: CompletionKind.Operator,
					variable: l.currentVariableName || "",
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
			case CompletionKind.IntegerValue:
			case CompletionKind.FloatValue:
			case CompletionKind.StringValue:
				l.completionHintMap.set(CompletionKind.StringValue, {
					kind: CompletionKind.StringValue,
					variable: l.currentVariableName || "",
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
			case CompletionKind.LogicOperator:
				l.completionHintMap.set(CompletionKind.LogicOperator, {
					kind: CompletionKind.LogicOperator,
					value: e.value,
					begin: e.begin,
					end: e.end
				});
				break;
		}
	}
	visitGroupNode(e, l) {
		if (this.atBegin(e)) {
			l.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (this.atEnd(e.parenOpen) && l.completionHintMap.set(CompletionKind.Variable, {
			kind: CompletionKind.Variable,
			value: "",
			begin: this.pos,
			end: this.pos
		}), e.children.length > 0 && this.beforeBegin(e.children[0])) {
			l.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		if (e.children.length > 0 && this.afterEnd(e.children.at(-1)) && !this.atEnd(e)) {
			l.completionHintMap.set(CompletionKind.LogicOperator, {
				kind: CompletionKind.LogicOperator,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
		e.children.forEach((e) => {
			this.touches(e) && this.visitNode(e, l);
		}), this.atBegin(e.parenClose) && !(e.children.length > 0 && this.atBegin(e.children.at(-1)) && this.atEnd(e.children.at(-1))) && l.completionHintMap.set(CompletionKind.LogicOperator, {
			kind: CompletionKind.LogicOperator,
			value: "",
			begin: this.pos,
			end: this.pos
		});
	}
	visitBinaryOperationNode(e, l) {
		if (this.touches(e.left) && this.visitNode(e.left, l), this.touches(e.operator) && this.visitNode(e.operator, l), this.atBegin(e.right) && this.atEnd(e.right) && (l.expectedKind = CompletionKind.Variable), this.touches(e.right) && !this.atEnd(e.operator)) l.expectedKind = CompletionKind.Variable, this.visitNode(e.right, l);
		else if (this.afterEnd(e.operator) && this.beforeBegin(e.right)) {
			l.completionHintMap.set(CompletionKind.Variable, {
				kind: CompletionKind.Variable,
				value: "",
				begin: this.pos,
				end: this.pos
			});
			return;
		}
	}
	visitLogicOperatorNode(e, l) {
		l.completionHintMap.set(CompletionKind.LogicOperator, {
			kind: CompletionKind.LogicOperator,
			value: e.value,
			begin: e.begin,
			end: e.end
		});
	}
	visitParenOpenNode(e, l) {}
	visitParenCloseNode(e, l) {}
	visit(e, l) {
		let u = {
			completionHintMap: /* @__PURE__ */ new Map(),
			currentVariableName: void 0,
			expectedKind: CompletionKind.Variable
		};
		return this.pos = l, this.visitNode(e, u), [...u.completionHintMap.values()];
	}
}, CodeCompletions = class {
	constructor() {
		this.variableCompletionsFn = () => [], this.valueCompletionsFn = () => [], this.operatorCompletionsFn = () => [], this.logicOperatorCompletionsFn = () => [];
	}
	get(e) {
		let l = [];
		return e.forEach((e) => {
			let u = [];
			switch (e.kind) {
				case CompletionKind.Variable:
					u = this.variableCompletionsFn(e.value);
					break;
				case CompletionKind.FloatValue:
				case CompletionKind.IntegerValue:
				case CompletionKind.StringValue:
					u = this.valueCompletionsFn(e.value, e.variable);
					break;
				case CompletionKind.Operator:
					u = this.operatorCompletionsFn(e.value, e.variable);
					break;
				case CompletionKind.LogicOperator:
					u = this.logicOperatorCompletionsFn(e.value);
					break;
			}
			u.forEach((u) => {
				l.push({
					begin: e.begin,
					end: e.end,
					value: u
				});
			});
		}), l;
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
	visitRootNode(e, l) {
		return this.fillMissingFragments(e, l, e.children.map((e) => this.visitNode(e, l)));
	}
	visitSingleConditionNode(e, l) {
		return this.fillMissingFragments(e, l, [
			this.visitNode(e.left, l),
			this.visitNode(e.operator, l),
			this.visitNode(e.right, l)
		]);
	}
	visitIdentifierNode(e, l) {
		let u = [e.value];
		return e.valueType && u.push(`Type: ${stringifyValueType(e.valueType)}`), [{
			classes: ["dbf-identifier", ...l.classes],
			value: e.value,
			begin: e.begin,
			end: e.end,
			messages: u
		}];
	}
	visitOperatorNode(e, l) {
		return [{
			classes: ["dbf-operator", ...l.classes],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitValueNode(e, l) {
		return [{
			classes: ["dbf-value", ...l.classes],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitErrorNode(e, l) {
		let u = e.end, d = e.value;
		return [{
			classes: ["dbf-error", ...l.classes],
			value: d,
			begin: e.begin,
			end: u,
			messages: [e.message]
		}];
	}
	visitGroupNode(e, l) {
		let u = {
			...l,
			parenLevel: l.parenLevel + 1
		}, d = this.visitNode(e.parenOpen, l), f = e.children.flatMap((e) => this.visitNode(e, u)), p = this.visitNode(e.parenClose, l);
		return this.fillMissingFragments(e, l, [
			d,
			f,
			p
		]);
	}
	visitBinaryOperationNode(e, l) {
		return this.fillMissingFragments(e, l, [
			this.visitNode(e.left, l),
			this.visitNode(e.operator, l),
			this.visitNode(e.right, l)
		]);
	}
	visitLogicOperatorNode(e, l) {
		return [{
			classes: ["dbf-logic-operator", ...l.classes],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitParenOpenNode(e, l) {
		return [{
			classes: [
				"dbf-paren",
				`dbf-level-${l.parenLevel}`,
				...l.classes
			],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	visitParenCloseNode(e, l) {
		return [{
			classes: [
				"dbf-paren",
				`dbf-level-${l.parenLevel}`,
				...l.classes
			],
			value: e.value,
			begin: e.begin,
			end: e.end
		}];
	}
	fillMissingFragments(e, l, u) {
		let d = [], f = u.flat();
		return f.length === 0 ? d : (e.begin < f[0].begin && d.push({
			classes: [...l.classes],
			value: this.source.substring(e.begin, f[0].begin),
			begin: e.begin,
			end: f[0].begin
		}), u.forEach((e) => {
			d.length > 0 && e.length > 0 && d.at(-1).end < e[0].begin && d.push({
				classes: [...l.classes],
				value: this.source.substring(d.at(-1).end, e[0].begin),
				begin: d.at(-1).end,
				end: e[0].begin
			}), d.push(...e);
		}), e.end > f.at(-1).end && d.push({
			classes: [...l.classes],
			value: this.source.substring(f.at(-1).end, e.end),
			begin: f.at(-1).end,
			end: e.end
		}), d);
	}
	visit(e, l) {
		let u = {
			parenLevel: 0,
			errorMessages: [],
			classes: /* @__PURE__ */ new Set()
		};
		this.source = l;
		let d = this.visitNode(e, u);
		return d.length > 0 && d.at(-1).value.endsWith("\n") ? [d, []] : [d];
	}
}, NodesToOutputVisitor = class extends NodeVisitor {
	visitRootNode(e, l) {
		return this.visitNode(e.children[0], l);
	}
	visitSingleConditionNode(e, l) {
		return {
			type: "condition",
			variable: this.visitNode(e.left, l),
			operator: this.visitNode(e.operator, l),
			value: this.visitNode(e.right, l)
		};
	}
	visitIdentifierNode(e, l) {
		return e.value;
	}
	visitOperatorNode(e, l) {
		return e.value;
	}
	visitValueNode(e, l) {
		return e.value;
	}
	visitErrorNode(e, l) {
		throw l.hasError = !0, Error("Error in AST");
	}
	visitGroupNode(e, l) {
		return this.visitNode(e.children[0], l);
	}
	visitBinaryOperationNode(e, l) {
		return {
			type: "logic",
			operator: this.visitNode(e.operator, l),
			children: [this.visitNode(e.left, l), this.visitNode(e.right, l)]
		};
	}
	visitLogicOperatorNode(e, l) {
		return e.value;
	}
	visitParenOpenNode(e, l) {
		throw Error("Invalid AST");
	}
	visitParenCloseNode(e, l) {
		throw Error("Invalid AST");
	}
	visit(e) {
		try {
			let l = this.visitNode(e, { hasError: !1 });
			if (typeof l == "string") throw Error("Invalid AST");
			return l;
		} catch {
			return null;
		}
	}
}, TypesVisitor = class extends NodeVisitor {
	visitRootNode(e, l) {
		return {
			...e,
			children: e.children.map((e) => this.visitNode(e, l))
		};
	}
	visitSingleConditionNode(e, l) {
		return l.variableType = void 0, {
			...e,
			left: this.visitNode(e.left, l),
			operator: this.visitNode(e.operator, l),
			right: this.visitNode(e.right, l)
		};
	}
	visitIdentifierNode(e, l) {
		return l.variableType = l.variables[e.value], l.variableType === void 0 ? {
			kind: NodeKind.Error,
			begin: e.begin,
			end: e.end,
			message: "Unknown variable name",
			value: e.value
		} : {
			...e,
			valueType: l.variableType
		};
	}
	visitOperatorNode(e, l) {
		let u = l.variableType, d = l.valueTypeKindOperators;
		return u === void 0 || canBeInteger(u) && d[ValueTypeKind.Integer].includes(e.value) || canBeFloat(u) && d[ValueTypeKind.Float].includes(e.value) || canBeString(u) && d[ValueTypeKind.String].includes(e.value) || canBeBoolean(u) && d[ValueTypeKind.Boolean].includes(e.value) ? e : {
			kind: NodeKind.Error,
			begin: e.begin,
			end: e.end,
			value: e.value,
			message: `${e.value} is an invalid operator for type ${stringifyValueType(u)}`
		};
	}
	visitValueNode(e, l) {
		let u = l.variableType, d = e.valueTypeKind;
		return u === void 0 ? e : d === ValueTypeKind.Integer && !canBeInteger(u) || d === ValueTypeKind.Float && !canBeFloat(u) || d === ValueTypeKind.String && !canBeString(u) || d === ValueTypeKind.Boolean && !canBeBoolean(u) ? {
			kind: NodeKind.Error,
			begin: e.begin,
			end: e.end,
			message: `This value cannot be ${d}, must be ${stringifyValueType(u)}`,
			value: e.value
		} : e;
	}
	visitErrorNode(e, l) {
		return e;
	}
	visitGroupNode(e, l) {
		return {
			...e,
			children: e.children.map((e) => this.visitNode(e, l))
		};
	}
	visitBinaryOperationNode(e, l) {
		return {
			...e,
			left: this.visitNode(e.left, l),
			operator: this.visitNode(e.operator, l),
			right: this.visitNode(e.right, l)
		};
	}
	visitLogicOperatorNode(e, l) {
		return e;
	}
	visitParenOpenNode(e, l) {
		return e;
	}
	visitParenCloseNode(e, l) {
		return e;
	}
	visit(e, l) {
		let u = {
			variableType: void 0,
			variables: l.variables,
			valueTypeKindOperators: l.valueTypeKindOperators
		};
		return this.visitNode(e, u);
	}
};
const allOperators = [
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
	let l = [];
	return e.forEach((e) => {
		let u = [];
		e.forEach((l) => {
			let d = u.at(-1);
			l.classes.includes("error") && d && d.classes.includes("error") ? (d.classes = [...new Set([...l.classes, ...d.classes])], d.end = l.end, d.value += l.value, l.messages !== void 0 && (d.messages = [...new Set([...d.messages || [], ...l.messages])])) : u.push({ ...l });
			let f = e.at(-1), p = u.at(-1);
			f === l && p.value === "" && p.begin === p.end && (p.value += " ", p.end += 1);
		}), l.push(u);
	}), l;
}
function hasErrors(e) {
	for (let l = 0; l < e.length; ++l) for (let u = 0; u < e[l].length; ++u) if (e[l][u].classes.includes("dbf-error")) return !0;
	return !1;
}
var _tmpl$ = /* @__PURE__ */ template("<div class=dbf-error-message>"), _tmpl$2 = /* @__PURE__ */ template("<div class=dbf-details><div class=dbf-details-content></div><div class=dbf-copyright>Databit Filters");
function Filters(e) {
	let l = mergeProps(defaultFiltersProps, e), d = new Scanner(), f = new Parser(), m = new CodeCompletionHintsVisitor(), h = new CodeCompletions(), g = new SyntaxHighlightVisitor(), _ = new NodesToOutputVisitor(), v = new TypesVisitor();
	h.variableCompletionsFn = l.variableCompletionsFn, h.valueCompletionsFn = l.valueCompletionsFn, h.operatorCompletionsFn = (e, u) => {
		let d = l.variables[u];
		if (d === void 0) return allOperators.filter((l) => l.includes(e));
		let f = getValueTypeKinds(d);
		return [...new Set(f.map((e) => valueTypeKindOperators[e]).flat())].filter((l) => l.includes(e));
	}, h.logicOperatorCompletionsFn = (e) => ["and", "or"].filter((l) => l.includes(e));
	let b = emptyRootNode(), [x, S] = createSignal({
		selectionStart: 0,
		selectionEnd: 0
	}), [C, w] = createSignal(!1), [T, E] = createSignal(["dbf-filters-input"]);
	createEffect(() => {
		C() === !1 && E(["dbf-filters-input"]);
	});
	function D() {
		C() && E(["dbf-filters-input", "dbf-has-errors"]);
	}
	function O({ source: e }) {
		let u = d.scan(e), p = f.parse(u);
		b = v.visit(p, {
			variables: l.variables,
			valueTypeKindOperators
		});
		let m = mergeErrors(g.visit(b, e));
		return w(hasErrors(m)), l.onValueChange({
			value: e,
			output: _.visit(b)
		}), m;
	}
	function k({ selectionStart: e, selectionEnd: l }) {
		S({
			selectionStart: e,
			selectionEnd: l
		});
		let u = m.visit(b, e);
		return h.get(u);
	}
	return [createComponent(Input, {
		get value() {
			return l.value;
		},
		get class() {
			return T();
		},
		get placeholder() {
			return l.placeholder;
		},
		parser: O,
		onCodeCompletion: k,
		onBlur: D
	}), (() => {
		var e = _tmpl$2(), d = e.firstChild;
		return insert(d, createComponent(Show, {
			get when() {
				return T().includes("dbf-has-errors");
			},
			get children() {
				var e = _tmpl$();
				return insert(e, () => l.errorMessage), e;
			}
		})), e;
	})()];
}
function createDatabitFilters(e, l = {}) {
	let [d, f] = createSignal(l), p = render(() => createComponent(Filters, d), e);
	return {
		updateProps(e) {
			f((l) => ({
				...l,
				...e
			}));
		},
		updateProp(e, l) {
			f((u) => ({
				...u,
				[e]: l
			}));
		},
		dispose() {
			p();
		}
	};
}
function integer() {
	return { kind: ValueTypeKind.Integer };
}
function float() {
	return { kind: ValueTypeKind.Float };
}
function string() {
	return { kind: ValueTypeKind.String };
}
function boolean() {
	return { kind: ValueTypeKind.Boolean };
}
var FiltersOutputVisitor = class {
	visitNode(e, l) {
		switch (e.type) {
			case "condition": return this.visitConditionNode(e, l);
			case "logic": return this.visitLogicNode(e, l);
		}
	}
};
export { Filters as DatabitFilters, FiltersOutputVisitor, ValueTypeKind, boolean, canBeBoolean, canBeFloat, canBeInteger, canBeString, createDatabitFilters as createFilters, float, getValueTypeKinds, integer, string, stringifyValueType };
