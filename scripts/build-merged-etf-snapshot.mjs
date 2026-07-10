import { readFile, writeFile } from "node:fs/promises";

const eastmoneyPath = process.argv[2] || "/private/tmp/eastmoney_etf.json";
const jsonPath = process.argv[3] || "data/etf-snapshot.json";
const inlinePath = process.argv[4] || "data/etf-snapshot.inline.js";

function safeNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function formatShanghaiTime(date = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(date);
}

function formatMoneyYi(value) {
  if (!Number.isFinite(value) || value <= 0) return "--";
  if (Math.abs(value) >= 1) return `${value.toFixed(2)}亿元`;
  return `${(value * 10000).toFixed(2)}万元`;
}

function formatVolumeLots(lots) {
  if (!Number.isFinite(lots) || lots <= 0) return "--";
  const sharesYi = (lots * 100) / 100000000;
  if (sharesYi >= 1) return `${sharesYi.toFixed(2)}亿份`;
  return `${(sharesYi * 10000).toFixed(2)}万份`;
}

function inferMeta(name) {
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
  if (/医药|医疗|芯片|半导体|软件|人工智能|机器人|新能源|光伏|军工|证券|银行|消费|酒|传媒|游戏|通信|云|数据|电池|汽车|算力/.test(text)) {
    return { index: "行业主题", type: "主题", group: "gain" };
  }
  return { index: "ETF", type: "ETF", group: "all" };
}

function symbolFor(code, market) {
  if (market === 1 || /^5|^6/.test(code)) return `sh${code}`;
  return `sz${code}`;
}

const oldSnapshot = JSON.parse(await readFile(jsonPath, "utf8"));
const eastmoneySnapshot = JSON.parse(await readFile(eastmoneyPath, "utf8"));
const quoteTime = formatShanghaiTime();
const oldRows = Array.isArray(oldSnapshot.rows) ? oldSnapshot.rows : [];
const oldMap = new Map(oldRows.map((row) => [String(row.code), row]));
const mergedMap = new Map(oldRows.map((row) => [String(row.code), row]));

for (const item of eastmoneySnapshot?.data?.diff || []) {
  const code = String(item.f12 || "");
  const name = String(item.f14 || "");
  if (!code || !/ETF/i.test(name)) continue;

  const previous = oldMap.get(code);
  const meta = previous || inferMeta(name);
  const price = safeNumber(item.f2);
  const turnoverValue = safeNumber(item.f6) / 100000000;
  const assetValue = safeNumber(item.f20) / 100000000;
  const volumeLots = safeNumber(item.f5);
  const premium = Number.isFinite(Number(previous?.premium)) ? Number(previous.premium) : 0;
  const nav = Number.isFinite(Number(previous?.nav)) && Number(previous.nav) > 0 ? Number(previous.nav) : price;
  const iopv = Number.isFinite(Number(previous?.iopv)) && Number(previous.iopv) > 0 ? Number(previous.iopv) : price;

  mergedMap.set(code, {
    code,
    symbol: symbolFor(code, safeNumber(item.f13)),
    name,
    index: meta.index,
    type: meta.type,
    group: meta.group,
    price: price ? price.toFixed(4) : "--",
    changeAmount: safeNumber(item.f4),
    change: safeNumber(item.f3),
    high: safeNumber(item.f15),
    low: safeNumber(item.f16),
    asset: formatMoneyYi(assetValue),
    assetValue,
    volume: formatVolumeLots(volumeLots),
    volumeLots,
    turnover: formatMoneyYi(turnoverValue),
    turnoverValue,
    flow: previous?.flow || "--",
    premium,
    nav,
    iopv,
    quoteTime,
    quoteRawTime: quoteTime.replace(/\D/g, "")
  });
}

const rows = [...mergedMap.values()].sort((a, b) => {
  return safeNumber(b.assetValue) - safeNumber(a.assetValue) || safeNumber(b.turnoverValue) - safeNumber(a.turnoverValue);
});

const snapshot = {
  sourceName: "腾讯证券 + 东方财富行情快照",
  sourceUrl: "https://qt.gtimg.cn/ ; https://push2.eastmoney.com/",
  generatedAt: new Date().toISOString(),
  quoteTime,
  note: "一次性行情快照；页面仅读取本地 JSON，不做轮询。东方财富补充ETF池，腾讯字段保留已覆盖品种的净值、IOPV和溢价。",
  rows
};

await writeFile(jsonPath, `${JSON.stringify(snapshot, null, 2)}\n`);
await writeFile(inlinePath, `window.__ETF_SNAPSHOT__ = ${JSON.stringify(snapshot, null, 2)};\n`);
console.log(`Wrote ${rows.length} rows to ${jsonPath} and ${inlinePath}`);
