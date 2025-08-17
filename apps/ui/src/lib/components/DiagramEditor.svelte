<script lang="ts">
	import D2View from '$lib/components/canvas/D2View.svelte';
	import { toD2, type D2Doc } from '$lib/d2/d2doc';

	export let doc: D2Doc;

	let themeID = 0;
	let sketch = false;
	$: layout = doc.layout ?? 'dagre';

	// ナビ折り畳み
	let collapsed = false;

	// エッジ作成フォーム
	let edgeFrom = '';
	let edgeTo = '';

	// D2 ソース
	$: d2src = toD2(doc);

	// 編集アクション
	function addNode() {
		let i = 1,
			id: string;
		do {
			id = `n${i++}`;
		} while (doc.nodes.some((n) => n.id === id));
		doc = { ...doc, nodes: [...doc.nodes, { id, label: `Node ${i - 1}` }] };
	}
	function removeNode(id: string) {
		doc = {
			...doc,
			nodes: doc.nodes.filter((n) => n.id !== id),
			edges: doc.edges.filter((e) => e.from !== id && e.to !== id)
		};
	}
	function renameNode(id: string, label: string) {
		doc = { ...doc, nodes: doc.nodes.map((n) => (n.id === id ? { ...n, label } : n)) };
	}
	function addEdge() {
		if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
		doc = { ...doc, edges: [...doc.edges, { from: edgeFrom, to: edgeTo }] };
		edgeFrom = '';
		edgeTo = '';
	}
	function removeEdge(idx: number) {
		doc = { ...doc, edges: doc.edges.filter((_, i) => i !== idx) };
	}

	// D2View の操作
	let view: D2View;
</script>

<div class="editor" class:collapsed>
	<!-- 左ナビ（折り畳み可） -->
	<aside class:collapsed>
		<div class="nav-head">
			<sl-button
				size="small"
				variant="default"
				aria-label="Toggle sidebar"
				role="button"
				tabindex="0"
				on:click={() => (collapsed = !collapsed)}
				on:keydown={(e: KeyboardEvent) => {
					if (e.key === 'Enter' || e.key === ' ') {
						collapsed = !collapsed;
						e.preventDefault();
					}
				}}
			>
				{collapsed ? '▶' : '◀'}
			</sl-button>
			{#if !collapsed}<strong>Tools</strong>{/if}
		</div>

		{#if !collapsed}
			<div class="section">
				<sl-button
					variant="primary"
					aria-label="Toggle sidebar"
					role="button"
					tabindex="0"
					on:click={addNode}
					on:keydown={(e: KeyboardEvent) => {
						if (e.key === 'Enter' || e.key === ' ') {
							addNode();
							e.preventDefault();
						}
					}}
					caret>+ Node</sl-button
				>
			</div>

			<div class="section">
				<label for="layout-select">Layout</label>
				<sl-select
					id="layout-select"
					value={layout}
					on:sl-change={(e: any) => (doc = { ...doc, layout: e.target.value })}
				>
					<sl-option value="dagre">dagre</sl-option>
					<sl-option value="elk">elk</sl-option>
				</sl-select>

				<label for="theme-id-input">Theme ID</label>
				<sl-input
					id="theme-id-input"
					type="number"
					min="0"
					value={String(themeID)}
					on:sl-change={(e: any) => (themeID = +e.target.value)}
				></sl-input>

				<div class="row">
					<sl-switch checked={sketch} on:sl-change={(e: any) => (sketch = e.target.checked)}
						>Sketch</sl-switch
					>
				</div>

				<div class="row">
					<sl-button-group>
						<sl-button
							role="button"
							tabindex="0"
							on:click={() => view?.zoomOut()}
							on:keydown={(e: KeyboardEvent) => {
								if (e.key === 'Enter' || e.key === ' ') {
									view?.zoomOut();
									e.preventDefault();
								}
							}}>-</sl-button
						>
						<sl-button
							role="button"
							tabindex="0"
							on:click={() => view?.resetView()}
							on:keydown={(e: KeyboardEvent) => {
								if (e.key === 'Enter' || e.key === ' ') {
									view?.resetView();
									e.preventDefault();
								}
							}}>Reset</sl-button
						>
						<sl-button
							role="button"
							tabindex="0"
							on:click={() => view?.zoomIn()}
							on:keydown={(e: KeyboardEvent) => {
								if (e.key === 'Enter' || e.key === ' ') {
									view?.zoomIn();
									e.preventDefault();
								}
							}}>+</sl-button
						>
					</sl-button-group>
				</div>
			</div>

			<div class="section">
				<h4 style="margin:0 0 6px;">Add Edge</h4>
				<sl-select
					placeholder="from"
					value={edgeFrom}
					on:sl-change={(e: any) => (edgeFrom = e.target.value)}
				>
					{#each doc.nodes as n}<sl-option value={n.id}>{n.id}</sl-option>{/each}
				</sl-select>
				<sl-select
					placeholder="to"
					value={edgeTo}
					on:sl-change={(e: any) => (edgeTo = e.target.value)}
				>
					{#each doc.nodes as n}<sl-option value={n.id}>{n.id}</sl-option>{/each}
				</sl-select>
				<sl-button
					role="button"
					tabindex="0"
					on:click={addEdge}
					on:keydown={(e: KeyboardEvent) => {
						if (e.key === 'Enter' || e.key === ' ') {
							addEdge();
							e.preventDefault();
						}
					}}>Connect</sl-button
				>
			</div>

			<div class="section">
				<h4 style="margin:0 0 6px;">Nodes</h4>
				{#each doc.nodes as n}
					<div class="item">
						<code>{n.id}</code>
						<sl-input
							value={n.label ?? ''}
							placeholder="label"
							on:sl-input={(e: any) => renameNode(n.id, e.target.value)}
						></sl-input>
						<sl-button
							size="small"
							variant="danger"
							role="button"
							tabindex="0"
							on:click={() => removeNode(n.id)}
							on:keydown={(e: KeyboardEvent) => {
								if (e.key === 'Enter' || e.key === ' ') {
									removeNode(n.id);
									e.preventDefault();
								}
							}}>Delete</sl-button
						>
					</div>
				{/each}
			</div>

			<div class="section">
				<h4 style="margin:0 0 6px;">Edges</h4>
				{#each doc.edges as e, i}
					<div class="item">
						<code>{e.from} → {e.to}</code>
						<sl-button
							size="small"
							variant="danger"
							role="button"
							tabindex="0"
							on:click={() => removeEdge(i)}
							on:keydown={(e: KeyboardEvent) => {
								if (e.key === 'Enter' || e.key === ' ') {
									removeEdge(i);
									e.preventDefault();
								}
							}}>Delete</sl-button
						>
					</div>
				{/each}
			</div>
		{/if}
	</aside>

	<!-- 中央キャンバス -->
	<section class="canvas">
		<D2View bind:this={view} source={d2src} {layout} {themeID} {sketch} />
	</section>
</div>

<style>
	.editor {
    --nav-col: max-content;
    display: grid;
    grid-template-columns: var(--nav-col) minmax(0, 1fr);
    gap: 12px;
    height: 100%;                /* ← ここを100%に */
    transition: grid-template-columns .2s ease;
  }
  .editor.collapsed { --nav-col: 56px; }

  aside {
    border: 1px solid #e5e7eb; border-radius: 10px; padding: 10px;
    background: #fff;
    overflow-y: auto;             /* 縦のみスクロール */
    overflow-x: hidden;           /* 横スクロール禁止 */
    max-width: 360px;             /* 伸びすぎ防止（好みで調整） */
  }

  .canvas {
    border: 1px solid #e5e7eb; border-radius: 10px;
    background: #fafafa; overflow: hidden; height: 100%;
  }

  /* フォーム系は100%幅で横はみ出し防止 */
  .section sl-select, .section sl-input, .section sl-button-group, .section sl-switch { width: 100%; }
</style>