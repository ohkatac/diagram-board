<!-- apps/ui/src/lib/components/panels/inspector/InspectorHost.svelte -->
<script lang="ts">
	import { selection } from '$lib/state/selection.store';
	import ContainerInspector from './ContainerInspector.svelte';
	import NodeInspector from './NodeInspector.svelte';
	import EdgeInspector from './EdgeInspector.svelte';
</script>

{#if $selection.kind === 'container'}
	<ContainerInspector id={$selection.id} />
{:else if $selection.kind === 'node'}
	<!-- shape により差し替え。NodeInspector 内で class/sql_table を検出して注意書き表示あり -->
	<NodeInspector id={$selection.id} />
{:else if $selection.kind === 'edge'}
	<EdgeInspector index={$selection.index} />
{:else}
	<p style="opacity:.7">Select an element from the left.</p>
{/if}
