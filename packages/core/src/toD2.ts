import type { GraphIR } from './types';

export function toD2(ir: GraphIR): string {
  const lines: string[] = [];
  ir.groups?.forEach(g => {
    lines.push(`${g.label}: {`);
    ir.nodes.filter(n => n.group === g.id).forEach(n => {
      lines.push(`  ${n.id}: "${n.label}"`);
    });
    lines.push('}');
  });
  ir.nodes.filter(n => !n.group).forEach(n => {
    lines.push(`${n.id}: "${n.label}"`);
  });
  ir.edges?.forEach(e => {
    const lbl = e.label ? `: "${e.label}"` : '';
    lines.push(`${e.from} -> ${e.to}${lbl}`);
  });
  return lines.join('\n');
}
