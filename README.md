# HEAT Project Research Compendium

以 [Fumadocs](https://fumadocs.dev) 與 Next.js 建置的雙語文件網站，主要語言為英文（`en`），繁體中文（香港）（`zh`）為翻譯，採靜態匯出。

## 開發

```bash
pnpm install
pnpm dev
```

開啟 <http://localhost:3000> 即可瀏覽文件（根目錄會導向目前預設語言頁面）。

## 語系

| 語言 | 路徑 | 檔案命名 |
| --- | --- | --- |
| English（預設） | `/en` | `index.mdx`、`meta.json` |
| 繁體中文（香港） | `/zh` | `index.zh.mdx`、`meta.zh.json` |

內容以英文為主，再補上中文翻譯。技術術語保留原文，不翻譯成中文。

## 建置與預覽

```bash
pnpm build
pnpm preview
```

靜態輸出位於 `out/`。搜尋使用靜態索引，於瀏覽器端執行，會依目前語言篩選結果。

## 部署至 GitHub Pages

專案包含 `.github/workflows/deploy.yml`，推送至 `main` 分支或手動觸發時會自動建置並部署至 GitHub Pages。

請在 GitHub 儲存庫的 **Settings → Pages → Build and deployment** 將 **Source** 設為 **GitHub Actions**。

工作流程透過 `actions/configure-pages` 自動取得 `NEXT_PUBLIC_BASE_PATH` 與 `NEXT_PUBLIC_SITE_URL`，支援專案頁面（`/<repo>`）、使用者／組織頁面與自訂網域。

## 目錄結構

| 路徑 | 說明 |
| --- | --- |
| `app/[lang]` | 各語系的根版面、文件版面與萬用路由 |
| `app/(root)` | 根目錄導向頁面 |
| `app/global-not-found.tsx` | 全域 404 頁面（未符合任何路由時使用） |
| `app/api/search` | 建置時匯出的靜態搜尋索引（含所有語系） |
| `content/docs` | MDX 文件內容與 `meta.json` 導覽設定 |
| `lib/i18n.ts` | 語系設定（預設 `en`，語言清單 `en`、`zh`） |
| `lib/source.ts` | 內容來源與頁面樹 |
| `lib/layout.shared.tsx` | 版面選項與介面翻譯 |
| `app/global.css` | 深色主題、橙色主色與版面樣式 |
