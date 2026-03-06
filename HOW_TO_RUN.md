# Motivibes Financial Planner - 安裝說明 (Installation Guide)

這是一個基於 React 與 Vite 開發的財務預估工具。請按照以下步驟在您的電腦上運行此項目。

## 1. 準備環境 (Prerequisites)

您的電腦需要安裝 **Node.js** (建議版本 18 或以上)。
*   如果您還沒有安裝，請前往 [nodejs.org](https://nodejs.org/) 下載並安裝官網推薦的 LTS 版本。

## 2. 安裝與啟動步驟 (Setup Steps)

1.  **解壓縮檔案**：將提供的 ZIP 壓縮包解壓縮到您的自定義文件夾。
2.  **開啟終端機 (Terminal)**：
    *   **Windows**: 在該文件夾路徑欄位輸入 `cmd` 然後按 Enter。
    *   **Mac**: 在文件夾上按右鍵選擇「從服務中開啟新的終端機」或是打開終端機後輸入 `cd ` 並把文件夾拖進去。
3.  **安裝依賴套件 (Install Dependencies)**：
    在終端機輸入以下指令並按 Enter：
    ```bash
    npm install
    ```
4.  **啟動開發伺服器 (Run the App)**：
    安裝完成後，輸入以下指令啟動：
    ```bash
    npm run dev
    ```

## 3. 開啟網頁 (Accessing the App)

啟動後，終端機會顯示一個連結（通常是 `http://localhost:3000`）。
1.  打開瀏覽器。
2.  輸入 [http://localhost:3000](http://localhost:3000) 即可看到財務規劃工具。

---

### 注意事項 (Tips)
*   **重置數據**：如果您在頁面上修改了數據但想恢復到原始預算設定，請找到右下角的 **Global Console** (總控面板) 並點擊 **Reset All** (重置)。
*   **打包發布**：如果您想生成一個靜態網頁檔案夾，可以運行 `npm run build`。
