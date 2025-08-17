import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = (e) => forward(e);
export const POST: RequestHandler = (e) => forward(e);
export const PUT: RequestHandler = (e) => forward(e);
export const DELETE: RequestHandler = (e) => forward(e);
export const PATCH: RequestHandler = (e) => forward(e);
export const OPTIONS: RequestHandler = (e) => forward(e);

const forward: RequestHandler = async ({ request, url, platform }) => {
  if (!platform?.env?.API) {
    return new Response(
      JSON.stringify({ error: 'Service binding "API" not available' }),
      { status: 500, headers: { 'content-type': 'application/json' } }
    );
  }

  // /api を含む元のパス＋クエリをそのまま使う
  const upstream = new URL(url.pathname + url.search, 'http://internal');

  // request を init に渡すと、method/headers/body を丸ごと引き継いだ Request が作られる
  // （※ 事前に request.body を読まないこと。読んだらストリームが消費されます）
  return platform.env.API.fetch(new Request(upstream, request));
};

