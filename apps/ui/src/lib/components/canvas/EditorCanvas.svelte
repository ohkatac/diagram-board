<script lang="ts">
	import { doc } from '$lib/state/doc.store';
	import { toD2, type D2Doc } from '$lib/d2/d2doc';
	import D2View from '$lib/components/canvas/D2View.svelte';
	import { derived } from 'svelte/store';

	export let activeTab: 'edit' | 'src' = 'edit';

	// ★ doc を“ちゃんと購読”して D2 文字列を生成（デバウンス付き）
	function debounce<T>(ms: number, fn: (v: T, set: (v: string) => void) => void) {
		let t: any;
		return (v: T, set: (v: string) => void) => {
			clearTimeout(t);
			t = setTimeout(() => fn(v, set), ms);
		};
	}
	const d2srcStore = derived(
		doc,
		(d, set) => {
			// 100ms デバウンスで連打更新に強く
			debounce(100, (v: D2Doc, s) => s(toD2(v)))(d, set);
		},
		''
	);

	// 購読用
	let d2src = '';
	const unsub = d2srcStore.subscribe((v) => (d2src = v));
	// Svelteは自動でunsubscribeするので明示不要
</script>

{#if activeTab === 'src'}
	<section class="src"><pre>{d2src}</pre></section>
{:else}
	<section class="canvas">
		<D2View source={d2src} layout="elk" themeID={0} sketch={false} />
	</section>
{/if}

<style>
	.src,
	.canvas {
		height: 95%;
		border-radius: 10px;
		background: #fff;
	}
	.canvas {
		padding: 6px;
		background: #e5e7eb;
	}
	pre {
		margin: 0;
		white-space: pre-wrap;
	}
</style>
