# diagram-board

```bash
npm create cloudflare@latest -- apps/ui --framework=svelte --platform=pages
cd apps/ui
npm run dev        # ローカル
npm run deploy     # デプロイ

```


## 環境ごとのリソース作成

```bash
# ログイン
npx wrangler login

# D1: 環境ごとに DB を作成（IDは出力されるのでメモ）
# npx wrangler d1 create diagramboard_dev
npx wrangler d1 create diagramboard_stg
npx wrangler d1 create diagramboard_prod

# R2: 環境ごとにバケットを作成
# npx wrangler r2 bucket create diagramboard-exports-dev
npx wrangler r2 bucket create diagramboard-exports-stg
npx wrangler r2 bucket create diagramboard-exports-prod
```
