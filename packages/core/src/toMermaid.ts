import type { GraphIR } from './types';

export function toMermaid(ir: GraphIR): string {
  const dir = 'LR';
  const lines: string[] = [`flowchart ${dir}`];

  const groupMap = new Map<string, string[]>();
  ir.nodes.forEach(n => {
    const cls = n.kind ? `:::${n.kind}` : '';
    lines.push(`  ${n.id}["${n.label}${cls}"]`);
    if (n.group) {
      const arr = groupMap.get(n.group) ?? [];
      arr.push(n.id);
      groupMap.set(n.group, arr);
    }
  });

  ir.groups?.forEach(g => {
    const ids = groupMap.get(g.id) ?? [];
    lines.push(`  subgraph ${g.label}`);
    ids.forEach(id => lines.push(`    ${id}`));
    lines.push('  end');
  });

  ir.edges?.forEach(e => {
    const lbl = e.label ? `|${e.label}|` : '';
    lines.push(`  ${e.from} -->${lbl} ${e.to}`);
  });

  return lines.join('\n');
}
