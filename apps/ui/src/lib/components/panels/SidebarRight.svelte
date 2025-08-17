<!-- apps/ui/src/lib/components/panels/SidebarRight.svelte -->
<script lang="ts">
	import InspectorHost from './inspector/InspectorHost.svelte';
	import { ui } from '$lib/state/selection.store';
	let rightCollapsed = false;
	$: ui.update((s) => ({ ...s, rightCollapsed }));
	function toggle() {
		rightCollapsed = !rightCollapsed;
	}
</script>

<div class="wrap" data-collapsed={rightCollapsed}>
	<div class="head">
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<sl-icon-button
			class="toggle"
			size="small"
			label="Toggle left sidebar"
			name={rightCollapsed ? 'chevron-bar-left' : 'chevron-bar-right'}
			style="font-size: 1.5rem;"
			on:click={toggle}
		></sl-icon-button>
	</div>
	{#if !rightCollapsed}
		<div class="scroll"><InspectorHost /></div>
	{/if}
</div>

<style>
	.wrap {
		height: 96%;
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
		border-radius: 10px;
		background: #fff;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}
	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-bottom: 1px solid #f1f5f9;
		padding: 6px;
		min-height: 32px;
	}
	.scroll {
		overflow: auto;
		padding: 8px;
	}
	.wrap[data-collapsed='true'] .head {
		justify-content: center;
		padding: 4px 2px;
	}
</style>
