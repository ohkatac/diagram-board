/** ========== D2 モデル（D2準拠。保存は .d2 生成） ========== */

// 汎用ノード
export type BaseShape =
  | 'rectangle'
  | 'rounded'
  | 'circle'
  | 'oval'
  | 'diamond'
  | 'hexagon'
  | 'cloud'
  | 'stadium'
  | 'cylinder';

// 「UIには出すが D2 では特別扱いしない」拡張 shape
export type ExtraShape = 'class' | 'sql_table';

// UI では両方見せるが、.d2 生成時は ExtraShape を Base と同様に扱う（= 特別処理しない）
export type D2Shape = BaseShape | ExtraShape;

export type D2Edge = { from: string; to: string; label?: string; kind?: '--' | '->' | '<-' | '<->' };

export type D2Container = { id: string; label?: string; children: string[] };

// ▼ ベーシックノードのみ（class/sql_table の専用フィールドは持たない）
export type D2Node = {
  id: string;
  label?: string;
  shape?: D2Shape;
  className?: string; // .class 指定などの用途（任意）
};

export type D2Doc = {
  title?: string;
  direction?: 'right' | 'left' | 'down' | 'up';
  layout?: 'dagre' | 'elk';
  nodes: D2Node[];
  edges: D2Edge[];
  containers?: D2Container[];
  classes?: Record<string, string>; // .class の宣言（オプション）
};

/** ========== .d2 生成 ========== */

const esc = (s: string) => s.replace(/["]/g, '\\"');

// ExtraShape は D2 では特別扱いしない（= shape 出力しない or 無視）
function isBaseShape(s?: D2Shape): s is BaseShape {
  return !!s && !['class', 'sql_table'].includes(s as string);
}

export function toD2(doc: D2Doc): string {
  const out: string[] = [];
  if (doc.title) out.push(`title: "${esc(doc.title)}"`);
  if (doc.direction) out.push(`direction: ${doc.direction}`);

  // 1) .class 定義（任意）
  if (doc.classes && Object.keys(doc.classes).length) {
    for (const [cls, def] of Object.entries(doc.classes)) {
      out.push(`.${cls}: { ${def} }`);
    }
  }

  // 2) コンテナに含まれるID集合
  const contained = new Set<string>();
  for (const g of doc.containers ?? []) for (const id of g.children) contained.add(id);

  // 3) ノード出力（コンテナ内→ルート）
  const emitNode = (n: D2Node, indent = '') => {
    // ラベルだけの最短形
    if (!n.shape && !n.className && n.label) {
      out.push(`${indent}${n.id}: "${esc(n.label)}"`);
      return;
    }

    // ブロックで出力
    out.push(`${indent}${n.id}: {`);
    if (n.label) out.push(`${indent}  label: "${esc(n.label)}"`);
    if (isBaseShape(n.shape)) out.push(`${indent}  shape: ${n.shape}`); // ExtraShape は出力しない
    if (n.className) out.push(`${indent}  class: ${n.className}`);
    out.push(`${indent}}`);
  };

  // 3-1) コンテナ
  for (const g of doc.containers ?? []) {
    out.push(`${g.id}: ${g.label ? `"${esc(g.label)}"` : ''} {`.trim());
    for (const cid of g.children) {
      const n = doc.nodes.find((x) => x.id === cid);
      if (n) emitNode(n, '  ');
    }
    out.push(`}`);
  }

  // 3-2) ルート直下
  for (const n of doc.nodes) if (!contained.has(n.id)) emitNode(n);

  // 4) エッジ
  for (const e of doc.edges) {
    const kind = e.kind ?? '->';
    out.push(`${e.from} ${kind} ${e.to}${e.label ? `: "${esc(e.label)}"` : ''}`);
  }

  return out.join('\n');
}
