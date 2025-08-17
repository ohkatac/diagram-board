<script lang="ts">
	import { doc } from '$lib/state/doc.store';
	import { selection } from '$lib/state/selection.store';
	import AddEdgeDialog from './shared/AddEdgeDialog.svelte';
	import type { D2Doc } from '$lib/d2/d2doc';

	// ストア購読（$doc で再描画）
	$: d = $doc as D2Doc;
	$: nodesBasic = d.nodes.filter(
		(n) => !n.shape || (n.shape !== 'class' && n.shape !== 'sql_table')
	);
	$: containers = d.containers ?? [];
	$: edges = d.edges;

	function nextId(base: string, exists: (id: string) => boolean) {
		let i = 1,
			id = `${base}${i}`;
		while (exists(id)) {
			i++;
			id = `${base}${i}`;
		}
		return id;
	}

	function addNode(kind: 'node' | 'class' | 'sql') {
		doc.update((x) => {
			const id = nextId(kind === 'class' ? 'Cls' : kind === 'sql' ? 'Tbl' : 'N', (t) =>
				x.nodes.some((n) => n.id === t)
			);
			const newNode =
				kind === 'class'
					? ({ id, shape: 'class', classDef: { name: id, fields: [], methods: [] } } as const)
					: kind === 'sql'
						? ({ id, shape: 'sql_table', table: { name: id, columns: [] } } as const)
						: ({ id, label: id } as const);
			return { ...x, nodes: [...x.nodes, newNode] };
		});
	}
	function removeNode(id: string) {
		doc.update((x) => ({
			...x,
			nodes: x.nodes.filter((n) => n.id !== id),
			edges: x.edges.filter((e) => e.from !== id && e.to !== id),
			containers: (x.containers ?? []).map((g) => ({
				...g,
				children: g.children.filter((c) => c !== id)
			}))
		}));
	}
	function addContainer() {
		doc.update((x) => ({
			...x,
			containers: [
				...(x.containers ?? []),
				{ id: nextId('C', (t) => (x.containers ?? []).some((c) => c.id === t)), children: [] }
			]
		}));
	}
	function removeContainer(id: string) {
		doc.update((x) => ({ ...x, containers: (x.containers ?? []).filter((c) => c.id !== id) }));
	}
	function removeEdge(i: number) {
		doc.update((x) => ({ ...x, edges: x.edges.filter((_, j) => j !== i) }));
	}

	// Add Edge モーダル制御（親→子 一方向）
	let showEdgeDialog = false;
	const openAddEdge = () => (showEdgeDialog = true);
	const onDialogClosed = () => (showEdgeDialog = false);
</script>

<!-- Add Edge ダイアログ：open は一方向、閉じたら closed を受けて同期 -->
<AddEdgeDialog open={showEdgeDialog} on:closed={onDialogClosed} />

<sl-menu class="block">
	<!-- Nodes -->
	<sl-menu-label>Nodes</sl-menu-label>
	{#each nodesBasic as n (n.id)}
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<sl-menu-item on:click={() => selection.set({ kind: 'node', id: n.id })}>
			<div class="label">{n.label ?? n.id}</div>
			<span slot="suffix">
				<sl-button
					size="small"
					variant="text"
					circle
					on:click|stopPropagation={() => removeNode(n.id)}>×</sl-button
				>
			</span>
		</sl-menu-item>
	{/each}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<sl-menu-item class="add" on:click={() => addNode('node')}>+ Node</sl-menu-item>

	<sl-divider></sl-divider>

	<!-- Edges -->
	<sl-menu-label>Edges</sl-menu-label>
	{#each edges as e, i (i)}
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<sl-menu-item on:click={() => selection.set({ kind: 'edge', index: i })}>
			<div class="label">{e.kind ?? '->'} {e.from} → {e.to}</div>
			<span slot="suffix">
				<sl-button size="small" variant="text" circle on:click|stopPropagation={() => removeEdge(i)}
					>×</sl-button
				>
			</span>
		</sl-menu-item>
	{/each}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<sl-menu-item class="add" on:click={openAddEdge}>+ Add Edge…</sl-menu-item>

	<sl-divider></sl-divider>

	<!-- Container -->
	<sl-menu-label>Container</sl-menu-label>
	{#each containers as g (g.id)}
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<sl-menu-item on:click={() => selection.set({ kind: 'container', id: g.id })}>
			<div class="label">{g.label ?? g.id}</div>
			<span slot="suffix">
				<sl-button
					size="small"
					variant="text"
					circle
					on:click|stopPropagation={() => removeContainer(g.id)}>×</sl-button
				>
			</span>
		</sl-menu-item>
	{/each}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<sl-menu-item class="add" on:click={addContainer}>+ Container</sl-menu-item>
</sl-menu>

<style>
	.block {
		width: 100%;
	}
	.label {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	sl-menu-item::part(base):hover {
		background: #eef2ff;
	}
	sl-button[variant='text'][circle] {
		font-weight: 700;
	}
</style>
