import { readFile, writeFile } from "node:fs/promises";

const inputPath = process.argv[2] || "/tmp/tencent_etf_quotes.txt";
const outputPath = process.argv[3] || "data/etf-snapshot.json";

const metadata = {
  "510300": { index: "沪深300", type: "宽基", group: "scale" },
  "510310": { index: "沪深300", type: "宽基", group: "scale" },
  "518880": { index: "黄金9999", type: "商品", group: "scale" },
  "511360": { index: "中证短融", type: "债券", group: "bond" },
  "510330": { index: "沪深300", type: "宽基", group: "scale" },
  "159515": { index: "国企红利", type: "策略", group: "gain" },
  "515220": { index: "中证煤炭", type: "行业", group: "gain" },
  "159035": { index: "软件服务", type: "主题", group: "gain" },
  "159687": { index: "富时亚太低碳精选", type: "跨境", group: "cross" },
  "562930": { index: "软件服务", type: "主题", group: "gain" },
  "159509": { index: "纳斯达克科技市值加权", type: "跨境", group: "premium" },
  "513310": { index: "中韩半导体", type: "跨境", group: "premium" },
  "513100": { index: "纳斯达克100", type: "跨境", group: "premium" },
  "159941": { index: "纳斯达克100", type: "跨境", group: "premium" },
  "159501": { index: "纳斯达克100", type: "跨境", group: "premium" }
};

function numberAt(fields, index) {
  const value = Number(fields[index]);
  return Number.isFinite(value) ? value : 0;
}

function textAt(fields, index) {
  return fields[index] || "";
}

function formatDateTime(value) {
  if (!/^\d{14}$/.test(value)) return "";
  return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)} ${value.slice(8, 10)}:${value.slice(10, 12)}:${value.slice(12, 14)}`;
}

function formatMoneyYi(value) {
  if (!Number.isFinite(value)) return "--";
  if (Math.abs(value) >= 1) return `${value.toFixed(2)}亿元`;
  return `${(value * 10000).toFixed(2)}万元`;
}

function formatVolumeLots(lots) {
  const sharesYi = (lots * 100) / 100000000;
  if (sharesYi >= 1) return `${sharesYi.toFixed(2)}亿份`;
  return `${(sharesYi * 10000).toFixed(2)}万份`;
}

function parseLine(line) {
  const match = line.match(/^v_([^=]+)="([^"]*)";?$/);
  if (!match) return null;
  const symbol = match[1];
  const fields = match[2].split("~");
  const code = textAt(fields, 2);
  const name = textAt(fields, 1);
  const meta = metadata[code] || inferMeta(name, textAt(fields, 61));
  const amountYi = numberAt(fields, 37) / 10000;
  const assetValue = numberAt(fields, 44);
  const premium = numberAt(fields, 77);
  const nav = numberAt(fields, 78);
  const iopv = numberAt(fields, 81);
  const quoteRawTime = textAt(fields, 30);

  return {
    code,
    symbol,
    name,
    index: meta.index,
    type: meta.type,
    group: meta.group,
    price: numberAt(fields, 3).toFixed(4),
    changeAmount: numberAt(fields, 31),
    change: numberAt(fields, 32),
    high: numberAt(fields, 33),
    low: numberAt(fields, 34),
    asset: formatMoneyYi(assetValue),
    assetValue,
    volume: formatVolumeLots(numberAt(fields, 36)),
    volumeLots: numberAt(fields, 36),
    turnover: formatMoneyYi(amountYi),
    turnoverValue: amountYi,
    flow: "--",
    premium,
    nav,
    iopv,
    quoteTime: formatDateTime(quoteRawTime),
    quoteRawTime
  };
}

function inferMeta(name, rawType) {
  const text = name || "";
  if (/纳指|纳斯达克|标普|恒生|港股|中概|日经|德国|法国|沙特|亚太|东南亚|中韩|海外|互联|全球/.test(text)) {
    return { index: "跨境/海外", type: "跨境", group: "cross" };
  }
  if (/债|国债|短融|信用|政金|可转债|城投/.test(text)) {
    return { index: "债券", type: "债券", group: "bond" };
  }
  if (/黄金|有色|商品|豆粕|能源|油|煤炭|稀土/.test(text)) {
    return { index: "商品/资源", type: "商品", group: "commodity" };
  }
  if (/货币|现金|添益/.test(text)) {
    return { index: "货币", type: "货币", group: "money" };
  }
  if (/300|500|1000|A500|50|创业|科创|上证|中证|红利|央企|国企/.test(text)) {
    return { index: "宽基/策略", type: "宽基", group: "scale" };
  }
  if (/医药|医疗|芯片|半导体|软件|人工智能|机器人|新能源|光伏|军工|证券|银行|消费|酒|传媒|游戏|通信|云|数据|电池|汽车/.test(text)) {
    return { index: "行业主题", type: "主题", group: "gain" };
  }
  return { index: rawType || "ETF", type: "ETF", group: "all" };
}

const raw = await readFile(inputPath);
const text = new TextDecoder("gb18030").decode(raw);
const rows = text
  .split(/\r?\n/)
  .map((line) => parseLine(line.trim()))
  .filter(Boolean);

if (!rows.length) {
  throw new Error(`No quote rows parsed from ${inputPath}`);
}

rows.sort((a, b) => b.assetValue - a.assetValue);

const quoteTime = rows
  .map((row) => row.quoteTime)
  .filter(Boolean)
  .sort()
  .at(-1);

const snapshot = {
  sourceName: "腾讯证券行情快照",
  sourceUrl: "https://qt.gtimg.cn/",
  generatedAt: new Date().toISOString(),
  quoteTime,
  note: "一次性行情快照；页面仅读取本地 JSON，不做轮询。",
  rows
};

await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Wrote ${rows.length} rows to ${outputPath}`);
