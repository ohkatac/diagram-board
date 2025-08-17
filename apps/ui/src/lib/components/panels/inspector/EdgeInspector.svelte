<!-- apps/ui/src/lib/components/panels/inspector/EdgeInspector.svelte -->
<script lang="ts">
  import { doc } from '$lib/state/doc.store';
  import { get } from 'svelte/store';
  import type { D2Edge } from '$lib/d2/d2doc';
  export let index: number;

  $: d = get(doc);
  $: e = d.edges[index] as D2Edge | undefined;
  $: nodes = d.nodes.map(n => n.id);

  function set<K extends keyof D2Edge>(key: K, v: D2Edge[K]) {
    doc.update(x => ({ ...x, edges: x.edges.map((ee,i) => i===index ? { ...ee, [key]: v } as D2Edge : ee) }));
  }
</script>

{#if !e}
  <p>Edge not found.</p>
{:else}
  <h3>Edge</h3>

  <sl-select label="Kind" value={e.kind ?? '->'} on:sl-change={(ev:any)=> set('kind', ev.target.value)}>
    <sl-option value="--">-- (undirected)</sl-option>
    <sl-option value="->">-&gt; (forward)</sl-option>
    <sl-option value="<-">&lt;- (backward)</sl-option>
    <sl-option value="<->">&lt;-&gt; (both)</sl-option>
  </sl-select>

  <sl-select label="From" value={e.from} on:sl-change={(ev:any)=> set('from', ev.target.value)}>
    {#each nodes as nid (nid)}<sl-option value={nid}>{nid}</sl-option>{/each}
  </sl-select>

  <sl-select label="To" value={e.to} on:sl-change={(ev:any)=> set('to', ev.target.value)}>
    {#each nodes as nid (nid)}<sl-option value={nid}>{nid}</sl-option>{/each}
  </sl-select>

  <sl-input label="Label" value={e.label ?? ''} on:sl-input={(ev:any)=> set('label', ev.target.value)}></sl-input>
{/if}
