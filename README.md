# 金十 ETF 市场服务工作台

这是一个自包含静态工作台，用于展示金十 ETF 功能页。页面读取一次本地行情快照，不做轮询。

## 打开方式

```bash
python3 -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

建议用本地服务打开；直接打开 `index.html` 时，页面会读取 `data/etf-snapshot.inline.js` 中的同一份快照。

## 功能结构

- 全部功能免费开放：全市场雷达、ETF快讯、ETF排行榜、ETF日历、ETF对比工具、跨境ETF、个券分析、溢价雷达、大额成交、资金流监控、跨境联动、自选盯盘、高级筛选、ETF每日简报。
- ETF快讯：参考金十市场快讯的信息流方式，基于当前真实行情快照生成事实类 ETF 快讯和行情异动，共 50 条，并支持事实、基金、跨境、风险、大成交、债券、商品、主题、宽基等分类筛选。
- 工具模块：围绕溢价风险、成交强度、跨境联动、盯盘提醒、筛选条件和每日简报构建。

## 数据口径

- `data/etf-snapshot.json`：腾讯证券行情一次性快照，包含 ETF 当前价、涨跌幅、成交额、规模、估算溢价率、净值和 IOPV。
- `data/etf-snapshot.inline.js`：用于 `file://` 直接打开页面时加载同一份快照。
- 当前快照行情时间：`2026-06-29 11:33:55`，覆盖 71 只 ETF。
- 页面启动时只读取一次本地 JSON；后续不会轮询或自动刷新。
- 如需更新快照，可先拉取腾讯行情原始响应到 `/tmp/tencent_etf_quotes.txt`，再运行：

```bash
node scripts/build-tencent-snapshot.mjs /tmp/tencent_etf_quotes.txt data/etf-snapshot.json
```

## 文件说明

- `index.html`：工作台页面骨架。
- `styles.css`：工作台专用响应式样式。
- `script.js`：读取快照、派生快讯/风险/个券/交付内容和功能交互。
- `scripts/build-tencent-snapshot.mjs`：将腾讯行情原始响应转换为本地快照 JSON。
- `data/etf-snapshot.json`：当前真实行情快照。
