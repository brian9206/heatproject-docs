# HEAT Project 研究彙編

以 [Fumadocs](https://fumadocs.dev) 與 Next.js 建置的文件網站，語言為繁體中文（香港），採靜態匯出。

## 開發

```bash
pnpm install
pnpm dev
```

開啟 <http://localhost:3000> 即可瀏覽文件（首頁直接顯示文件內容，不設獨立落地頁）。

## 建置與預覽

```bash
pnpm build
pnpm preview
```

靜態輸出位於 `out/`。搜尋使用靜態索引，於瀏覽器端執行。

## 部署至 GitHub Pages

專案包含 `.github/workflows/deploy.yml`，推送至 `main` 分支或手動觸發時會自動建置並部署至 GitHub Pages。

請在 GitHub 儲存庫的 **Settings → Pages → Build and deployment** 將 **Source** 設為 **GitHub Actions**。

工作流程會自動推算 `NEXT_PUBLIC_BASE_PATH` 與 `NEXT_PUBLIC_SITE_URL`：

- 專案頁面（`<owner>/<repo>`）：base path 為 `/<repo>`
- 使用者／組織頁面（`<owner>.github.io`）：base path 為空

如需自訂網域，請於建置時將 `NEXT_PUBLIC_BASE_PATH` 設為空並設定 `NEXT_PUBLIC_SITE_URL`。

## 目錄結構

| 路徑 | 說明 |
| --- | --- |
| `app/(docs)` | 文件版面與萬用路由（網站根目錄） |
| `app/api/search` | 建置時匯出的靜態搜尋索引 |
| `content/docs` | MDX 文件內容與 `meta.json` 導覽設定 |
| `lib/source.ts` | 內容來源與頁面樹 |
| `lib/layout.shared.tsx` | 版面選項與繁體中文（香港）介面翻譯 |
| `app/global.css` | 深色主題、橙色主色與版面樣式 |
