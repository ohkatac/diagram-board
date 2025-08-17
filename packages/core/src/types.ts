export type NodeKind = 'service'|'db'|'storage'|'queue'|'ext'|'group';

export type GraphIR = {
  version: 1;
  nodes: { id: string; label: string; kind?: NodeKind; group?: string }[];
  edges: { from: string; to: string; label?: string }[];
  groups?: { id: string; label: string; style?: 'boundary'|'swimlane' }[];
  view?: { layout?: 'layered'|'grid'; theme?: string };
  meta?: { title?: string; tags?: string[] };
};
