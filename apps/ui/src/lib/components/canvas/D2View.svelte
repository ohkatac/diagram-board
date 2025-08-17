<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';

	export let source = ''; // D2 テキスト
	export let layout: 'dagre' | 'elk' = 'dagre'; // レイアウト
	export let themeID: number = 0; // 0: Light
	export let sketch = false; // 手書き風

	// ズーム/パン（シンプル実装）
	export let zoom = 1;
	export let pan = { x: 0, y: 0 };

	let svg = '';
	let d2: any;
	let viewport: HTMLDivElement;

	async function render() {
		if (!browser || !source) {
			svg = '';
			return;
		}
		const { D2 } = await import('@terrastruct/d2');
		d2 ||= new D2();
		const { diagram, renderOptions } = await d2.compile(source, { layout });
		svg = await d2.render(diagram, { ...renderOptions, themeID, sketch, salt: 'diagramboard' });
		// レンダ後にフィット（初回のみ軽め）
		if (zoom === 1 && pan.x === 0 && pan.y === 0) fit();
	}
	
	function setTransform() {
		const stage = viewport?.querySelector('.stage') as HTMLDivElement | null;
		if (stage) stage.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`;
	}

	$: (source, layout, themeID, sketch, render());
	
  // ★ 依存が変わるたび確実に再描画（micro デバウンス）
  $: (async () => { await Promise.resolve(); await render(); })();

	$: setTransform();

	// ざっくりフィット
	function fit() {
		const wrap = viewport;
		const svgEl = wrap?.querySelector('svg') as SVGSVGElement | null;
		if (!wrap || !svgEl) return;
		const bb = svgEl.getBBox();
		const scaleX = (wrap.clientWidth - 40) / (bb.width || 1);
		const scaleY = (wrap.clientHeight - 40) / (bb.height || 1);
		zoom = Math.max(0.2, Math.min(1.5, Math.min(scaleX, scaleY)));
		pan = {
			x: (wrap.clientWidth - bb.width * zoom) / 2 - bb.x * zoom,
			y: (wrap.clientHeight - bb.height * zoom) / 2 - bb.y * zoom
		};
		setTransform();
	}

	// マウス操作
	let dragging = false,
		last = { x: 0, y: 0 };
	function onPointerDown(e: PointerEvent) {
		dragging = true;
		last = { x: e.clientX, y: e.clientY };
		(e.target as Element).setPointerCapture(e.pointerId);
	}
	function onPointerMove(e: PointerEvent) {
		if (!dragging) return;
		pan = { x: pan.x + (e.clientX - last.x), y: pan.y + (e.clientY - last.y) };
		last = { x: e.clientX, y: e.clientY };
		setTransform();
	}
	function onPointerUp() {
		dragging = false;
	}
	function onWheel(e: WheelEvent) {
		e.preventDefault();
		const delta = Math.sign(e.deltaY) * -0.1;
		const nz = Math.max(0.2, Math.min(2, zoom + delta));
		// カーソル中心ズーム
		const rect = viewport.getBoundingClientRect();
		const cx = e.clientX - rect.left,
			cy = e.clientY - rect.top;
		pan = { x: cx - (cx - pan.x) * (nz / zoom), y: cy - (cy - pan.y) * (nz / zoom) };
		zoom = nz;
		setTransform();
	}

	// 外から呼べる操作
	export function zoomIn() {
		zoom = Math.min(2, zoom + 0.1);
		setTransform();
	}
	export function zoomOut() {
		zoom = Math.max(0.2, zoom - 0.1);
		setTransform();
	}
	export function resetView() {
		zoom = 1;
		pan = { x: 0, y: 0 };
		setTransform();
	}

	onMount(render);
</script>

<div
	class="viewport"
	bind:this={viewport}
	on:wheel={onWheel}
	on:pointerdown={onPointerDown}
	on:pointermove={onPointerMove}
	on:pointerup={onPointerUp}
	on:pointercancel={onPointerUp}
>
	<div class="stage">
		<div class="svg">
			{#if typeof svg === 'string'}
				{@html svg}
			{:else}
				<!-- 初期はなにも出さない -->
			{/if}
		</div>
	</div>
</div>

<style>
	.viewport {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: #fafafa;
		border: 1px solid #e5e7eb;
		border-radius: 10px;
	}
	.stage {
		transform-origin: 0 0;
		will-change: transform;
	}
	.svg :global(svg) {
		display: block;
	}
</style>
