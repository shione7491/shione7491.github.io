# Fishco｜Independent App Developer

Fishco 的繁體中文作品與支援網站。只包含公開的產品資訊、圖片及文件，不包含 Android 專案或安裝包。

## 網站結構

- `index.html`：Fishco 品牌首頁、作品入口及聯絡方式。
- `about.html`：開發者介紹與聯絡方式。
- `apps/livefishpaper/`：活魚紙六景切換與介紹、支援、隱私及開源授權頁面。
- `assets/`：共用樣式、標誌及依產品分開的圖片。

新增作品時，使用 `apps/<產品代號>/` 及 `assets/<產品代號>/`，並保留既有政策與支援網址。每款 App 的資料處理方式和隨附授權需個別確認。

## 維護與發布

網站使用靜態 HTML、CSS 和 JavaScript，不需要建置。從 GitHub Pages 設定選擇由 `main` 分支的根目錄發布。發布後請驗證首頁、各產品的政策及支援頁面可以直接開啟。

廣告驗證檔須使用廣告平台為開發者提供的正式公開記錄，放在網站根目錄 `app-ads.txt`。未取得資料時不放示例記錄。不要提交密碼、權杖或簽章資料。
