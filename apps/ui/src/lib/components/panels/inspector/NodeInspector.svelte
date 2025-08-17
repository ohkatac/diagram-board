<script lang="ts">
  import { doc } from '$lib/state/doc.store';
  import type { D2Doc, D2Node, D2Shape } from '$lib/d2/d2doc';

  export let id: string;

  $: d = $doc as D2Doc;
  $: node = d.nodes.find(n => n.id === id);

  if (!node) {
    console.warn('Node not found:', id);
  }

  function patchNode(fn:(n:D2Node)=>D2Node) {
    doc.update(x => ({ ...x, nodes: x.nodes.map(n => n.id===id ? fn({ ...n }) : n) }));
  }

  // ID rename（エッジ・コンテナ参照も追従）
  let newId = id;
  function renameId() {
    const target = newId.trim();
    if (!node || !target || target === id) return;
    if (d.nodes.some(n => n.id === target)) return; // 重複回避
    doc.update(x => ({
      ...x,
      nodes: x.nodes.map(n => n.id===id ? ({ ...n, id: target }) : n),
      edges: x.edges.map(e => ({
        ...e,
        from: e.from === id ? target : e.from,
        to:   e.to   === id ? target : e.to
      })),
      containers: (x.containers ?? []).map(c => ({ ...c, children: c.children.map(ch => ch===id ? target : ch) }))
    }));
  }

  function setLabel(v:string){ patchNode(n => ({ ...n, label: v })); }

  // shape は ExtraShape（class/sql_table）含む
  function setShape(v: D2Shape){ patchNode(n => ({ ...n, shape: v })); }
</script>

{#if !node}
  <p style="opacity:.7">Node not found.</p>
{:else}
  <div class="sec">
    <sl-input label="ID" value={newId} on:sl-input={(e:any)=> newId = e.target.value }></sl-input>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <sl-button size="small" on:click={renameId} disabled={newId.trim()===id}>Rename</sl-button>

    <sl-input label="Label" value={node.label ?? ''} on:sl-input={(e:any)=> setLabel(e.target.value)}></sl-input>

    <sl-select label="Shape" value={node.shape ?? ''} hoist on:sl-change={(e:any)=> setShape(e.target.value as D2Shape)}>
      <sl-option value="">(auto)</sl-option>
      <sl-option value="rectangle">rectangle</sl-option>
      <sl-option value="rounded">rounded</sl-option>
      <sl-option value="circle">circle</sl-option>
      <sl-option value="oval">oval</sl-option>
      <sl-option value="diamond">diamond</sl-option>
      <sl-option value="hexagon">hexagon</sl-option>
      <sl-option value="cloud">cloud</sl-option>
      <sl-option value="stadium">stadium</sl-option>
      <sl-option value="cylinder">cylinder</sl-option>
      <!-- ExtraShape: D2 では特別扱いしないが UI 選択肢として残す -->
      <sl-divider></sl-divider>
      <sl-option value="class">class (UI only)</sl-option>
      <sl-option value="sql_table">sql_table (UI only)</sl-option>
    </sl-select>
  </div>
{/if}

<style>
  .sec { display:grid; gap:8px; }
  sl-input::part(base), sl-select::part(base){ inline-size:100%; }
</style>
