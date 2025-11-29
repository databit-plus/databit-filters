<script lang="ts">import { createFilters, } from "@databit/filters";
import { onDestroy, onMount } from "svelte";
let props = $props();
let rootEl = $state();
let filters = $state();
let mounted = false;
$effect(() => {
    props;
    if (mounted === false || filters === undefined) {
        return;
    }
    filters.updateProps(props);
});
onMount(() => {
    if (rootEl === undefined) {
        return;
    }
    filters = createFilters(rootEl, props);
    mounted = true;
});
onDestroy(() => {
    if (filters) {
        filters.dispose();
    }
});
</script>

<div bind:this={rootEl}></div>

<style>
:global{@import url("@databit/filters/index.css");}
</style>
