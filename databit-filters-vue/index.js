import { computed, createElementBlock, defineComponent, onMounted, onUnmounted, openBlock, useTemplateRef, watchEffect } from "vue";
import { createFilters } from "@databit/filters";
var _hoisted_1 = { ref: "root" }, DatabitFilters_default = /* @__PURE__ */ defineComponent({
	__name: "DatabitFilters",
	props: {
		value: {},
		placeholder: {},
		errorMessage: {},
		onValueChange: { type: Function },
		variableCompletionsFn: { type: Function },
		valueCompletionsFn: { type: Function },
		variables: {}
	},
	setup(l) {
		let u = l, d = useTemplateRef("root"), f, p = computed(() => ({
			value: u.value,
			errorMessage: u.errorMessage,
			variables: u.variables,
			placeholder: u.placeholder,
			onValueChange: u.onValueChange,
			valueCompletionsFn: u.valueCompletionsFn,
			variableCompletionsFn: u.variableCompletionsFn
		}));
		return onMounted(() => {
			f = createFilters(d.value, p.value);
		}), onUnmounted(() => {
			f && f.dispose();
		}), watchEffect(() => {
			let e = p.value;
			f && f.updateProps(e);
		}), (e, l) => (openBlock(), createElementBlock("div", _hoisted_1, null, 512));
	}
});
export { DatabitFilters_default as DatabitFilters };
