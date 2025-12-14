# leiziwen.github

Vanilla Web playground for GitHub Pages. Includes a hacker-styled resume page (randomized content) and the original heatmap generator assets.

## Hacker resume（GitHub Pages ready）
- 入口：`index.html`（使用 `css/resume.css` + `js/resume.js`）。
- 纯静态，无外部依赖，适合直接部署到 GitHub Pages。
- 随机生成别名、技能、经历、项目与日志，点击 “regenerate persona” 可刷新内容。

### 本地预览
```bash
cd /home/ziwen/leiziwen.github
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

### 自定义
- 修改 `js/resume.js` 中的数组（handles/skills/projects 等）即可替换随机内容。
- 调整 `css/resume.css` 以更改配色、布局或动效。
- 如需固定内容，直接把 `hydrate()` 内的随机选择改为静态文本。

### 部署到 GitHub Pages
1) 推送到 GitHub，默认分支 `main`。  
2) GitHub 仓库设置 → Pages → 选择来源 `main` / root。  
3) 稍候访问 `https://<username>.github.io/`。

## 热图在线生成器
一个纯前端的热图生成工具，支持表格粘贴、文本粘贴、CSV 导入、随机数据生成，并可导出 PNG / SVG / CSV。

### 使用方式
- 直接双击打开 `热图生成器.html`（无需本地服务或依赖安装）。
- 选择数据输入方式：`Excel表格` 直接粘贴或编辑；`文本模式` 粘贴 CSV 文本或导入 `.csv` 文件。
- 配置配色方案、单元格大小、字体大小、是否显示数值/网格线。
- 点击 `生成热图`，然后可选择导出 `PNG`、`SVG` 或 `CSV`。

### 文件结构
- `热图生成器.html`：主页面，引用下述资源。
- `heatmap.css`：页面样式。
- `heatmap-state.js`：全局状态与配色方案、取色函数。
- `heatmap-ui.js`：UI 交互（标签切换、配色选择、滑块显示）。
- `heatmap-table.js`：表格增删列行、粘贴处理、表格数据获取。
- `heatmap.js`：绘图与导出逻辑（待继续拆分）。

### 特性
- 支持 Excel/CSV 粘贴，自动识别表头与数据区域。
- 预置示例数据与随机数据生成功能。
- 多套配色方案（蓝白红、绿黑红、Viridis、黄白蓝）。
- 导出高分辨率 PNG、矢量 SVG 以及数据 CSV。

### 依赖
- 外部 CDN：`html2canvas`、`PapaParse`（已在 HTML 中通过 CDN 引入）。
- 现代浏览器（建议 Chrome/Edge）。

### 开发提示
- 调整样式：编辑 `heatmap.css`。
- 调整交互/数据处理：编辑 `heatmap-state.js`、`heatmap-ui.js`、`heatmap-table.js`。
- 绘图与导出逻辑当前集中在 `heatmap.js`，可按功能进一步拆分。
