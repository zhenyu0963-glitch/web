# 拾光甜室 Time Sweet Room - 官網專案檔 (RWD 手機端專屬優化版 v4)

## 📌 v4 RWD 優化亮點
1. **單手觸控拇指熱區優化 (Thumb-friendly Navigation)**：
   - 頂部選單轉為手機端 Off-canvas 側邊抽屜選單 (Hamburger Menu)。
   - 頁面底部新增固定便利列 (Mobile Sticky Action Bar)，提供【電話撥號】、【低消試算】、【地圖導航】一鍵觸控服務。
2. **觸控介面放大與誤觸防護 (Touch Target Guidelines)**：
   - 所有按鈕、選單、下拉式選單之觸控高度皆大於等於 `48px`。
   - 低消試算器採用大面積切換按鈕 (Touch-friendly Toggle Buttons) 與同行人數 `+ / -` 大數字按鈕。
3. **門市地圖與電話一鍵撥號**：
   - 電話標籤改為 `tel:0412345678`，點擊可直接觸發手機電話 App。
   - 門市 Google 地圖支援雙指手勢與外連手持導航。

## 📁 檔案結構
- `index.html`：整合 RWD 佈局、漢堡選單 Drawer、品牌故事、菜單與互動模組 HTML。
- `style.css`：暖色調視覺樣式，包含完整 Mobile CSS Media Queries (`@media (max-width: 768px)` / `480px`)。
- `script.js`：包含漢堡選單開關、營業狀態自動判斷、心情抽卡、低消試算、倒數計時與生日會員預覽功能。
