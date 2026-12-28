# HEAT Project 研究彙編

以 [Fumadocs](https://fumadocs.dev) 與 Next.js 建置的文件網站，語言為繁體中文（香港）。

## 開發

```bash
pnpm install
pnpm dev
```

開啟 <http://localhost:3000> 即可瀏覽文件（首頁直接顯示文件內容，不設獨立落地頁）。

## 目錄結構

| 路徑 | 說明 |
| --- | --- |
| `app/(docs)` | 文件版面與萬用路由（網站根目錄） |
| `app/api/search` | 站內搜尋 API |
| `content/docs` | MDX 文件內容與 `meta.json` 導覽設定 |
| `lib/source.ts` | 內容來源與頁面樹 |
| `lib/layout.shared.tsx` | 版面選項與繁體中文（香港）介面翻譯 |
| `app/global.css` | 深色主題、橙色主色與版面樣式 |

## 建置

```bash
pnpm build
pnpm start
```
