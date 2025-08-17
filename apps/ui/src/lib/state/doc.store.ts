// apps/ui/src/lib/state/doc.store.ts
import { writable } from 'svelte/store';
import type { D2Doc } from '$lib/d2/d2doc';

// アプリの初期状態（Nodes 2 / Edge 1 / Container 1）
export const initialDoc: D2Doc = {
  direction: 'right',      // お好みで 'right' / 'down' など
  layout: 'elk',           // 既定レイアウト（'dagre' でもOK）
  nodes: [
    { id: 'N1', label: 'Node 1' },
    { id: 'N2', label: 'Node 2' }
  ],
  edges: [
    { from: 'N1', to: 'N2', kind: '->' }
  ],
  containers: [
    { id: 'C1', label: 'Group', children: ['N1', 'N2'] }
  ]
};

export const doc = writable<D2Doc>(initialDoc);

// ワンクリックで初期状態に戻すユーティリティ
export const resetDoc = () => {
  doc.set(structuredClone(initialDoc));
}
