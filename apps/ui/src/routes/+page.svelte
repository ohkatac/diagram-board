<!-- apps/ui/src/routes/+page.svelte （該当部分のみ） -->
<script lang="ts">
	import Header from '$lib/components/layout/Header.svelte';
	import NavBar from '$lib/components/layout/NavBar.svelte';
	import SidebarLeft from '$lib/components/panels/SidebarLeft.svelte';
	import SidebarRight from '$lib/components/panels/SidebarRight.svelte';
	import EditorCanvas from '$lib/components/canvas/EditorCanvas.svelte';
	import { ui } from '$lib/state/selection.store';

	let activeTab: 'edit' | 'src' = 'edit';
</script>

<div class="page">
	<header class="top"><Header /></header>
	<nav class="nav"><NavBar bind:activeTab /></nav>

	<!-- ↓ CSS 変数で左右の列幅を指定。右は畳んでも 20px 残す -->
	<main
		class="main"
		style={`--left-col:${$ui.leftCollapsed ? '48px' : '254px'}; --right-col:${$ui.rightCollapsed ? '48px' : '254px'};`}
	>
		<aside class="left"><SidebarLeft /></aside>
		<section class="center"><EditorCanvas {activeTab} /></section>
		<aside class="right"><SidebarRight /></aside>
	</main>
</div>

<style>
	.page {
		height: 100%;
		display: grid;
		grid-template-rows: 48px 36px 1fr;
	}
	.top {
		border-bottom: 1px solid #e5e7eb;
		background: #fff;
	}
	.nav {
		border-bottom: 1px solid #e5e7eb;
		background: #fff;
	}
	.main {
    --left-col: 254px;
		height: 100%;
		display: grid;
		grid-template-columns: var(--left-col, 220px) 1fr var(--right-col, 320px);
		gap: 12px;
		padding: 12px;
		overflow: hidden; /* 画面全体の縦スクロールは出さない */
	}
	.left,
	.right,
	.center {
		overflow: hidden;
	} /* 各パネル内で縦スクロールさせる */
</style>
