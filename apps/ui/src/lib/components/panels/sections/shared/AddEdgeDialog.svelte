<script lang="ts">
	import { doc } from '$lib/state/doc.store';
	import type { D2Doc } from '$lib/d2/d2doc';
	import { createEventDispatcher } from 'svelte';

	// 親 → 子 一方向で制御する open フラグ
	export let open = false;

	const dispatch = createEventDispatcher();
	$: d = $doc as D2Doc;

	// 階層ピッカー用データ
	$: groups = {
		Containers: (d.containers ?? []).map((c) => ({ id: c.id, label: c.label ?? c.id })),
		Nodes: d.nodes
			.filter((n) => !n.shape || (n.shape !== 'class' && n.shape !== 'sql_table'))
			.map((n) => ({ id: n.id, label: n.label ?? n.id })),
		Classes: d.nodes
			.filter((n) => n.shape === 'class')
			.map((n) => ({ id: n.id, label: (n as any).classDef?.name ?? n.id })),
		'SQL Tables': d.nodes
			.filter((n) => n.shape === 'sql_table')
			.map((n) => ({ id: n.id, label: (n as any).table?.name ?? n.id }))
	};

	let kind: '--' | '->' | '<-' | '<->' = '->';
	let fromId = '';
	let toId = '';

	const reset = () => {
		kind = '->';
		fromId = '';
		toId = '';
	};
	const close = () => {
		if (open) {
			open = false; // 自身の見た目を閉じる
			dispatch('closed'); // 親に「閉じた」を通知（親側 state も同期させる）
		}
	};

	function confirm() {
		const f = fromId.trim(),
			t = toId.trim();
		if (!f || !t || f === t) return;
		doc.update((x) => {
			if (x.edges.some((e) => e.from === f && e.to === t && (e.kind ?? '->') === kind)) return x;
			return { ...x, edges: [...x.edges, { from: f, to: t, kind }] };
		});
		reset();
		close();
	}
</script>

<sl-dialog
	label="Add Edge"
	{open}
	on:sl-show={() => {
		/* 開いた通知が必要なら dispatch('opened') など */
	}}
	on:sl-after-hide={() => {
		reset();
		close();
	}}
	on:sl-request-close={(e: CustomEvent<{ source: 'close-button' | 'keyboard' | 'overlay' }>) => {
		// デフォで閉じる。禁止したい場合は e.preventDefault()
		// ここでは閉じる → state 同期
		close();
	}}
	style="--width: 480px"
>
	<div class="form">
		<sl-select hoist label="Kind" value={kind} on:sl-change={(e: any) => (kind = e.target.value)}>
			<sl-option value="--"><sl-icon name="dash-lg"></sl-icon>(undirected)</sl-option>
			<sl-option value="->"><sl-icon name="arrow-right"></sl-icon> (forward)</sl-option>
			<sl-option value="<-"><sl-icon name="arrow-left"></sl-icon> (backward)</sl-option>
			<sl-option value="<->"><sl-icon name="arrows"></sl-icon> (both)</sl-option>
		</sl-select>

		<div class="picker">
			<!-- svelte-ignore a11y_label_has_associated_control -->
			<label>From</label>
			<sl-tree
				selection="single"
				class="tree"
				on:sl-selection-change={(e: any) => {
					const el = e.detail.selection?.[0] as HTMLElement | undefined;
					fromId = el?.dataset?.id ?? '';
				}}
			>
				{#each Object.entries(groups) as [g, items] (g)}
					<sl-tree-item expanded
						>{g}
						{#each items as it (it.id)}
							<sl-tree-item data-id={it.id}>{it.label}</sl-tree-item>
						{/each}
					</sl-tree-item>
				{/each}
			</sl-tree>
		</div>

		<div class="picker">
			<!-- svelte-ignore a11y_label_has_associated_control -->
			<label>To</label>
			<sl-tree
				selection="single"
				class="tree"
				on:sl-selection-change={(e: any) => {
					const el = e.detail.selection?.[0] as HTMLElement | undefined;
					toId = el?.dataset?.id ?? '';
				}}
			>
				{#each Object.entries(groups) as [g, items] (g)}
					<sl-tree-item expanded
						>{g}
						{#each items as it (it.id)}
							<sl-tree-item data-id={it.id}>{it.label}</sl-tree-item>
						{/each}
					</sl-tree-item>
				{/each}
			</sl-tree>
		</div>
	</div>

	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<sl-button slot="footer" variant="neutral" on:click={close}>Cancel</sl-button>
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<sl-button
		slot="footer"
		variant="primary"
		on:click={confirm}
		disabled={!fromId || !toId || fromId === toId}>Add</sl-button
	>
</sl-dialog>

<style>
	.form {
		display: grid;
		gap: 12px;
	}
	.picker {
		display: grid;
		gap: 6px;
	}
	.tree {
		border: 1px solid #e5e7eb;
		border-radius: 8px;
		padding: 6px;
		max-height: 220px;
		overflow: auto;
	}
	sl-select::part(base) {
		inline-size: 100%;
	}
</style>
