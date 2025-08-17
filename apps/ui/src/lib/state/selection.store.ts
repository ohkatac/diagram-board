// apps/ui/src/lib/state/selection.store.ts
import { writable } from 'svelte/store';

export type Selection =
  | { kind: 'none' }
  | { kind: 'node'; id: string }
  | { kind: 'edge'; index: number }
  | { kind: 'container'; id: string };

export const selection = writable<Selection>({ kind: 'none' });

// UI状態（左ナビ開閉・アコーディオンの開閉など）
export const ui = writable({
  leftCollapsed: false,
  rightCollapsed: false,
  accordion: { containers: true, classes: true, sqlTables: true, nodes: true, edges: false }
});
