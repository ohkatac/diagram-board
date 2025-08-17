<!-- apps/ui/src/lib/components/panels/SidebarLeft.svelte -->
<script lang="ts">
	import { ui } from '$lib/state/selection.store';
	import ElementList from './sections/ElementList.svelte';

	let leftCollapsed = false;
	$: ui.update((s) => ({ ...s, leftCollapsed }));
	const toggle = () => (leftCollapsed = !leftCollapsed);
</script>

<div class="wrap">
	<div class="scroll">
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<sl-icon-button
			class="toggle"
			size="small"
			label="Toggle left sidebar"
			name={leftCollapsed ? 'chevron-bar-right' : 'chevron-bar-left'}
      style="font-size: 1.5rem;"
			on:click={toggle}
		></sl-icon-button>

		{#if !leftCollapsed}
			<ElementList />
		{/if}
	</div>
</div>

<style>
	.wrap {
		height: 96%;
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
		border-radius: 10px;
		background: #fff;
		display: flex;
		flex-direction: column;
	}
	.scroll {
		flex: 1;
		overflow-y: auto;
		overflow-x: hidden;
		box-sizing: border-box;
		min-width: 0;
	}
</style>
