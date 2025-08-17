<script lang="ts">
  import { doc } from '$lib/state/doc.store';
  import { get } from 'svelte/store';

  let direction = get(doc).direction ?? 'right';
  let layout    = get(doc).layout    ?? 'elk';

  // 入力のたびに即時反映（レンダリングは後述の EditorCanvas 修正で確実に追従）
  $: doc.update(d => ({ ...d, direction, layout }));
</script>

<div class="sec">
  <h4>Diagram</h4>

  <sl-select label="Direction" value={direction} hoist
    on:sl-change={(e:any)=> direction = e.target.value}>
    <sl-option value="right">right</sl-option>
    <sl-option value="left">left</sl-option>
    <sl-option value="down">down</sl-option>
    <sl-option value="up">up</sl-option>
  </sl-select>

  <sl-select label="Layout" value={layout} hoist
    on:sl-change={(e:any)=> layout = e.target.value}>
    <sl-option value="elk">elk</sl-option>
    <sl-option value="dagre">dagre</sl-option>
  </sl-select>
</div>

<style>
  .sec { display:grid; gap:8px; }
  sl-select::part(base) { inline-size: 100%; }
</style>
