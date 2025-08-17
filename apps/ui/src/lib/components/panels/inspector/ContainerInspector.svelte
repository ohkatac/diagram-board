<!-- apps/ui/src/lib/components/panels/inspector/ContainerInspector.svelte -->
<script lang="ts">
  import { doc } from '$lib/state/doc.store';
  import { get } from 'svelte/store';
  export let id: string;

  $: d = get(doc);
  $: g = d.containers?.find(c => c.id === id);

  function setLabel(v: string) {
    doc.update(x => ({ ...x, containers: (x.containers ?? []).map(c => c.id===id ? { ...c, label: v } : c) }));
  }
  function removeChild(cid: string) {
    doc.update(x => ({ ...x, containers: (x.containers ?? []).map(c => c.id===id ? { ...c, children: c.children.filter(a => a!==cid) } : c) }));
  }
  function addChild(nid: string) {
    if (!nid) return;
    doc.update(x => {
      const arr = (x.containers ?? []).map(c => c.id===id ? { ...c, children: c.children.includes(nid) ? c.children : [...c.children, nid] } : c);
      return { ...x, containers: arr };
    });
  }
  function deleteContainer() {
    doc.update(x => ({ ...x, containers: (x.containers ?? []).filter(c => c.id!==id) }));
  }

  $: available = d.nodes.map(n => n.id).filter(nid => !g?.children.includes(nid));
</script>

{#if !g}
  <p>Container not found.</p>
{:else}
  <h3>Container</h3>
  <sl-input label="ID" value={g.id} disabled></sl-input>
  <sl-input label="Label" value={g.label ?? ''} on:sl-input={(e:any)=> setLabel(e.target.value)}></sl-input>

  <sl-divider></sl-divider>
  <h4>Children</h4>
  {#if g.children.length === 0}<p style="opacity:.7">No children</p>{/if}
  {#each g.children as cid (cid)}
    <div class="row">
      <code>{cid}</code>
      <sl-button
        size="small"
        variant="danger"
        type="button"
        role="button"
        tabindex="0"
        on:click={() => removeChild(cid)}
        on:keydown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { removeChild(cid); } }}
      >Remove</sl-button>
    </div>
  {/each}

  <div class="add">
    <sl-select placeholder="Add node…" on:sl-change={(e:any)=> addChild(String(e.target.value))}>
      {#each available as nid (nid)}<sl-option value={nid}>{nid}</sl-option>{/each}
    </sl-select>
  </div>

  <sl-divider></sl-divider>
  <sl-button
    variant="danger"
    on:click={deleteContainer}
    on:keydown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { deleteContainer(); } }}
    type="button"
    role="button"
    tabindex="0"
  >Delete Container</sl-button>
{/if}

<style>
  .row { display:grid; grid-template-columns: 1fr auto; align-items:center; gap:8px; padding:4px 0; }
  .add { margin-top: 8px; }
</style>
