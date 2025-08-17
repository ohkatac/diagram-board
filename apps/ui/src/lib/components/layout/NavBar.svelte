<script lang="ts">
  export let activeTab: 'edit' | 'src' = 'edit';
  const set = (n: 'edit'|'src') => activeTab = n;
</script>

<div class="tabs">
  <button class:selected={activeTab==='edit'} on:click={() => set('edit')}>Editor</button>
  <button class:selected={activeTab==='src'}  on:click={() => set('src')}>D2 Source</button>
</div>

<style>
  .tabs { height: 100%; display:flex; gap:6px; align-items:center; padding: 0 8px; }
  button { font-size: 13px; padding: 4px 8px; border: 1px solid #e5e7eb; background:#fff; border-radius: 6px; }
  button.selected { background:#eef2ff; border-color:#c7d2fe; }
</style>
