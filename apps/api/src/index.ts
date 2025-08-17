import { Hono } from 'hono';
import { z } from 'zod';
import { irSchema, type GraphIR, toMermaid, toD2 } from '@diagramboard/core';


const app = new Hono();

app.get('/api/ping', c => c.json({ ok: true }));

const convertBody = z.object({
  ir: irSchema,
  target: z.enum(['mermaid', 'd2'])
});

app.post('/api/convert', async c => {
  const data = await c.req.json();
  const parsed = convertBody.safeParse(data);
  if (!parsed.success) return c.json({ error: parsed.error.flatten() }, 400);

  const { ir, target } = parsed.data as { ir: GraphIR; target: 'mermaid'|'d2' };
  const out = target === 'mermaid' ? toMermaid(ir) : toD2(ir);
  return c.json({ out });
});

export default app;
