import { z } from 'zod';

export const nodeKind = z.enum(['service','db','storage','queue','ext','group']).optional();

export const irSchema = z.object({
  version: z.literal(1),
  nodes: z.array(z.object({
    id: z.string().min(1),
    label: z.string().min(1),
    kind: nodeKind,
    group: z.string().optional()
  })).min(1),
  edges: z.array(z.object({
    from: z.string().min(1),
    to: z.string().min(1),
    label: z.string().optional()
  })).optional().default([]),
  groups: z.array(z.object({
    id: z.string().min(1),
    label: z.string().min(1),
    style: z.enum(['boundary','swimlane']).optional()
  })).optional(),
  view: z.object({
    layout: z.enum(['layered','grid']).optional(),
    theme: z.string().optional()
  }).optional(),
  meta: z.object({
    title: z.string().optional(),
    tags: z.array(z.string()).optional()
  }).optional()
});

export type IR = z.infer<typeof irSchema>;
