<script>
	import '@shoelace-style/shoelace/dist/themes/light.css';
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	onMount(async () => {
		if (!browser) return;
		await Promise.all([
			import('@shoelace-style/shoelace/dist/components/button/button.js'),
			import('@shoelace-style/shoelace/dist/components/dialog/dialog.js'),
			import('@shoelace-style/shoelace/dist/components/divider/divider.js'),
			import('@shoelace-style/shoelace/dist/components/icon/icon.js'),
			import('@shoelace-style/shoelace/dist/components/icon-button/icon-button.js'),
			import('@shoelace-style/shoelace/dist/components/input/input.js'),
			import('@shoelace-style/shoelace/dist/components/menu/menu.js'),
			import('@shoelace-style/shoelace/dist/components/menu-item/menu-item.js'),
			import('@shoelace-style/shoelace/dist/components/menu-label/menu-label.js'),
			import('@shoelace-style/shoelace/dist/components/option/option.js'),
			import('@shoelace-style/shoelace/dist/components/select/select.js'),
			import('@shoelace-style/shoelace/dist/components/tree/tree.js'),
			import('@shoelace-style/shoelace/dist/components/tree-item/tree-item.js')
		]);
	});

	import { registerIconLibrary } from '@shoelace-style/shoelace/dist/utilities/icon-library.js';

	// デフォルトは Bootstrap Icons を指すように
	registerIconLibrary('default', {
		resolver: (name) => `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/${name}.svg`,
		mutator: (svg) => svg.setAttribute('fill', 'currentColor')
	});

	// Heroicons（v2）アウトライン
	registerIconLibrary('heroicons', {
		resolver: (name) => `https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/${name}.svg`,
		mutator: (svg) => svg.setAttribute('fill', 'currentColor')
	});

	// （必要なら）Heroicons ソリッドも
	registerIconLibrary('heroicons-solid', {
		resolver: (name) => `https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/solid/${name}.svg`,
		mutator: (svg) => svg.setAttribute('fill', 'currentColor')
	});
</script>

<slot />

<style>
	:global(html, body, #svelte) {
		height: 100%;
		margin: 0;
		overflow: hidden;
		background: #f8fafc;
	}
</style>
