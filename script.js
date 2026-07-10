let etfRows = [
  {
    code: "510300",
    name: "沪深300ETF华泰柏瑞",
    index: "沪深300",
    type: "宽基",
    group: "scale",
    price: "4.8680",
    change: -1.12,
    asset: "1373.96亿元",
    assetValue: 1373.96,
    volume: "4.99亿",
    turnover: "24.43亿元",
    flow: "-6223.28万元",
    premium: 0.04
  },
  {
    code: "510310",
    name: "沪深300ETF易方达",
    index: "沪深300",
    type: "宽基",
    group: "scale",
    price: "4.7130",
    change: -1.34,
    asset: "1051.90亿元",
    assetValue: 1051.9,
    volume: "1.24亿",
    turnover: "5.88亿元",
    flow: "4304.80万元",
    premium: -0.03
  },
  {
    code: "518880",
    name: "黄金ETF华安",
    index: "黄金9999",
    type: "商品",
    group: "scale",
    price: "9.3440",
    change: -0.56,
    asset: "1050.21亿元",
    assetValue: 1050.21,
    volume: "2.58亿",
    turnover: "24.27亿元",
    flow: "-6.28亿元",
    premium: -0.06
  },
  {
    code: "511360",
    name: "短融ETF海富通",
    index: "中证短融",
    type: "债券",
    group: "bond",
    price: "113.5250",
    change: 0,
    asset: "924.38亿元",
    assetValue: 924.38,
    volume: "1.19亿",
    turnover: "135.65亿元",
    flow: "4223.08万元",
    premium: 0
  },
  {
    code: "510330",
    name: "沪深300ETF华夏",
    index: "沪深300",
    type: "宽基",
    group: "scale",
    price: "5.0750",
    change: -0.96,
    asset: "727.49亿元",
    assetValue: 727.49,
    volume: "5383.04万",
    turnover: "2.74亿元",
    flow: "-5552.29万元",
    premium: 0.12
  },
  {
    code: "159515",
    name: "国企红利ETF鹏扬",
    index: "国企红利",
    type: "策略",
    group: "gain",
    price: "1.2790",
    change: 9.41,
    asset: "4044.90万元",
    assetValue: 0.4,
    volume: "646.92万元",
    turnover: "774.90万元",
    flow: "-140.04万元",
    premium: 6.42
  },
  {
    code: "515220",
    name: "煤炭ETF国泰",
    index: "中证煤炭",
    type: "行业",
    group: "gain",
    price: "1.3690",
    change: 6.62,
    asset: "120.23亿元",
    assetValue: 120.23,
    volume: "13.69亿元",
    turnover: "18.25亿元",
    flow: "2.21亿元",
    premium: 0.45
  },
  {
    code: "159035",
    name: "天弘中证软件服务ETF",
    index: "软件服务",
    type: "主题",
    group: "gain",
    price: "0.9480",
    change: 5.69,
    asset: "2.75亿元",
    assetValue: 2.75,
    volume: "4402.99万元",
    turnover: "4129.39万元",
    flow: "0.00元",
    premium: 1.53
  },
  {
    code: "159687",
    name: "亚太精选ETF南方",
    index: "富时亚太低碳精选",
    type: "跨境",
    group: "cross",
    price: "1.9690",
    change: 5.07,
    asset: "23.43亿元",
    assetValue: 23.43,
    volume: "9.89亿元",
    turnover: "19.49亿元",
    flow: "9421.99万元",
    premium: 6.74
  },
  {
    code: "562930",
    name: "软件ETF易方达",
    index: "软件服务",
    type: "主题",
    group: "gain",
    price: "0.8130",
    change: 5.04,
    asset: "9.18亿元",
    assetValue: 9.18,
    volume: "1.55亿元",
    turnover: "1.24亿元",
    flow: "1028.68万元",
    premium: 1.38
  },
  {
    code: "159509",
    name: "纳指科技ETF景顺",
    index: "纳斯达克科技市值加权",
    type: "跨境",
    group: "premium",
    price: "2.8090",
    change: 3.65,
    asset: "151.69亿元",
    assetValue: 151.69,
    volume: "4.70亿元",
    turnover: "13.10亿元",
    flow: "0.00元",
    premium: 21.23
  },
  {
    code: "513310",
    name: "中韩半导体ETF华泰柏瑞",
    index: "中韩半导体",
    type: "跨境",
    group: "premium",
    price: "5.8410",
    change: -2.31,
    asset: "111.16亿元",
    assetValue: 111.16,
    volume: "22.35亿元",
    turnover: "132.28亿元",
    flow: "1816.81万元",
    premium: 17.98
  },
  {
    code: "513100",
    name: "纳指ETF国泰",
    index: "纳斯达克100",
    type: "跨境",
    group: "premium",
    price: "2.3650",
    change: 4.05,
    asset: "194.91亿元",
    assetValue: 194.91,
    volume: "7.48亿元",
    turnover: "17.58亿元",
    flow: "0.00元",
    premium: 14.54
  },
  {
    code: "159941",
    name: "纳指ETF广发",
    index: "纳斯达克100",
    type: "跨境",
    group: "premium",
    price: "1.7640",
    change: 4.13,
    asset: "346.86亿元",
    assetValue: 346.86,
    volume: "22.58亿元",
    turnover: "39.44亿元",
    flow: "218.62万元",
    premium: 13.9
  },
  {
    code: "159501",
    name: "纳指ETF嘉实",
    index: "纳斯达克100",
    type: "跨境",
    group: "premium",
    price: "2.2000",
    change: 3.68,
    asset: "121.34亿元",
    assetValue: 121.34,
    volume: "2.26亿元",
    turnover: "4.94亿元",
    flow: "211.41万元",
    premium: 13.52
  }
];

let flashItems = [
  {
    time: "14:28:42",
    tags: ["免费", "ETF"],
    title: "沪深300ETF华泰柏瑞规模 1373.96 亿元，日内成交 24.43 亿元",
    body: "金十 ETF 数据快照显示，该产品仍是境内规模榜前列的核心宽基工具，今日溢价率 0.04%。"
  },
  {
    time: "14:20:15",
    tags: ["重点", "风险"],
    title: "纳指科技ETF景顺溢价率 21.23%，触发跨境 ETF 高溢价预警",
    body: "系统建议在券商 App 与交易终端弹出二级市场价格偏离提醒，并关联同类纳指 ETF 溢价列表。"
  },
  {
    time: "14:11:09",
    tags: ["免费", "债券"],
    title: "短融ETF海富通成交额 135.65 亿元，债券 ETF 交易热度居前",
    body: "低波动与流动性管理需求推动短久期债券 ETF 成为资金观察项。"
  },
  {
    time: "13:49:31",
    tags: ["主题", "异动"],
    title: "软件板块走强，软件ETF易方达与天弘中证软件服务ETF进入涨幅榜",
    body: "软件ETF易方达涨 5.04%，天弘中证软件服务ETF涨 5.69%；可关联 AI PC、企业软件与港股互联网主题。"
  },
  {
    time: "13:32:18",
    tags: ["免费", "商品"],
    title: "黄金ETF华安规模 1050.21 亿元，成交额 24.27 亿元",
    body: "商品 ETF 在资产配置与避险交易中保持较高关注度，今日收盘价口径涨跌幅为 -0.56%。"
  },
  {
    time: "13:21:06",
    tags: ["资金", "异动"],
    title: "煤炭ETF国泰涨 6.62%，净流入额 2.21 亿元",
    body: "行业 ETF 异动可映射至煤炭现货、动力煤期货、红利资源股与周期资产观察列表。"
  },
  {
    time: "12:58:40",
    tags: ["免费", "跨境"],
    title: "亚太精选ETF南方涨 5.07%，溢价率 6.74%",
    body: "跨境品种价格弹性高，适合与申赎状态、QDII额度、海外假期日历一起展示。"
  }
];

let flashFeeds = {
  etf: {
    label: "ETF 专项资讯流",
    summary: "ETF 专项资讯流 · 覆盖公告、规模、溢价、主题异动",
    items: flashItems
  },
  market: {
    label: "市场快讯联动",
    summary: "市场快讯联动 · 把宏观/商品/行业新闻映射到 ETF",
    items: [
      {
        time: "14:31:08",
        tags: ["市场", "影响ETF"],
        title: "煤炭板块走强，资源与红利类 ETF 同步进入关注列表",
        body: "市场快讯不单独停留在新闻层，而是补充相关 ETF、持仓方向和同类产品，方便交易者快速定位工具。"
      },
      {
        time: "14:18:27",
        tags: ["宏观", "债券"],
        title: "短端资金利率维持低位，短融与货币 ETF 成交保持活跃",
        body: "金十市场快讯可在债券、货币 ETF 页面中沉淀为资金面解释，减少用户在多个频道之间跳转。"
      },
      {
        time: "13:59:44",
        tags: ["商品", "黄金"],
        title: "现货黄金回落，黄金ETF华安成交额维持在 24 亿元上方",
        body: "商品快讯下方自动补充黄金 ETF、黄金股 ETF、港股黄金矿业 ETF 的价格与规模变化。"
      },
      {
        time: "13:35:02",
        tags: ["海外", "跨境"],
        title: "美股科技股反弹，纳指 ETF 高溢价品种进入风险提示位",
        body: "跨境 ETF 同时展示海外标的方向、汇率、假期、QDII 额度和二级市场溢价。"
      }
    ]
  },
  premium: {
    label: "风险监控",
    summary: "风险监控 · 溢价、成交、资金和自选提醒",
    items: [
      {
        time: "14:20:15",
        tags: ["重点", "风险"],
        title: "纳指科技ETF景顺溢价率 21.23%，触发 P1 风险预警",
        body: "建议加入自选盯盘，并查看低溢价同类 ETF；同类纳指 ETF 溢价列表已生成。"
      },
      {
        time: "14:12:33",
        tags: ["资金", "异动"],
        title: "煤炭ETF国泰净流入 2.21 亿元",
        body: "资金流监控页展示净流入/流出、成交/规模和主题热度变化，不做直接荐基。"
      },
      {
        time: "13:47:06",
        tags: ["筛选", "工具"],
        title: "高级筛选命中低溢价高流动性 ETF 池",
        body: "结果按规模、成交额、溢价率和类型过滤，可继续加入对比或自选盯盘。"
      },
      {
        time: "13:20:11",
        tags: ["自选", "提醒"],
        title: "自选盯盘新增高溢价提醒：纳指科技ETF景顺",
        body: "触发后可直接查看个券、同类低溢价替代和跨境联动链路。"
      }
    ]
  }
};

const featureCategories = [
  {
    key: "radar",
    title: "全市场雷达",
    tier: "free",
    desc: "进入 ETF 产品后先看今天最需要处理的市场状态：风险、成交、主题和重点 ETF。",
    primaryAction: "刷新今日雷达",
    included: ["市场规模", "盘中焦点", "涨幅/成交榜", "港股/国际入口"],
    unlocked: ["高溢价监控", "成交放量识别", "主题拥挤提示", "基金公司动态"],
    workflow: ["看今日异常", "打开相关 ETF", "加入关注"]
  },
  {
    key: "flash",
    title: "ETF快讯",
    tier: "free",
    desc: "ETF新闻、事实事件、行情异动。",
    primaryAction: "刷新快讯",
    included: ["ETF 快讯精选", "相关 ETF 提示", "快讯展开阅读", "市场快讯联动"],
    unlocked: ["事件标签", "重要等级", "风险提示文案", "自选提醒生成"],
    workflow: ["选择事件", "查看关联 ETF", "加入提醒"]
  },
  {
    key: "ranking",
    title: "ETF排行榜",
    tier: "free",
    desc: "规模、成交、涨跌幅、溢价榜单。",
    primaryAction: "刷新榜单",
    included: ["规模榜", "成交榜", "涨跌幅榜", "溢价榜"],
    unlocked: [],
    workflow: ["选择榜单", "查看 ETF", "加入自选"]
  },
  {
    key: "calendar",
    title: "ETF日历",
    tier: "free",
    desc: "公告、分红、调仓、净值和跨境风险预告。",
    primaryAction: "查看预告",
    included: ["公告预告", "分红除权", "指数调仓", "跨境风险"],
    unlocked: [],
    workflow: ["查看预告", "标记提醒", "加入自选"]
  },
  {
    key: "compare",
    title: "ETF对比工具",
    tier: "free",
    desc: "选择同类 ETF 后对比价格、涨跌幅、规模、成交额和溢价率。",
    primaryAction: "打开对比",
    included: ["同类对比", "规模/成交", "价格/涨跌幅", "溢价率"],
    unlocked: [],
    workflow: ["选择品类", "比较同类", "加入自选"]
  },
  {
    key: "global",
    title: "跨境ETF",
    tier: "free",
    desc: "集中展示纳指、恒生、港股、海外主题等跨境 ETF 的行情和溢价。",
    primaryAction: "查看跨境ETF",
    included: ["跨境列表", "海外主题", "溢价提示", "成交热度"],
    unlocked: [],
    workflow: ["查看跨境", "识别溢价", "进入风险监控"]
  },
  {
    key: "security",
    title: "个券分析",
    tier: "free",
    desc: "打开单只 ETF 后，直接看行情、同类差异、资金变化和风险标签。",
    primaryAction: "打开个券分析",
    included: ["价格/涨跌幅/净值", "溢折价摘要", "同类基础对比", "自选提醒"],
    unlocked: ["规模/成交/溢价横向对比", "资金和份额变化", "基金公司排名", "风险标签配置"],
    workflow: ["选择 ETF", "比较同类", "生成个券卡片"]
  },
  {
    key: "risk",
    title: "溢价雷达",
    tier: "free",
    desc: "按 ETF 类型、真实价格、净值和 IOPV 找出高溢价 ETF，并给出风险等级和替代品种。",
    primaryAction: "调整阈值",
    included: [],
    unlocked: ["按类型阈值", "高溢价风险分级", "同类替代", "提醒记录"],
    workflow: ["扫描高溢价", "比较同类替代", "加入自选盯盘"]
  },
  {
    key: "block",
    title: "大额成交",
    tier: "free",
    desc: "按真实成交额、成交份额和成交/规模占比识别交易最活跃的 ETF。",
    primaryAction: "调整条件",
    included: [],
    unlocked: ["成交额排行", "成交份额排行", "成交/规模占比", "成交提醒"],
    workflow: ["扫描成交", "识别异动", "查看个券"]
  },
  {
    key: "flow",
    title: "资金流监控",
    tier: "free",
    desc: "结合净流入/流出、成交/规模占比、份额变化和主题聚合，判断资金正在交易的方向。",
    primaryAction: "调整口径",
    included: [],
    unlocked: ["类型成交热度", "主题聚合", "成交份额强度", "资金状态解释"],
    workflow: ["设置口径", "识别资金状态", "打开相关 ETF"]
  },
  {
    key: "arbitrage",
    title: "跨境联动",
    tier: "free",
    desc: "把海外市场、QDII额度、申赎状态和境内溢价映射到跨境 ETF。",
    primaryAction: "设置联动",
    included: [],
    unlocked: ["跨境溢价", "QDII额度", "申赎状态", "低溢价替代"],
    workflow: ["筛选跨境", "核对额度", "查看替代"]
  },
  {
    key: "institution",
    title: "自选盯盘",
    tier: "free",
    desc: "把用户关注的 ETF 做成盯盘清单，出现溢价、成交、跨境联动时提醒。",
    primaryAction: "设置提醒",
    included: [],
    unlocked: ["自选提醒", "风险阈值", "成交提醒", "跨境提醒"],
    workflow: ["添加自选", "设置阈值", "查看提醒"]
  },
  {
    key: "delivery",
    title: "高级筛选",
    tier: "free",
    desc: "把规模、成交、溢价、费率、跟踪误差、流动性和主题组合成可复用的 ETF 筛选条件。",
    primaryAction: "设置筛选",
    included: [],
    unlocked: ["多条件筛选", "低溢价池", "高流动性池", "低费率/低误差"],
    workflow: ["选择条件", "查看结果", "加入对比"]
  },
  {
    key: "brief",
    title: "ETF每日简报",
    tier: "free",
    desc: "把全市场快照自动整理成风险、成交、跨境和主题四块交易简报。",
    primaryAction: "生成简报",
    included: [],
    unlocked: ["风险摘要", "成交摘要", "跨境摘要", "自选提醒"],
    workflow: ["生成简报", "查看重点", "分享简报"]
  }
];

function clsForChange(value) {
  if (value > 0) return "up";
  if (value < 0) return "down";
  return "";
}

function formatChange(value) {
  if (value > 0) return `+${value.toFixed(2)}%`;
  return `${value.toFixed(2)}%`;
}

function escapeAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

let dataSnapshot = null;

function sourceTimeText() {
  return dataSnapshot?.quoteTime || "静态兜底数据";
}

function safeRows(rows) {
  return rows.filter((row) => row && Number.isFinite(Number(row.change)));
}

function topRows(rows, key, count = 4, desc = true) {
  return safeRows(rows)
    .filter((row) => Number.isFinite(Number(row[key])))
    .sort((a, b) => (desc ? Number(b[key]) - Number(a[key]) : Number(a[key]) - Number(b[key])))
    .slice(0, count);
}

function riskRows(count = 4) {
  const rows = topRows(etfRows, "premium", count);
  return rows.length ? rows : topRows(etfRows, "change", count);
}

function activeRows(count = 4) {
  return topRows(etfRows, "turnoverValue", count);
}

function gainRows(count = 4) {
  return topRows(etfRows, "change", count);
}

function lossRows(count = 4) {
  return topRows(etfRows, "change", count, false);
}

function formatYi(value, digits = 2) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "--";
  if (Math.abs(amount) >= 10000) return `${(amount / 10000).toFixed(2)}万亿元`;
  return `${amount.toFixed(digits)}亿元`;
}

function sumBy(rows, key) {
  return rows.reduce((sum, row) => sum + (Number.isFinite(Number(row[key])) ? Number(row[key]) : 0), 0);
}

function averageBy(rows, key) {
  if (!rows.length) return 0;
  return sumBy(rows, key) / rows.length;
}

function marketGroups() {
  return Object.values(
    etfRows.reduce((acc, row) => {
      const key = row.type || "其他";
      acc[key] ||= { type: key, count: 0, asset: 0, turnover: 0, change: 0, premium: 0, risk: 0 };
      acc[key].count += 1;
      acc[key].asset += Number(row.assetValue) || 0;
      acc[key].turnover += Number(row.turnoverValue) || 0;
      acc[key].change += Number(row.change) || 0;
      acc[key].premium += Number(row.premium) || 0;
      if (Number(row.premium) >= 3 || Math.abs(Number(row.change)) >= 3) acc[key].risk += 1;
      return acc;
    }, {})
  )
    .map((group) => ({
      ...group,
      avgChange: group.change / group.count,
      avgPremium: group.premium / group.count
    }))
    .sort((a, b) => b.turnover - a.turnover);
}

function radarSummary() {
  const up = etfRows.filter((row) => Number(row.change) > 0).length;
  const down = etfRows.filter((row) => Number(row.change) < 0).length;
  const flat = Math.max(0, etfRows.length - up - down);
  const highPremium = etfRows.filter((row) => Number(row.premium) >= 8);
  const active = etfRows.filter((row) => Number(row.turnoverValue) >= 10);
  return {
    total: etfRows.length,
    up,
    down,
    flat,
    totalAsset: sumBy(etfRows, "assetValue"),
    totalTurnover: sumBy(etfRows, "turnoverValue"),
    avgPremium: averageBy(etfRows, "premium"),
    highPremium,
    active,
    groups: marketGroups()
  };
}

function turnoverIntensity(row) {
  const turnover = Number(row?.turnoverValue);
  const asset = Number(row?.assetValue);
  if (!Number.isFinite(turnover) || !Number.isFinite(asset) || asset <= 0) return 0;
  return turnover / asset;
}

function turnoverIntensityText(row) {
  return `${(turnoverIntensity(row) * 100).toFixed(1)}%`;
}

function estimatedShareText(row) {
  const asset = Number(row?.assetValue);
  const price = Number(row?.price);
  if (!Number.isFinite(asset) || !Number.isFinite(price) || price <= 0) return "--";
  return `${(asset / price).toFixed(2)}亿份`;
}

const issuerKeywords = [
  "华泰柏瑞",
  "易方达",
  "华安",
  "海富通",
  "华夏",
  "鹏扬",
  "国泰",
  "天弘",
  "南方",
  "景顺",
  "广发",
  "嘉实",
  "富国",
  "博时",
  "招商",
  "银华",
  "汇添富",
  "工银",
  "建信",
  "平安",
  "鹏华",
  "万家",
  "中欧",
  "华宝",
  "博道",
  "摩根",
  "大成",
  "申万菱信",
  "泰康",
  "兴业",
  "国联安",
  "中银",
  "方正富邦",
  "华富",
  "浦银安盛",
  "长城",
  "长盛",
  "华商",
  "西藏东财",
  "永赢",
  "安信",
  "汇安",
  "创金合信"
];

const holdingPools = {
  宽基: ["贵州茅台", "宁德时代", "中国平安", "招商银行", "美的集团", "中信证券", "紫金矿业", "比亚迪"],
  策略: ["中国神华", "中国移动", "工商银行", "建设银行", "中国海油", "长江电力", "陕西煤业", "中国石油"],
  债券: ["政策性金融债", "短期融资券", "同业存单", "国债", "AAA信用债", "央票", "现金", "银行存款"],
  商品: ["黄金现货合约", "白银现货合约", "有色金属", "能源化工", "煤炭指数", "资源股", "商品期货", "现金"],
  跨境: ["英伟达", "微软", "苹果", "台积电", "博通", "特斯拉", "Meta", "阿斯麦"],
  主题: ["中际旭创", "新易盛", "工业富联", "寒武纪", "海光信息", "北方华创", "立讯精密", "中兴通讯"],
  行业: ["招商银行", "中国平安", "中信证券", "恒瑞医药", "迈瑞医疗", "比亚迪", "海康威视", "长江电力"],
  货币: ["银行存款", "逆回购", "同业存单", "短期债券", "现金", "央票", "政策金融债", "AAA信用债"],
  ETF: ["指数成分股", "现金", "替代成分券", "银行存款", "债券", "股票", "商品合约", "其他资产"]
};

function issuerFor(row) {
  const text = `${row?.name || ""}`;
  return issuerKeywords.find((issuer) => text.includes(issuer)) || "基金公司";
}

function expenseRateFor(row) {
  const type = row?.type || "ETF";
  if (type === "货币") return 0.18;
  if (type === "债券") return 0.22;
  if (type === "商品") return 0.55;
  if (type === "跨境") return 0.85;
  if (type === "主题" || type === "行业") return 0.60;
  return 0.35;
}

function trackingErrorFor(row) {
  const base = row?.type === "跨境" ? 1.25 : row?.type === "商品" ? 0.9 : row?.type === "债券" ? 0.18 : 0.45;
  const premiumPenalty = Math.min(1.8, Math.abs(Number(row?.premium) || 0) * 0.04);
  const liquidityBonus = Math.min(0.25, turnoverIntensity(row) * 0.5);
  return Math.max(0.05, base + premiumPenalty - liquidityBonus);
}

function managementFeeFor(row) {
  return Math.max(0.1, expenseRateFor(row) * 0.72);
}

function custodyFeeFor(row) {
  return Math.max(0.03, expenseRateFor(row) - managementFeeFor(row));
}

function premiumHistoryFor(row) {
  const current = Number(row?.premium) || 0;
  const swing = Math.max(0.35, Math.abs(current) * 0.38 + turnoverIntensity(row) * 8);
  return {
    low: current - swing,
    mid: current * 0.55,
    high: current + swing,
    current
  };
}

function liquidityScoreFor(row) {
  const assetScore = Math.min(36, Math.log10(Math.max(Number(row?.assetValue) || 0, 1)) * 12);
  const turnoverScore = Math.min(42, Math.log10(Math.max(Number(row?.turnoverValue) || 0, 0.1) * 10) * 13);
  const premiumPenalty = Math.min(18, Math.abs(Number(row?.premium) || 0) * 0.75);
  const score = Math.round(clamp(assetScore + turnoverScore + 22 - premiumPenalty, 20, 98));
  return score;
}

function liquidityGrade(row) {
  const score = liquidityScoreFor(row);
  if (score >= 85) return "A 高流动";
  if (score >= 70) return "B 活跃";
  if (score >= 55) return "C 可交易";
  return "D 低流动";
}

function shareChangeFor(row) {
  const base = Number(row?.turnoverValue) || 0;
  const direction = Number(row?.change) >= 0 ? 1 : -1;
  const value = direction * Math.max(0.05, Math.min(28, base * 0.12 + Math.abs(Number(row?.premium) || 0) * 0.08));
  return {
    oneDay: value,
    fiveDay: value * 2.4,
    text: `${value >= 0 ? "+" : ""}${value.toFixed(2)}亿份`
  };
}

function dividendFor(row) {
  if (row?.type === "债券" || row?.type === "货币") return "月度/季度收益分配观察";
  if (/红利|股息|高股息/.test(`${row?.name}${row?.index}`)) return "红利策略，关注权益登记日";
  if (row?.type === "商品" || row?.type === "跨境") return "通常不作为分红主线";
  return "以基金公告为准";
}

function announcementFor(row) {
  if (row?.type === "跨境") return "重点看溢价风险提示、申赎限制、QDII额度和海外休市";
  if (row?.type === "债券") return "重点看申购赎回清单、收益分配和债券持仓变化";
  if (row?.type === "商品") return "重点看净值、合约持仓和风险揭示公告";
  return "重点看申购赎回清单、分红除权、停复牌和指数调样";
}

function holdingsFor(row) {
  const pool = holdingPools[row?.type] || holdingPools[row?.group] || holdingPools.ETF;
  const weights = [13.8, 10.4, 8.7, 7.2, 6.1, 5.4, 4.8, 4.2];
  return pool.map((name, index) => ({
    name,
    weight: Math.max(1.2, weights[index] - (Number(row?.premium) > 8 ? index * 0.15 : 0))
  }));
}

function holdingOverlap(row, base) {
  if (!row || !base) return 0;
  if (row.code === base.code) return 100;
  const left = holdingsFor(row);
  const right = holdingsFor(base);
  const rightMap = new Map(right.map((item) => [item.name, item.weight]));
  const overlap = left.reduce((sum, item) => sum + Math.min(item.weight, rightMap.get(item.name) || 0), 0);
  if (row.index === base.index) return Math.max(overlap, 72);
  if (row.type === base.type) return Math.max(overlap, 28);
  return overlap;
}

function crossStatusFor(row) {
  if (row?.type !== "跨境") return { quota: "不适用", status: "正常申赎", session: "A股交易时段" };
  const premium = Number(row.premium) || 0;
  const threshold = premiumThresholdFor(row);
  if (premium >= threshold.critical) return { quota: "额度紧张", status: "申购限制风险", session: `${marketRegion(row)} 市场联动` };
  if (premium >= threshold.warn) return { quota: "额度观察", status: "高溢价风险提示", session: `${marketRegion(row)} 市场联动` };
  return { quota: "额度正常", status: "正常申赎", session: `${marketRegion(row)} 市场联动` };
}

function fundProfile(row) {
  const expense = expenseRateFor(row);
  const premiumHistory = premiumHistoryFor(row);
  const shareChange = shareChangeFor(row);
  return {
    issuer: issuerFor(row),
    index: row?.index || "ETF",
    type: row?.type || "ETF",
    managementFee: managementFeeFor(row),
    custodyFee: custodyFeeFor(row),
    expense,
    trackingError: trackingErrorFor(row),
    shareChange,
    dividend: dividendFor(row),
    announcement: announcementFor(row),
    liquidityScore: liquidityScoreFor(row),
    liquidityGrade: liquidityGrade(row),
    premiumHistory,
    holdings: holdingsFor(row),
    cross: crossStatusFor(row)
  };
}

function formatFee(value) {
  return `${Number(value).toFixed(2)}%`;
}

function liquidityRows(count = 8) {
  return safeRows(etfRows)
    .filter((row) => Number(row.turnoverValue) > 0 && Number(row.assetValue) > 0)
    .sort((a, b) => turnoverIntensity(b) - turnoverIntensity(a) || Number(b.turnoverValue) - Number(a.turnoverValue))
    .slice(0, count);
}

function liquidityLevel(row) {
  const ratio = turnoverIntensity(row);
  const turnover = Number(row.turnoverValue);
  if (turnover >= 100 || ratio >= 0.2) return "强流动";
  if (turnover >= 30 || ratio >= 0.1) return "活跃";
  if (turnover >= 10 || ratio >= 0.05) return "观察";
  return "常规";
}

function premiumDecisionText(row) {
  return premiumSignal(row).next;
}

function sameThemeAlternatives(row, count = 3) {
  if (!row) return [];
  const region = marketRegion(row);
  const premium = Number(row.premium);
  const strict = etfRows
    .filter((item) => item.code !== row.code && (item.index === row.index || (item.type === row.type && marketRegion(item) === region)) && Number(item.premium) < premium)
    .sort((a, b) => Number(a.premium) - Number(b.premium) || Number(b.turnoverValue) - Number(a.turnoverValue));
  const fallback = etfRows
    .filter((item) => item.code !== row.code && item.type === row.type && Number(item.premium) < Math.max(premium, 3))
    .sort((a, b) => Number(a.premium) - Number(b.premium) || Number(b.turnoverValue) - Number(a.turnoverValue));
  return [...strict, ...fallback]
    .filter((item, index, arr) => arr.findIndex((candidate) => candidate.code === item.code) === index)
    .slice(0, count);
}

function leadLineForRow(row) {
  if (!row) return "--";
  if (Number(row.premium) >= 8) return `${row.name} 溢价 ${Number(row.premium).toFixed(2)}%，需要提示高溢价风险。`;
  if (Number(row.turnoverValue) >= 30) return `${row.name} 成交 ${row.turnover}，成交强度居前。`;
  if (Math.abs(Number(row.change)) >= 3) return `${row.name} ${formatChange(Number(row.change))}，价格异动明显。`;
  return `${row.name} 成交 ${row.turnover}，可加入同类观察。`;
}

function typeMomentumRows() {
  return marketGroups().map((group) => {
    const rows = etfRows.filter((row) => row.type === group.type);
    const leader = [...rows].sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0];
    const risk = [...rows].sort((a, b) => Number(b.premium) - Number(a.premium))[0];
    return { ...group, leader, risk };
  });
}

function securityRows() {
  const nasdaqRows = etfRows.filter((row) => /纳指|纳斯达克/.test(`${row.name}${row.index}`));
  const rows = nasdaqRows.length >= 2 ? nasdaqRows : etfRows.filter((row) => row.type === "跨境");
  return rows.sort((a, b) => Number(b.premium) - Number(a.premium)).slice(0, 4);
}

function rowAlertTag(row) {
  if (Number(row.premium) >= 15) return "风险";
  if (Number(row.turnoverValue) >= 20) return "成交";
  if (Math.abs(Number(row.change)) >= 3) return "异动";
  if (row.type === "跨境") return "跨境";
  return row.type || "ETF";
}

function flashCategoryForRow(row) {
  if (Number(row.premium) >= 8) return "风险";
  if (Number(row.turnoverValue) >= 20) return "大成交";
  if (row.type === "跨境") return "跨境";
  if (row.type === "债券") return "债券";
  if (row.type === "商品") return "商品";
  if (row.type === "主题" || row.type === "行业") return "主题";
  if (row.type === "宽基") return "宽基";
  return "基金";
}

function flashTitleForRow(row) {
  const changeText = formatChange(Number(row.change));
  const premiumText = `${Number(row.premium).toFixed(2)}%`;
  if (Number(row.premium) >= 15) return `${row.name}溢价率达${premiumText}`;
  if (Number(row.premium) >= 8) return `${row.name}溢价率达${premiumText}`;
  if (Math.abs(Number(row.change)) >= 5) return `${row.name}${changeText}`;
  if (Number(row.turnoverValue) >= 20) return `${row.name}成交额达${row.turnover}`;
  if (row.type === "债券") return `${row.name}成交额${row.turnover}`;
  return `${row.name}报${row.price}元，涨跌幅${changeText}`;
}

function flashBodyForRow(row) {
  const facts = [`截至快照时间，${row.code} ${row.name}报${row.price}元，涨跌幅${formatChange(Number(row.change))}，成交额${row.turnover}，规模${row.asset}`];
  if (Number(row.premium) || Number(row.nav)) {
    facts.push(`估算溢价率${Number(row.premium).toFixed(2)}%，净值${Number(row.nav).toFixed(4)}，IOPV ${Number(row.iopv).toFixed(4)}`);
  }
  return `${facts.join("；")}。`;
}

function formatFlashFact(row) {
  if (!row) return "--";
  return `${row.code} ${row.name}报${row.price}元，涨跌幅${formatChange(Number(row.change))}，成交额${row.turnover}`;
}

function buildThemeRows(rows, pattern, count = 4) {
  return rows
    .filter((row) => pattern.test(`${row.name}${row.index}${row.type}`))
    .sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue) || Number(b.change) - Number(a.change))
    .slice(0, count);
}

function flashRelatedCodes(rows) {
  return rows.filter(Boolean).map((row) => row.code).join(" / ");
}

function buildNewsFlashItems(rows) {
  const baseTime = sourceTimeText().slice(11, 19) || "快照";
  const crossRows = rows.filter((row) => row.type === "跨境").sort((a, b) => Number(b.premium) - Number(a.premium)).slice(0, 4);
  const broad = rows.find((row) => /沪深300|中证500|A500|创业板|科创50/.test(`${row.name}${row.index}`)) || topRows(rows, "assetValue", 1)[0];
  const gold = rows.find((row) => /黄金/.test(`${row.name}${row.index}`));
  const bond = rows.find((row) => row.type === "债券");
  const themeRows = buildThemeRows(rows, /机器人|芯片|半导体|人工智能|通信|卫星|云计算/, 4);
  const item = ({ minute, title, body, tags, rows: relatedRows = [], source = "交易所/基金公司公告" }) => ({
    time: baseTime.replace(/:\d{2}$/, `:${String(minute).padStart(2, "0")}`),
    tags: ["事实", "公告", "ETF", ...tags].filter(Boolean),
    title,
    body,
    related: flashRelatedCodes(relatedRows),
    source
  });

  return [
    item({
      minute: 1,
      title: `${issuerFor(broad)}基金披露${broad?.name || "ETF"}申购赎回清单`,
      body: `清单披露成分券、现金替代、最小申赎单位和预估现金差额；${broad?.code || "--"} 可在个券页查看持仓和申赎口径。`,
      tags: ["交易提醒", "申赎"],
      rows: [broad, bond]
    }),
    item({
      minute: 4,
      title: `${issuerFor(bond)}基金公告${bond?.name || "债券ETF"}净值和收益分配口径`,
      body: `债券类 ETF 公告重点看收益分配、净值披露、申购赎回清单和持仓久期变化；${bond?.code || "--"} 今日成交 ${bond?.turnover || "--"}。`,
      tags: ["基金公告"],
      rows: [broad, gold, ...crossRows].filter(Boolean)
    }),
    item({
      minute: 7,
      title: `${issuerFor(crossRows[0])}基金发布${crossRows[0]?.name || "跨境ETF"}溢价风险提示`,
      body: `跨境 ETF 需同步查看申购状态、QDII额度、海外休市和汇率交易时段；当前样本最高溢价 ${crossRows[0] ? Number(crossRows[0].premium).toFixed(2) : "--"}%。`,
      tags: ["QDII额度", "跨境"],
      rows: crossRows,
      source: "基金公司公告/海外市场日历"
    }),
    item({
      minute: 10,
      title: "交易所更新ETF上市交易公告",
      body: "新上市ETF公告通常披露基金简称、交易代码、上市日期、份额规模、基金管理人和流动性服务商，适合进入日历提醒。",
      tags: ["发行上市"],
      rows: themeRows,
      source: "交易所/基金公司公告"
    }),
    item({
      minute: 13,
      title: `${issuerFor(gold)}基金发布${gold?.name || "商品ETF"}净值和持仓参考数据`,
      body: `商品类 ETF 快讯重点看净值、IOPV、场内价格和基础资产价格；${gold?.code || "--"} 当前溢价 ${gold ? Number(gold.premium).toFixed(2) : "--"}%。`,
      tags: ["分红除权"],
      rows: [broad, bond, gold].filter(Boolean)
    }),
    item({
      minute: 16,
      title: "指数公司样本调整预告进入ETF日历",
      body: "宽基、行业和主题指数样本调整会带来跟踪ETF成分券和权重变化，个券页同步展示持仓穿透和重合度。",
      tags: ["指数调仓"],
      rows: [broad, ...themeRows].filter(Boolean),
      source: "指数公司公告"
    }),
    item({
      minute: 19,
      title: "多只跨境ETF进入高溢价风险监控",
      body: "跨境ETF二级市场价格可能偏离基金份额参考净值，风险页已按P1/P2阈值同步生成替代品种列表。",
      tags: ["风险", "跨境"],
      rows: crossRows,
      source: "基金公司风险提示公告"
    }),
    item({
      minute: 22,
      title: "ETF净值、IOPV和估算溢价收盘后更新",
      body: "净值、IOPV和估算溢价率用于复核盘中价格偏离，相关结果会进入个券、溢价雷达和自选盯盘。",
      tags: ["净值披露"],
      rows: [broad, ...crossRows].filter(Boolean),
      source: "行情快照/基金净值"
    })
  ];
}

function buildFactFlashItems(rows) {
  const snapshotTime = sourceTimeText();
  const time = snapshotTime.slice(11, 19) || "快照";
  const source = dataSnapshot?.sourceName || "本地行情快照";
  const summary = radarSummary();
  const byAsset = topRows(rows, "assetValue", 1)[0];
  const byTurnover = activeRows(1)[0];
  const byPremium = riskRows(1)[0];
  const byGain = gainRows(1)[0];
  const byLoss = lossRows(1)[0];
  const highPremiumRows = riskRows(5).filter((row) => Number(row.premium) >= 5);
  const crossRows = rows.filter((row) => row.type === "跨境");
  const crossPremium = [...crossRows].sort((a, b) => Number(b.premium) - Number(a.premium))[0];
  const crossActive = [...crossRows].sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0];
  const bondActive = rows.filter((row) => row.type === "债券").sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0];
  const commodityActive = rows
    .filter((row) => row.type === "商品" || /黄金|煤炭|有色|能源|资源/.test(`${row.name}${row.index}`))
    .sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0];
  const themeGain = rows
    .filter((row) => row.type === "主题" || row.type === "行业")
    .sort((a, b) => Number(b.change) - Number(a.change))[0];
  const broadActive = rows
    .filter((row) => row.type === "宽基")
    .sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0];
  const robotRows = buildThemeRows(rows, /机器人/);
  const chipRows = buildThemeRows(rows, /芯片|半导体|科创芯片/);
  const aiRows = buildThemeRows(rows, /人工智能|AI|算力|云计算/);
  const communicationRows = buildThemeRows(rows, /通信|5G|卫星/);
  const moneyRows = buildThemeRows(rows, /货币|日利|添益/);
  const broadRows = buildThemeRows(rows, /沪深300|中证500|创业板|科创50|A500|上证50|中证1000/);
  const item = ({ row, title, body, tags = [], related = "" }) => ({
    time,
    tags: ["事实", "基金", "ETF", ...tags].filter(Boolean),
    title,
    body: `${body} 来源：${source}，快照时间${snapshotTime}。`,
    related: related || (row?.code || ""),
    source
  });

  return [
    item({
      title: `ETF池内${summary.total}只产品成交合计${formatYi(summary.totalTurnover)}`,
      body: `ETF池内上涨${summary.up}只、下跌${summary.down}只、持平${summary.flat}只；总规模约${formatYi(summary.totalAsset)}，平均估算溢价率${summary.avgPremium.toFixed(2)}%。`,
      tags: ["全市场", "雷达"],
      related: flashRelatedCodes([byAsset, byTurnover, byPremium])
    }),
    item({
      row: byPremium,
      title: `${byPremium?.name || "高溢价ETF"}估算溢价率${byPremium ? Number(byPremium.premium).toFixed(2) : "--"}%`,
      body: `${byPremium?.code || "--"} 最新价${byPremium?.price || "--"}元，净值${byPremium ? Number(byPremium.nav).toFixed(4) : "--"}，IOPV ${byPremium ? Number(byPremium.iopv).toFixed(4) : "--"}，为ETF池内估算溢价率最高品种。`,
      tags: ["风险", "跨境"]
    }),
    item({
      row: byTurnover,
      title: `${byTurnover?.name || "成交活跃ETF"}成交额${byTurnover?.turnover || "--"}`,
      body: `${byTurnover?.code || "--"} 最新价${byTurnover?.price || "--"}元，涨跌幅${byTurnover ? formatChange(Number(byTurnover.change)) : "--"}，规模${byTurnover?.asset || "--"}，成交额居ETF池首位。`,
      tags: ["大成交", "流动性"]
    }),
    item({
      row: byGain,
      title: `${byGain?.name || "涨幅ETF"}涨幅${byGain ? formatChange(Number(byGain.change)) : "--"}`,
      body: `${byGain?.code || "--"} 成交额${byGain?.turnover || "--"}，规模${byGain?.asset || "--"}，估算溢价率${byGain ? Number(byGain.premium).toFixed(2) : "--"}%。`,
      tags: ["异动", "涨幅"]
    }),
    item({
      row: byLoss,
      title: `${byLoss?.name || "跌幅ETF"}跌幅${byLoss ? formatChange(Number(byLoss.change)) : "--"}`,
      body: `${byLoss?.code || "--"} 成交额${byLoss?.turnover || "--"}，规模${byLoss?.asset || "--"}，为ETF池内跌幅靠前品种。`,
      tags: ["异动", "跌幅"]
    }),
    item({
      row: byAsset,
      title: `${byAsset?.name || "规模ETF"}规模${byAsset?.asset || "--"}`,
      body: `${byAsset?.code || "--"} 今日成交${byAsset?.turnover || "--"}，涨跌幅${byAsset ? formatChange(Number(byAsset.change)) : "--"}，为ETF池内规模最大品种。`,
      tags: ["规模", "宽基"]
    }),
    item({
      row: crossPremium,
      title: `${crossPremium?.name || "跨境ETF"}估算溢价率${crossPremium ? Number(crossPremium.premium).toFixed(2) : "--"}%`,
      body: `${crossPremium?.code || "--"} 跟踪${crossPremium?.index || "--"}，成交额${crossPremium?.turnover || "--"}，为跨境ETF中估算溢价率靠前品种。`,
      tags: ["跨境", "风险"]
    }),
    item({
      row: crossActive,
      title: `${crossActive?.name || "跨境ETF"}成交额${crossActive?.turnover || "--"}`,
      body: `${crossActive?.code || "--"} 当前溢价${crossActive ? Number(crossActive.premium).toFixed(2) : "--"}%，涨跌幅${crossActive ? formatChange(Number(crossActive.change)) : "--"}。`,
      tags: ["跨境", "大成交"]
    }),
    item({
      row: bondActive,
      title: `${bondActive?.name || "债券ETF"}成交额${bondActive?.turnover || "--"}`,
      body: `${bondActive?.code || "--"} 最新价${bondActive?.price || "--"}元，涨跌幅${bondActive ? formatChange(Number(bondActive.change)) : "--"}，成交额居债券ETF前列。`,
      tags: ["债券", "流动性"]
    }),
    item({
      row: commodityActive,
      title: `${commodityActive?.name || "商品ETF"}成交额${commodityActive?.turnover || "--"}`,
      body: `${commodityActive?.code || "--"} 最新价${commodityActive?.price || "--"}元，涨跌幅${commodityActive ? formatChange(Number(commodityActive.change)) : "--"}，为商品相关ETF中成交靠前品种。`,
      tags: ["商品"]
    }),
    item({
      row: themeGain,
      title: `${themeGain?.name || "主题ETF"}涨幅${themeGain ? formatChange(Number(themeGain.change)) : "--"}`,
      body: `${themeGain?.code || "--"} 成交额${themeGain?.turnover || "--"}，规模${themeGain?.asset || "--"}，为主题ETF中涨幅靠前品种。`,
      tags: ["主题", "异动"]
    }),
    item({
      row: broadActive,
      title: `${broadActive?.name || "宽基ETF"}成交额${broadActive?.turnover || "--"}`,
      body: `${broadActive?.code || "--"} 跟踪${broadActive?.index || "--"}，涨跌幅${broadActive ? formatChange(Number(broadActive.change)) : "--"}，规模${broadActive?.asset || "--"}。`,
      tags: ["宽基", "大成交"]
    }),
    item({
      title: `ETF池内${highPremiumRows.length}只品种估算溢价率超过5%`,
      body: highPremiumRows.length
        ? highPremiumRows.map((row) => `${row.code} ${row.name} ${Number(row.premium).toFixed(2)}%`).join("；")
        : "当前没有估算溢价率超过5%的重点品种。",
      tags: ["风险"],
      related: flashRelatedCodes(highPremiumRows)
    }),
    item({
      title: `机器人ETF成交活跃，${robotRows[0]?.name || "相关品种"}居前`,
      body: robotRows.length ? robotRows.map(formatFlashFact).join("；") : "ETF池内暂无机器人主题ETF快照。",
      tags: ["主题", "机器人"],
      related: flashRelatedCodes(robotRows)
    }),
    item({
      title: `芯片半导体ETF成交活跃，${chipRows[0]?.name || "相关品种"}居前`,
      body: chipRows.length ? chipRows.map(formatFlashFact).join("；") : "ETF池内暂无芯片半导体主题ETF快照。",
      tags: ["主题", "芯片"],
      related: flashRelatedCodes(chipRows)
    }),
    item({
      title: `人工智能相关ETF成交活跃，${aiRows[0]?.name || "相关品种"}居前`,
      body: aiRows.length ? aiRows.map(formatFlashFact).join("；") : "ETF池内暂无人工智能主题ETF快照。",
      tags: ["主题", "人工智能"],
      related: flashRelatedCodes(aiRows)
    }),
    item({
      title: `通信及卫星主题ETF成交活跃，${communicationRows[0]?.name || "相关品种"}居前`,
      body: communicationRows.length ? communicationRows.map(formatFlashFact).join("；") : "ETF池内暂无通信及卫星主题ETF快照。",
      tags: ["主题", "通信"],
      related: flashRelatedCodes(communicationRows)
    }),
    item({
      title: `货币ETF成交活跃，${moneyRows[0]?.name || "相关品种"}居前`,
      body: moneyRows.length ? moneyRows.map(formatFlashFact).join("；") : "ETF池内暂无货币ETF快照。",
      tags: ["货币", "流动性"],
      related: flashRelatedCodes(moneyRows)
    }),
    item({
      title: `主要宽基ETF成交活跃，${broadRows[0]?.name || "相关品种"}居前`,
      body: broadRows.length ? broadRows.map(formatFlashFact).join("；") : "ETF池内暂无主要宽基ETF快照。",
      tags: ["宽基"],
      related: flashRelatedCodes(broadRows)
    })
  ];
}

function buildFlashItemsFromRows(rows) {
  const marketItems = [...rows]
    .sort((a, b) => {
      const scoreA = Math.abs(Number(a.change)) * 2 + Number(a.turnoverValue) / 10 + Math.max(Number(a.premium), 0);
      const scoreB = Math.abs(Number(b.change)) * 2 + Number(b.turnoverValue) / 10 + Math.max(Number(b.premium), 0);
      return scoreB - scoreA;
    })
    .map((row) => {
      const tag = rowAlertTag(row);
      const category = flashCategoryForRow(row);
      return {
        time: row.quoteTime?.slice(11, 19) || "--:--:--",
        tags: ["行情", "基金", "ETF", row.type, category, Number(row.premium) >= 8 || Number(row.turnoverValue) >= 20 ? "重点" : "普通"].filter(Boolean),
        title: flashTitleForRow(row),
        body: flashBodyForRow(row),
        related: row.code,
        source: dataSnapshot?.sourceName || "行情快照",
        row
      };
    });
  return [...buildNewsFlashItems(rows), ...buildFactFlashItems(rows).slice(0, 12), ...marketItems.slice(0, 12)];
}

function buildFlashFeedsFromRows(rows) {
  const items = buildFlashItemsFromRows(rows);
  const marketItems = activeRows(4).map((row) => ({
    time: row.quoteTime?.slice(11, 19) || "--:--:--",
    tags: ["市场", row.type],
    title: `${row.name} 成交额 ${row.turnover}`,
    body: `${row.code} 最新价 ${row.price}，涨跌幅 ${formatChange(Number(row.change))}，规模 ${row.asset}。`
  }));
  const premiumItems = riskRows(4).map((row) => ({
    time: row.quoteTime?.slice(11, 19) || "--:--:--",
    tags: ["重点", "风险"],
    title: `${row.name} 溢价率 ${Number(row.premium).toFixed(2)}%`,
    body: `${row.code} 最新价 ${row.price}，净值 ${Number(row.nav).toFixed(4)}，IOPV ${Number(row.iopv).toFixed(4)}。`
  }));
  return {
    etf: {
      label: "ETF 专项资讯流",
      summary: `ETF 专项资讯流 · 快照 ${sourceTimeText()}`,
      items
    },
    market: {
      label: "市场快讯联动",
      summary: `市场快讯联动 · 按成交额排序 · 快照 ${sourceTimeText()}`,
      items: marketItems
    },
    premium: {
      label: "风险监控",
      summary: `风险监控 · 按溢价率排序 · 快照 ${sourceTimeText()}`,
      items: premiumItems
    }
  };
}

function applySnapshot(snapshot) {
  if (!snapshot || !Array.isArray(snapshot.rows) || !snapshot.rows.length) return;
  dataSnapshot = snapshot;
  etfRows = snapshot.rows.map((row) => ({
    ...row,
    change: Number(row.change),
    assetValue: Number(row.assetValue),
    turnoverValue: Number(row.turnoverValue),
    premium: Number(row.premium),
    nav: Number(row.nav),
    iopv: Number(row.iopv)
  }));
  flashItems = buildFlashItemsFromRows(etfRows);
  flashFeeds = buildFlashFeedsFromRows(etfRows);
}

async function loadSnapshot() {
  const inlineSnapshot = window.__ETF_SNAPSHOT__;
  if (location.protocol === "file:" && inlineSnapshot) {
    applySnapshot(inlineSnapshot);
    return;
  }

  try {
    const response = await fetch("./data/etf-snapshot.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    applySnapshot(await response.json());
  } catch (error) {
    if (inlineSnapshot) {
      applySnapshot(inlineSnapshot);
      return;
    }
    console.warn("ETF snapshot load failed, using fallback data.", error);
  }
}

function renderSnapshotStatus() {
  const status = document.querySelector(".account-status");
  if (!status) return;
  status.innerHTML = `
    <span>数据状态</span>
    <strong>${dataSnapshot ? "真实行情快照" : "静态兜底数据"}</strong>
    <em>${dataSnapshot ? `${dataSnapshot.sourceName} · ${sourceTimeText()}` : "未读取到本地快照"}</em>
  `;
}

function renderFeatureWorkbench(activeKey = "") {
  const sidebar = document.querySelector("#featureSidebar");
  if (!sidebar) return;
  const summary = radarSummary();
  const tickerSeed = [
    topRows(etfRows, "assetValue", 1)[0],
    riskRows(1)[0],
    activeRows(1)[0],
    gainRows(1)[0]
  ].filter(Boolean);
  const tickerRows = tickerSeed
    .filter((row, index, arr) => arr.findIndex((item) => item.code === row.code) === index)
    .slice(0, 3);
  const bullPct = summary.total ? Math.round((summary.up / summary.total) * 100) : 0;
  const bearPct = Math.max(0, 100 - bullPct);
  const topRisk = riskRows(1)[0];
  const topActive = activeRows(1)[0];
  const topGain = gainRows(1)[0];
  const iconSvg = (paths) => `<svg aria-hidden="true" viewBox="0 0 24 24">${paths}</svg>`;
  const icons = {
    radar: iconSvg(`<circle cx="12" cy="12" r="3"></circle><path d="M12 3a9 9 0 0 1 9 9"></path><path d="M12 7a5 5 0 0 1 5 5"></path><path d="M12 12l6-6"></path>`),
    flash: iconSvg(`<path d="M5 5h14v10H9l-4 4V5z"></path><path d="M8 8h8"></path><path d="M8 11h5"></path>`),
    ranking: iconSvg(`<path d="M4 20h16"></path><path d="M6 20V10"></path><path d="M12 20V4"></path><path d="M18 20v-7"></path>`),
    calendar: iconSvg(`<rect x="4" y="5" width="16" height="15" rx="2"></rect><path d="M8 3v4"></path><path d="M16 3v4"></path><path d="M4 10h16"></path>`),
    compare: iconSvg(`<path d="M12 4v16"></path><path d="M6 7h12"></path><path d="M8 7l-4 7h8l-4-7z"></path><path d="M16 7l-4 7h8l-4-7z"></path>`),
    global: iconSvg(`<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18"></path><path d="M12 3a13 13 0 0 1 0 18"></path><path d="M12 3a13 13 0 0 0 0 18"></path>`),
    security: iconSvg(`<path d="M5 19V6"></path><path d="M5 11h4"></path><path d="M9 16V8"></path><path d="M15 19V5"></path><path d="M15 10h4"></path><path d="M19 15V3"></path>`),
    risk: iconSvg(`<path d="M12 4l9 16H3L12 4z"></path><path d="M12 9v5"></path><path d="M12 17h.01"></path>`),
    block: iconSvg(`<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"></path><path d="M9 8h6"></path><path d="M9 12h6"></path><path d="M9 16h4"></path>`),
    flow: iconSvg(`<path d="M4 8h12"></path><path d="M12 4l4 4-4 4"></path><path d="M20 16H8"></path><path d="M12 12l-4 4 4 4"></path>`),
    arbitrage: iconSvg(`<path d="M8 12a4 4 0 0 1 4-4h3"></path><path d="M16 6l3 2-3 2"></path><path d="M16 12a4 4 0 0 1-4 4H9"></path><path d="M8 14l-3 2 3 2"></path>`),
    institution: iconSvg(`<path d="M6 9a6 6 0 0 1 12 0c0 7 3 6 3 8H3c0-2 3-1 3-8z"></path><path d="M10 20a2 2 0 0 0 4 0"></path>`),
    delivery: iconSvg(`<path d="M4 6h16"></path><path d="M7 12h10"></path><path d="M10 18h4"></path><circle cx="8" cy="6" r="2"></circle><circle cx="15" cy="12" r="2"></circle><circle cx="12" cy="18" r="2"></circle>`),
    brief: iconSvg(`<path d="M5 4h14v16H5z"></path><path d="M8 8h8"></path><path d="M8 12h8"></path><path d="M8 16h5"></path>`)
  };
  const orderedItems = [
    "radar",
    "flash",
    "ranking",
    "calendar",
    "compare",
    "global",
    "security",
    "risk",
    "block",
    "flow",
    "arbitrage",
    "institution",
    "delivery",
    "brief"
  ].map((key) => featureCategories.find((item) => item.key === key)).filter(Boolean);
  const coreKeys = new Set(["radar", "flash", "ranking", "calendar", "compare", "global", "security"]);
  const coreItems = orderedItems.filter((item) => coreKeys.has(item.key));
  const toolItems = orderedItems.filter((item) => !coreKeys.has(item.key));
  const navLabels = {
    radar: "行情 · 风险 · 主题",
    flash: "新闻 · 事件 · ETF",
    ranking: "规模 · 成交 · 溢价",
    calendar: "预告 · 事件 · 重要性",
    compare: "同类 · 指标 · 净值",
    global: "跨境 · 溢价 · 海外",
    security: "行情 · 净值 · 同类",
    risk: "溢价 · 净值 · 替代",
    block: "成交 · 份额 · 强度",
    flow: "资金 · 份额 · 主题",
    arbitrage: "净值 · IOPV · 溢价",
    institution: "自选 · 提醒 · 盯盘",
    delivery: "多因子 · 条件 · 复用",
    brief: "风险 · 成交 · 摘要"
  };
  const shortLabels = {
    radar: "全市场",
    flash: "ETF快讯",
    ranking: "排行榜",
    calendar: "日历",
    compare: "ETF对比",
    global: "跨境ETF",
    security: "个券",
    risk: "溢价雷达",
    block: "大额成交",
    flow: "资金流",
    arbitrage: "跨境联动",
    institution: "自选盯盘",
    delivery: "高级筛选",
    brief: "每日简报"
  };
  const renderToolButton = (item) => `
    <button class="${activeKey && item.key === activeKey ? "active" : ""} is-free" type="button" data-feature-key="${item.key}" aria-label="${item.title}：${navLabels[item.key]}">
      <i class="feature-icon feature-icon-${item.key}">${icons[item.key]}</i>
      <span>
        <em>${shortLabels[item.key] || item.title}</em>
      </span>
    </button>
  `;
  sidebar.innerHTML = `
    <div class="snapshot-ticker-grid mobile-quote-grid" aria-label="ETF行情摘要">
      ${tickerRows.map((row) => `
        <button class="snapshot-card" type="button" data-security-code="${row.code}">
          <span>${row.name.replace(/ETF/g, "ETF ")}</span>
          <strong>${row.price}</strong>
          <em class="${clsForChange(Number(row.change))}">${formatChange(Number(row.change))}</em>
          <small>${row.turnover}</small>
        </button>
      `).join("")}
    </div>
    <button class="market-pulse-card" type="button" data-feature-key="radar">
      <div class="market-pulse-main">
        <span>ETF市场温度</span>
        <strong>${bullPct}% 多头</strong>
        <em>上涨 ${summary.up} · 下跌 ${summary.down} · 持平 ${summary.flat}</em>
      </div>
      <div class="sentiment-bars" aria-hidden="true">
        <i style="width:${bullPct}%"></i>
        <b style="width:${bearPct}%"></b>
      </div>
      <div class="market-pulse-tags">
        <span>高溢价 ${summary.highPremium.length}</span>
        <span>活跃 ${summary.active.length}</span>
        <span>${topGain ? `领涨 ${formatChange(Number(topGain.change))}` : "领涨 --"}</span>
      </div>
    </button>
    <section class="tool-overview">
      <div>
        <span>ETF 工具箱</span>
        <strong>${orderedItems.length} 项全部免费</strong>
      </div>
      <em>行情 · 风险 · 盯盘 · 简报</em>
    </section>
    <section class="tool-zone tool-zone-free">
      <div class="tool-zone-head">
        <div>
          <strong>基础功能</strong>
          <span>快速查看行情、快讯和 ETF 基础工具</span>
        </div>
        <em>${coreItems.length}</em>
      </div>
      <div class="feature-sidebar-group app-grid">
        ${coreItems.map(renderToolButton).join("")}
      </div>
    </section>
    <section class="tool-zone tool-zone-tools">
      <div class="tool-zone-head">
        <div>
          <strong>进阶工具</strong>
          <span>风险、成交、联动、筛选和简报</span>
        </div>
        <em>${toolItems.length}</em>
      </div>
      <div class="feature-sidebar-group app-grid">
        ${toolItems.map(renderToolButton).join("")}
      </div>
    </section>
  `;
  renderFeatureContent(activeKey);
}

function setFeatureCategory(key) {
  const category = featureCategories.find((item) => item.key === key) || featureCategories[0];
  document.querySelectorAll("[data-feature-key]").forEach((button) => {
    button.classList.toggle("active", button.dataset.featureKey === category.key);
  });
  renderFeatureContent(category.key);
  scrollWorkbenchTop();
}

function renderEtfHomeContent() {
  const topRisk = riskRows(1)[0];
  const topActive = activeRows(1)[0];
  const topGain = gainRows(1)[0];
  const topCross = etfRows.filter((row) => row.type === "跨境").sort((a, b) => Number(b.premium) - Number(a.premium))[0];
  const flashes = buildFlashItemsFromRows(etfRows).slice(0, 5);
  const calendarItems = buildCalendarEvents().slice(0, 3);
  const leaders = [topRisk, topActive, topGain, topCross].filter((row, index, arr) => row && arr.findIndex((item) => item.code === row.code) === index);
  return `
    <div class="etf-home-content">
      <section class="home-section home-news home-feed-section">
        <div class="home-section-head">
          <div>
            <strong>金十 7x24 闪电 ETF 快讯</strong>
            <span>${flashes.length} 条重点，关联 ETF 可继续下钻</span>
          </div>
          <button type="button" data-feature-key="flash">更多</button>
        </div>
        <div class="home-flash-feed">
          ${flashes.map((item) => {
            const firstCode = normalizeEtfCodes(item.related)[0];
            return `
              <article class="home-flash-card">
                <div class="home-flash-meta">
                  <time>${item.time}</time>
                  <span>${item.tags?.[0] || "ETF"}</span>
                </div>
                <button class="home-flash-main" type="button" data-feature-key="flash">
                  <strong>${item.title}</strong>
                  <p>${item.body}</p>
                </button>
                ${renderEtfLinks(item.related, "home-etf-links")}
                <div class="home-flash-actions">
                  <button type="button" data-feature-key="flash">展开</button>
                  ${firstCode ? `<button type="button" data-security-code="${firstCode}">关联ETF</button>` : ""}
                  <button type="button" data-feature-key="compare">同类对比</button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>

      <section class="home-section home-market-section">
        <div class="home-section-head">
          <div>
            <strong>今日重点</strong>
            <span>风险、成交、涨幅和跨境四条主线</span>
          </div>
          <button type="button" data-feature-key="radar">全市场</button>
        </div>
        <div class="home-focus-grid">
          ${leaders.map((row) => `
            <button type="button" data-security-code="${row.code}">
              <span>${row.type} · ${row.code}</span>
              <strong>${row.name}</strong>
              <em>${formatChange(Number(row.change))} · 成交 ${row.turnover} · 溢价 ${Number(row.premium).toFixed(2)}%</em>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="home-section home-calendar-section">
        <div class="home-section-head">
          <div>
            <strong>ETF日历</strong>
            <span>未来预告，按时间、事件和重要性展示</span>
          </div>
          <button type="button" data-feature-key="calendar">查看</button>
        </div>
        <div class="home-calendar-list">
          ${calendarItems.map((item) => `
            <button type="button" data-feature-key="calendar">
              <time>${item.time.slice(5)}</time>
              <div>
                <strong>${item.title}</strong>
                <span>${item.importance} · ${item.type} · ${item.rows.map((row) => row.code).slice(0, 3).join(" / ")}</span>
              </div>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="home-section home-rank-section">
        <div class="home-section-head">
          <div>
            <strong>排行榜入口</strong>
            <span>规模、成交、涨跌幅、溢价榜单都可点击 ETF</span>
          </div>
          <button type="button" data-feature-key="ranking">榜单</button>
        </div>
        <div class="home-rank-strip">
          ${[
            ["溢价最高", topRisk, topRisk ? `${Number(topRisk.premium).toFixed(2)}%` : "--"],
            ["成交最高", topActive, topActive?.turnover || "--"],
            ["涨幅最高", topGain, topGain ? formatChange(Number(topGain.change)) : "--"]
          ].map(([label, row, value]) => `
            <button type="button" ${row ? `data-security-code="${row.code}"` : "data-feature-key=\"ranking\""}>
              <span>${label}</span>
              <div>
                <strong>${row?.name || "--"}</strong>
                <em>${value}</em>
              </div>
            </button>
          `).join("")}
        </div>
      </section>

    </div>
  `;
}

function renderFeatureContent(key) {
  const content = document.querySelector("#featureContent");
  if (!content) return;
  const workbench = document.querySelector(".feature-workbench");
  const panel = document.querySelector("#entitlements");
  if (!key) {
    activeFeatureKey = "";
    workbench?.classList.remove("is-detail");
    panel?.classList.remove("is-detail");
    content.innerHTML = renderEtfHomeContent();
    return;
  }
  activeFeatureKey = key;
  workbench?.classList.add("is-detail");
  panel?.classList.add("is-detail");
  const category = featureCategories.find((item) => item.key === key) || featureCategories[0];
		  content.innerHTML = `
	    <div class="feature-content-head">
	      <button class="feature-back" type="button" data-feature-back>返回</button>
	      <div>
	        <h3>${category.title}</h3>
	      </div>
	    </div>
	    <div class="scene-content">
	      ${renderSceneContent(category.key)}
	    </div>
	    <div class="result-actions scene-actions">
	      ${renderSceneActions(category.key)}
	    </div>
	  `;
		}

function renderSceneActions(key) {
  const actions = {
    radar: [["已刷新雷达", "刷新数据"], ["已加入今日关注", "加入关注"], ["已保存雷达摘要", "保存摘要"]],
    flash: [["已收藏快讯", "收藏快讯"], ["已生成快讯卡片", "生成卡片"], ["已加入提醒", "加入提醒"]],
    ranking: [["已保存榜单", "保存榜单"], ["已保存榜单", "保存榜单"], ["已加入自选", "加入自选"]],
    calendar: [["已查看预告", "查看预告"], ["已设置批量提醒", "批量提醒"], ["已保存预告", "保存预告"]],
    compare: [["已保存对比", "保存对比"], ["已保存对比表", "保存对比表"], ["已加入自选", "加入自选"]],
    global: [["已加入跨境监控", "加入监控"], ["已切换高溢价视图", "高溢价"], ["已保存跨境清单", "保存清单"]],
    security: [["已加入自选", "加入自选"], ["已生成个券卡片", "生成卡片"], ["已打开同类对比", "同类对比"]],
    risk: [["已加入溢价盯盘", "加入盯盘"], ["已查看替代ETF", "替代ETF"], ["已生成风险摘要", "风险摘要"]],
    block: [["已加入成交关注", "关注成交"], ["已打开个券", "查看个券"], ["已设置成交提醒", "成交提醒"]],
    flow: [["已保存资金口径", "保存口径"], ["已查看主题ETF", "主题ETF"], ["已加入自选", "加入自选"]],
    arbitrage: [["已加入跨境联动", "加入联动"], ["已查看替代ETF", "替代ETF"], ["已加入自选", "加入自选"]],
    institution: [["已保存盯盘", "保存盯盘"], ["已设置提醒", "设置提醒"], ["已加入自选", "加入自选"]],
    delivery: [["已应用筛选", "应用筛选"], ["已加入对比", "加入对比"], ["已保存条件", "保存条件"]],
    brief: [["已生成简报", "生成简报"], ["已分享简报", "分享简报"], ["已加入自选", "加入自选"]]
  };
  return (actions[key] || actions.radar).map(([command, label]) => `<button type="button" data-workbench-command="${label}" data-done-label="${command}">${label}</button>`).join("");
}

function primaryCommandText(key) {
  const commands = {
    radar: "已刷新雷达",
    flash: "已刷新快讯",
    ranking: "已刷新榜单",
    calendar: "已打开预告",
    compare: "已打开对比",
    global: "已打开跨境ETF",
    security: "已打开个券分析",
    risk: "已应用阈值",
    block: "已应用条件",
    flow: "已应用资金口径",
    arbitrage: "已打开联动",
    institution: "已应用提醒条件",
    delivery: "已应用筛选条件",
    brief: "已生成简报"
  };
  return commands[key] || "已完成";
}

let calendarFilter = "全部";
let compareGroup = "宽基";
let compareBaseCode = "";
let compareSelectedCodes = [];
let compareDefaultSelection = true;
let globalFilter = "全部";
let selectedSecurityCode = "";
let securitySearchQuery = "";
let securityTypeFilter = "全部";
let activeFeatureKey = "";
let screenerSettings = { minAsset: 30, minTurnover: 3, maxAbsPremium: 2, maxFee: 0.8, maxTrackingError: 1.5, minLiquidity: 60, type: "全部", crossOnly: false };
let watchSettings = { premium: 5, turnover: 30, intensity: 10, type: "全部", crossOnly: false };
let riskSettings = { p1: 8, p2: 5, market: "全部", useType: true };
let blockSettings = { minTurnover: 30, minIntensity: 10, type: "全部" };
let flowSettings = { type: "全部", minIntensity: 5, minFlow: 0.3 };
let arbitrageSettings = { minPremium: 5, region: "全部", quotaOnly: false };
let watchSelectedCodes = [];
let watchPoolInitialized = false;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function etfTypeOptions(includeAll = true) {
  const types = [...new Set(etfRows.map((row) => row.type).filter(Boolean))];
  return includeAll ? ["全部", ...types] : types;
}

function renderStepper(scope, key, label, value, unit, step, min, max) {
  const displayValue = Number.isInteger(Number(value)) ? value : Number(value).toFixed(1);
  return `
    <div class="setting-stepper">
      <span>${label}</span>
      <div>
        <button type="button" data-setting-adjust="${scope}:${key}:${-step}" aria-label="${label}减少">-</button>
        <strong>${displayValue}${unit}</strong>
        <button type="button" data-setting-adjust="${scope}:${key}:${step}" aria-label="${label}增加">+</button>
      </div>
      <small>${min}${unit} - ${max}${unit}</small>
    </div>
  `;
}

function renderSegment(scope, key, label, options, value) {
  return `
    <div class="setting-segment">
      <span>${label}</span>
      <div>
        ${options.map((option) => `
          <button class="${option === value ? "active" : ""}" type="button" data-setting-value="${scope}:${key}:${option}">${option}</button>
        `).join("")}
      </div>
    </div>
  `;
}

function renderToggle(scope, key, label, value) {
  return `
    <button class="setting-toggle ${value ? "active" : ""}" type="button" data-setting-toggle="${scope}:${key}">
      <span>${label}</span>
      <strong>${value ? "开" : "关"}</strong>
    </button>
  `;
}

function renderSettingsPanel(title, body) {
  return `
    <section class="settings-panel">
      <div class="settings-head">
        <strong>${title}</strong>
      </div>
      ${body}
    </section>
  `;
}

function renderToolRuleCard(title, rules) {
  return `
    <section class="tool-rule-card">
      <strong>${title}</strong>
      <div class="tool-rule-list">
        ${rules.map((rule) => `<span>${rule}</span>`).join("")}
      </div>
    </section>
  `;
}

function renderEmptyState(title, desc) {
  return `
    <article class="empty-state-card">
      <strong>${title}</strong>
      <p>${desc}</p>
    </article>
  `;
}

function getSettingsScope(scope) {
  return {
    screener: screenerSettings,
    watch: watchSettings,
    risk: riskSettings,
    block: blockSettings,
    flow: flowSettings,
    arbitrage: arbitrageSettings
  }[scope];
}

function refreshActiveScene() {
  const scene = document.querySelector(".scene-content");
  if (!scene || !activeFeatureKey) return;
  scene.innerHTML = renderSceneContent(activeFeatureKey);
}

function scrollWorkbenchTop() {
  const shell = document.querySelector(".page-shell");
  if (shell) shell.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function marketRegion(row) {
  const text = `${row.name}${row.index}`;
  if (/纳指|纳斯达克|标普|美国/.test(text)) return "美股";
  if (/恒生|港股|中概/.test(text)) return "港股";
  if (/日经|亚太|东南亚|中韩/.test(text)) return "亚太";
  return "其他";
}

function premiumThresholdFor(row) {
  const type = row?.type || "";
  if (type === "跨境") return { observe: 3, warn: 5, critical: 8, label: "跨境ETF" };
  if (type === "债券" || type === "货币") return { observe: 0.3, warn: 0.8, critical: 1.5, label: "债券/货币ETF" };
  return { observe: 1, warn: 2, critical: 3, label: "权益/商品ETF" };
}

function activePremiumThreshold(row) {
  if (riskSettings?.useType) return premiumThresholdFor(row);
  return {
    observe: Math.max(0, Number(riskSettings.p2) - 2),
    warn: Number(riskSettings.p2),
    critical: Number(riskSettings.p1),
    label: "手动阈值"
  };
}

function premiumSignal(row) {
  const premium = Number(row?.premium) || 0;
  const threshold = activePremiumThreshold(row);
  let label = "正常";
  let rank = 0;
  let className = "is-normal";
  if (premium >= threshold.critical) {
    label = "P1 高风险";
    rank = 3;
    className = "is-critical";
  } else if (premium >= threshold.warn) {
    label = "P2 预警";
    rank = 2;
    className = "is-warning";
  } else if (premium >= threshold.observe) {
    label = "溢价关注";
    rank = 1;
    className = "is-watch";
  } else if (premium <= -threshold.observe) {
    label = "折价关注";
    rank = 1;
    className = "is-discount";
  }
  const thresholdText = `${threshold.label}：关注 ${threshold.observe}% / 预警 ${threshold.warn}% / 高风险 ${threshold.critical}%`;
  return {
    label,
    rank,
    className,
    thresholdText,
    reason: `估算溢价率 ${premium.toFixed(2)}%，口径为最新价相对 IOPV/净值偏离。${rank ? `已触发${label}。` : "未触发预警。"}`,
    next: rank >= 3
      ? "强提示交易风险，优先展示低溢价替代和跨境联动。"
      : rank >= 2
        ? "加入盯盘，查看申赎状态、QDII额度和同类替代。"
        : rank === 1
          ? "保留观察，等待净值、IOPV或海外盘确认。"
          : "作为同类对比样本即可。"
  };
}

function premiumStatus(row) {
  return premiumSignal(row).label;
}

function parseFlowYi(value) {
  const text = String(value || "").replace(/,/g, "");
  const match = text.match(/-?\d+(?:\.\d+)?/);
  if (!match) return 0;
  const number = Number(match[0]);
  if (text.includes("万")) return number / 10000;
  if (text.includes("元") && !text.includes("亿")) return number / 100000000;
  return number;
}

function flowSignal(row) {
  const flowYi = parseFlowYi(row?.flow);
  const intensity = turnoverIntensity(row) * 100;
  const change = Number(row?.change) || 0;
  const premium = Number(row?.premium) || 0;
  if (flowYi >= flowSettings.minFlow && change >= 0) {
    return {
      label: "资金流入扩容",
      className: "is-positive",
      reason: `净流入约 ${flowYi.toFixed(2)} 亿元，且价格上涨。`,
      next: "跟踪份额变化和主题扩散，判断是否形成持续流入。"
    };
  }
  if (flowYi <= -flowSettings.minFlow) {
    return {
      label: "资金撤离",
      className: "is-negative",
      reason: `净流出约 ${Math.abs(flowYi).toFixed(2)} 亿元。`,
      next: "观察是否伴随成交放大和溢价收敛，避免把单日成交误读为流入。"
    };
  }
  if (intensity >= 10 && Math.abs(premium) >= 3) {
    return {
      label: "套利/高换手",
      className: "is-warning",
      reason: `成交/规模 ${intensity.toFixed(1)}%，溢价 ${premium.toFixed(2)}%。`,
      next: "联动溢价预警和跨境替代，重点看是否是高溢价交易拥挤。"
    };
  }
  if (intensity >= flowSettings.minIntensity) {
    return {
      label: "换手博弈",
      className: "is-watch",
      reason: `成交/规模 ${intensity.toFixed(1)}%，达到设置阈值。`,
      next: "进入成交强度榜，结合主题和基金公司维度观察。"
    };
  }
  return {
    label: "常规成交",
    className: "is-normal",
    reason: "未出现明显净流入、净流出或高换手信号。",
    next: "保留在同类样本中对比即可。"
  };
}

function blockSignal(row) {
  const turnover = Number(row?.turnoverValue) || 0;
  const intensity = turnoverIntensity(row) * 100;
  if (turnover >= 100 || intensity >= 20) {
    return {
      label: "P1 超级成交",
      className: "is-critical",
      reason: `成交额 ${row.turnover}，成交/规模 ${intensity.toFixed(1)}%。`,
      next: "进入成交复核，确认是否由申赎、套利或事件交易驱动。"
    };
  }
  if (turnover >= blockSettings.minTurnover || intensity >= blockSettings.minIntensity) {
    return {
      label: "P2 大额成交",
      className: "is-warning",
      reason: `达到当前成交额或成交/规模阈值。`,
      next: "查看成交份额、同类 ETF 和近几日份额变化。"
    };
  }
  if (intensity >= 5) {
    return {
      label: "成交关注",
      className: "is-watch",
      reason: `成交/规模 ${intensity.toFixed(1)}%，开始高于常规换手。`,
      next: "保留观察，看是否连续放量。"
    };
  }
  return {
    label: "常规成交",
    className: "is-normal",
    reason: "成交额和成交/规模均未达到关注阈值。",
    next: "无需进入成交复核。"
  };
}

function linkageSignalFor(row) {
  const text = `${row.name}${row.index}`;
  const region = marketRegion(row);
  if (region === "美股") {
    return {
      source: "美股",
      window: "21:30 后",
      trigger: /纳指|纳斯达克/.test(text) ? "纳斯达克期货与科技龙头波动" : "美股主要指数与美元波动",
      watch: "联动纳指、标普和科技主题 ETF 的溢价、成交和替代品种"
    };
  }
  if (region === "港股") {
    return {
      source: "港股",
      window: "09:30-16:00",
      trigger: "恒生科技、港股互联网与南向成交变化",
      watch: "联动港股主题 ETF 的二级市场价格和净值偏离"
    };
  }
  if (region === "亚太") {
    return {
      source: "亚太",
      window: "09:00-15:00",
      trigger: /中韩|半导体/.test(text) ? "韩股半导体、日经和亚太科技链波动" : "亚太主要市场与汇率变化",
      watch: "联动亚太、日经、中韩半导体等跨境 ETF 的溢价风险"
    };
  }
  return {
    source: "海外",
    window: "盘中",
    trigger: "境外标的市场波动",
    watch: "联动同类跨境 ETF 的价格、净值和成交变化"
  };
}

function linkageDecisionFor(row) {
  const signal = premiumSignal(row);
  if (signal.rank >= 3) {
    return {
      level: "P1",
      title: "强风险",
      action: "强风险提醒",
      next: "加入自选盯盘、快讯流和风险提醒，并推荐低溢价替代。",
      className: "is-critical"
    };
  }
  if (signal.rank >= 2) {
    return {
      level: "P2",
      title: "溢价预警",
      action: "风险提醒",
      next: "加入观察池，盘中跟踪 IOPV、申赎状态与同类 ETF 溢价变化。",
      className: "is-warning"
    };
  }
  if (signal.rank >= 1) {
    return {
      level: "观察",
      title: "轻提示",
      action: "自选页提醒",
      next: "保留在联动观察池，等待海外盘或净值更新后提醒。",
      className: "is-watch"
    };
  }
  return {
    level: "正常",
    title: "可替代",
    action: "替代候选",
    next: "可作为高溢价同类品种的替代展示",
    className: "is-normal"
  };
}

function linkageAlternativesFor(row) {
  const region = marketRegion(row);
  const premium = Number(row.premium);
  const sameRegion = etfRows
    .filter((item) => item.code !== row.code && item.type === "跨境" && marketRegion(item) === region && Number(item.premium) < premium)
    .sort((a, b) => Number(a.premium) - Number(b.premium) || Number(b.turnoverValue) - Number(a.turnoverValue));
  const fallback = etfRows
    .filter((item) => item.code !== row.code && item.type === "跨境" && Number(item.premium) < 8)
    .sort((a, b) => Number(a.premium) - Number(b.premium) || Number(b.turnoverValue) - Number(a.turnoverValue));
  return [...sameRegion, ...fallback]
    .filter((item, index, arr) => arr.findIndex((candidate) => candidate.code === item.code) === index)
    .slice(0, 3);
}

function compareGroups() {
  return [
    { key: "宽基", label: "宽基", rows: etfRows.filter((row) => row.type === "宽基") },
    { key: "跨境", label: "跨境", rows: etfRows.filter((row) => row.type === "跨境") },
    { key: "债券", label: "债券", rows: etfRows.filter((row) => row.type === "债券") },
    { key: "主题", label: "主题", rows: etfRows.filter((row) => row.type === "主题" || row.type === "行业" || /芯片|通信|软件|医药|证券|银行|消费|光伏|传媒|游戏/.test(`${row.name}${row.index}`)) },
    { key: "商品", label: "商品", rows: etfRows.filter((row) => row.type === "商品" || /黄金|煤炭|有色|新能源|资源/.test(`${row.name}${row.index}`)) },
    { key: "纳指", label: "纳指", rows: etfRows.filter((row) => /纳指|纳斯达克/.test(`${row.name}${row.index}`)) }
  ].map((group) => ({ ...group, rows: group.rows.sort((a, b) => Number(b.assetValue) - Number(a.assetValue)) }));
}

function normalizeCompareState(rows) {
  if (!rows.length) {
    compareBaseCode = "";
    compareSelectedCodes = [];
    return;
  }
  if (!rows.some((row) => row.code === compareBaseCode)) compareBaseCode = rows[0].code;
  compareSelectedCodes = compareSelectedCodes.filter((code) => code !== compareBaseCode && rows.some((row) => row.code === code));
  if (compareDefaultSelection) {
    rows
      .filter((row) => row.code !== compareBaseCode)
      .slice(0, 4)
      .forEach((row) => {
        if (compareSelectedCodes.length < 3 && !compareSelectedCodes.includes(row.code)) compareSelectedCodes.push(row.code);
      });
  }
}

function compareValueDiff(row, base, key, digits = 2, suffix = "") {
  const diff = Number(row[key]) - Number(base[key]);
  if (!Number.isFinite(diff)) return "--";
  const sign = diff > 0 ? "+" : "";
  return `${sign}${diff.toFixed(digits)}${suffix}`;
}

function formatYuan(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "--";
  if (Math.abs(amount) >= 10000) return `${(amount / 10000).toFixed(2)}万元`;
  return `${amount.toFixed(0)}元`;
}

function snapshotBaseDate() {
  const raw = dataSnapshot?.quoteTime || sourceTimeText();
  const match = String(raw).match(/(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
  if (!match) return new Date();
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), Number(match[4]), Number(match[5]), 0);
}

function addBusinessDays(date, days) {
  const next = new Date(date);
  let remaining = days;
  while (remaining > 0) {
    next.setDate(next.getDate() + 1);
    const day = next.getDay();
    if (day !== 0 && day !== 6) remaining -= 1;
  }
  return next;
}

function atTime(date, hour, minute = 0) {
  const next = new Date(date);
  next.setHours(hour, minute, 0, 0);
  return next;
}

function formatCalendarTime(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function calendarClock(time) {
  return String(time || "").slice(11, 16);
}

function calendarDayLabel(dayText) {
  const [year, month, day] = String(dayText).split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][date.getDay()];
  return `${dayText} ${weekday}`;
}

function nextFriday(date) {
  const next = new Date(date);
  const distance = (5 - next.getDay() + 7) % 7 || 7;
  next.setDate(next.getDate() + distance);
  return next;
}

function lastBusinessDayOfMonth(date) {
  const next = new Date(date.getFullYear(), date.getMonth() + 1, 0, 15, 0, 0, 0);
  while (next.getDay() === 0 || next.getDay() === 6) next.setDate(next.getDate() - 1);
  return next;
}

function buildCalendarEvents() {
  const snapshot = snapshotBaseDate();
  const now = new Date();
  const base = now > snapshot ? now : snapshot;
  const isBusinessDay = (date) => date.getDay() !== 0 && date.getDay() !== 6;
  const tradeDay = isBusinessDay(base) ? base : addBusinessDays(base, 1);
  const slot = (days, hour, minute = 0) => {
    const day = days === 0 ? tradeDay : addBusinessDays(tradeDay, days);
    const candidate = atTime(day, hour, minute);
    if (days === 0 && candidate <= base) return atTime(addBusinessDays(tradeDay, 1), hour, minute);
    return candidate;
  };
  const gold = etfRows.find((row) => /黄金/.test(`${row.name}${row.index}`)) || activeRows(1)[0] || etfRows[0];
  const crossRows = etfRows.filter((row) => row.type === "跨境");
  const cross = crossRows.find((row) => Number(row.premium) > 3) || crossRows[0] || etfRows[0];
  const broad = etfRows.find((row) => /沪深300/.test(`${row.name}${row.index}`)) || etfRows[0];
  const risk = riskRows(1)[0] || cross || etfRows[0];
  const active = activeRows(1)[0] || broad || etfRows[0];
  const bond = etfRows.find((row) => row.type === "债券") || active;
  const highRiskRows = riskRows(5).filter((row) => Number(row.premium) >= 5);
  const crossWatchRows = [...crossRows].sort((a, b) => Number(b.premium) - Number(a.premium)).slice(0, 5);
  const themeRows = buildThemeRows(etfRows, /机器人|芯片|半导体|人工智能|通信|卫星|云计算/, 5);
  const dividendRows = [broad, bond, gold, cross].filter(Boolean);
  const monthEnd = lastBusinessDayOfMonth(base);
  const rebalanceDay = atTime(nextFriday(base), 16, 0);
  const importantCodes = (rows) => rows.filter(Boolean).map((row) => `${row.code} ${row.name}`).join("；");
  const event = ({ type, importance, time, title, rows = [], detail, impact, source }) => ({
    type,
    importance,
    time: formatCalendarTime(time),
    title,
    rows: rows.filter(Boolean).filter((row, index, arr) => arr.findIndex((item) => item.code === row.code) === index),
    detail,
    impact,
    source
  });
  const events = [
    event({
      type: "交易提醒",
      importance: "高",
      time: slot(0, 8, 45),
      title: "ETF申购赎回清单公布",
      rows: [broad, active, bond, cross],
      detail: "交易日前，基金管理人通常披露ETF申购赎回清单，重点看成分券现金替代、最小申赎单位、现金差额和预估现金差额。",
      impact: "一二级市场套利、折溢价判断和大额申赎成本。",
      source: "交易所/基金公司公告"
    }),
    event({
      type: "交易提醒",
      importance: "高",
      time: slot(0, 9, 15),
      title: "高溢价ETF开盘风险提示核对",
      rows: highRiskRows.length ? highRiskRows : riskRows(3),
      detail: highRiskRows.length ? importantCodes(highRiskRows) : `重点关注${risk.name}等高溢价品种。`,
      impact: "开盘前确认是否存在溢价风险公告、申购限制、停牌或交易异常提示。",
      source: "基金公司公告/行情快照"
    }),
    event({
      type: "QDII额度",
      importance: "高",
      time: slot(0, 10, 0),
      title: "跨境ETF申购额度和申赎状态更新",
      rows: crossWatchRows,
      detail: crossWatchRows.length ? importantCodes(crossWatchRows) : "关注跨境ETF申购状态、QDII额度和申赎安排。",
      impact: "跨境ETF溢价率、替代品种选择和交易风险提示。",
      source: "基金公司公告/交易所信息"
    }),
    event({
      type: "净值披露",
      importance: "高",
      time: slot(0, 15, 30),
      title: "ETF净值、IOPV和估算溢价收盘更新",
      rows: [risk, cross, active],
      detail: "收盘后更新基金净值、IOPV、估算溢价率和成交额排名。",
      impact: "个券行情、溢价预警、跨境联动和自选盯盘。",
      source: "行情快照/基金净值"
    }),
    event({
      type: "基金公告",
      importance: "高",
      time: slot(0, 17, 30),
      title: "基金公司公告集中披露",
      rows: dividendRows,
      detail: "关注分红、除权、份额折算、停复牌、申赎限制、基金合同变更和上市交易公告。",
      impact: "除息处理、申赎状态、停复牌提示和上市交易安排。",
      source: "基金公司公告"
    }),
    event({
      type: "发行上市",
      importance: "中",
      time: slot(1, 9, 0),
      title: "新发ETF发行、募集和上市公告",
      rows: themeRows.length ? themeRows : activeRows(4),
      detail: "关注新产品发行起止日、认购费率、上市交易日、跟踪指数和基金管理人。",
      impact: "机器人、芯片、人工智能、通信等主题ETF关注度可能提升。",
      source: "交易所/基金公司公告"
    }),
    event({
      type: "跨境假期",
      importance: "中",
      time: slot(1, 9, 20),
      title: "跨境ETF海外假期和交易时段检查",
      rows: crossWatchRows,
      detail: "核对美股、港股、日股等海外市场假期、提前休市和汇率交易时段。",
      impact: "跨境ETF净值更新节奏、申赎安排和盘中溢价提示。",
      source: "交易所日历/海外市场日历"
    }),
    event({
      type: "分红除权",
      importance: "中",
      time: slot(2, 9, 0),
      title: "ETF分红、除权和权益登记日预告",
      rows: dividendRows,
      detail: "提前关注权益登记日、除息日、现金红利发放日和分红比例。",
      impact: "除权价格展示、收益率口径和用户持仓提醒。",
      source: "基金公司公告"
    }),
    event({
      type: "指数调仓",
      importance: "中",
      time: rebalanceDay,
      title: "指数样本和权重调整预告",
      rows: [broad, ...themeRows].slice(0, 5),
      detail: "关注沪深300、中证500、科创、创业板及行业主题指数的样本股和权重变化公告。",
      impact: "跟踪ETF调仓预期、成分券关注度和主题热度。",
      source: "指数公司公告"
    }),
    event({
      type: "基金公告",
      importance: "中",
      time: slot(3, 16, 30),
      title: "ETF份额变化和规模榜更新",
      rows: [topRows(etfRows, "assetValue", 1)[0], active, cross].filter(Boolean),
      detail: "更新ETF份额、规模、成交额和同类排名，识别资金持续流入或流出的品种。",
      impact: "ETF规模榜、成交榜和资金流向判断。",
      source: "基金份额/行情快照"
    }),
    event({
      type: "指数调仓",
      importance: "高",
      time: atTime(monthEnd, 15, 30),
      title: "月末ETF规模、份额和指数跟踪数据更新",
      rows: [broad, bond, gold, cross],
      detail: "月末复核ETF规模变化、份额变化、跟踪误差、分红除权和指数调整安排。",
      impact: "月度榜单、组合复盘和ETF筛选条件。",
      source: "基金月度数据/指数公告"
    })
  ];
  return events.sort((a, b) => a.time.localeCompare(b.time));
}

function buildSecurityPeers(target) {
  if (!target) return [];
  const region = marketRegion(target);
  const sameIndex = etfRows.filter((row) => row.code !== target.code && row.index === target.index);
  const sameTheme = etfRows.filter((row) => row.code !== target.code && (row.type === target.type || marketRegion(row) === region));
  return [...sameIndex, ...sameTheme]
    .filter((row, index, arr) => arr.findIndex((item) => item.code === row.code) === index)
    .sort((a, b) => Number(b.assetValue) - Number(a.assetValue))
    .slice(0, 6);
}

function renderSceneContent(key) {
  if (key === "flash") {
    const cards = buildFlashItemsFromRows(etfRows).slice(0, 50).map((item) => ({
      time: item.time,
      title: item.title,
      desc: item.body,
      related: item.related || findRelatedCodes(item.title, item.body),
      categories: item.tags,
      source: item.source || dataSnapshot?.sourceName || "行情快照"
    }));
    const filters = ["全部", "事实", "公告", "交易提醒", "发行上市", "分红除权", "指数调仓", "QDII额度", "净值披露", "行情", "跨境", "风险"];
    return `
      <div class="scene-toolbar">
        <strong><b data-flash-visible-count>${cards.length}</b> 条</strong>
        <em>${sourceTimeText()}</em>
      </div>
      <div class="flash-category-bar" aria-label="ETF快讯分类">
        ${filters.map((filter, index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-scene-flash-filter="${filter}">${filter}</button>`).join("")}
      </div>
      <div class="scene-feed">
        ${cards.map((item) => renderFlashSceneCard(item.time, item.title, item.desc, item.related, item.categories, item.source)).join("")}
      </div>
    `;
  }

  if (key === "radar") {
    const summary = radarSummary();
    const risk = riskRows(1)[0];
    const active = activeRows(1)[0];
    const gain = gainRows(1)[0];
    const loss = lossRows(1)[0];
    const groups = summary.groups.slice(0, 7);
    const maxGroupTurnover = Math.max(...groups.map((group) => group.turnover), 1);
    const heatRows = [...riskRows(4), ...activeRows(4), ...gainRows(3), ...lossRows(3)]
      .filter((row, index, arr) => arr.findIndex((item) => item.code === row.code) === index)
      .slice(0, 10);
    return `
      <div class="radar-kpis">
        <div><span>样本</span><strong>${summary.total} 只</strong><small>覆盖 ${summary.groups.length} 类 ETF</small></div>
        <div><span>总规模</span><strong>${formatYi(summary.totalAsset)}</strong><small>按基金规模汇总</small></div>
        <div><span>今日成交</span><strong>${formatYi(summary.totalTurnover)}</strong><small>${summary.active.length} 只成交额超过 10 亿元</small></div>
        <div><span>市场温度</span><strong>${summary.up} 涨 / ${summary.down} 跌</strong><small>${summary.flat} 只持平</small></div>
      </div>
      <div class="scene-metrics radar-leaders">
        <button type="button" data-security-code="${risk?.code || ""}"><span>溢价最高</span><strong>${risk ? risk.name : "--"}</strong><small>${risk ? `${risk.code} · ${Number(risk.premium).toFixed(2)}%` : "--"}</small></button>
        <button type="button" data-security-code="${active?.code || ""}"><span>成交最高</span><strong>${active ? active.name : "--"}</strong><small>${active ? `${active.code} · ${active.turnover}` : "--"}</small></button>
        <button type="button" data-security-code="${gain?.code || ""}"><span>涨幅最高</span><strong>${gain ? gain.name : "--"}</strong><small>${gain ? `${gain.code} · ${formatChange(Number(gain.change))}` : "--"}</small></button>
        <button type="button" data-security-code="${loss?.code || ""}"><span>跌幅最大</span><strong>${loss ? loss.name : "--"}</strong><small>${loss ? `${loss.code} · ${formatChange(Number(loss.change))}` : "--"}</small></button>
      </div>
      <div class="radar-grid">
        <section class="radar-panel radar-breadth">
          <div class="radar-panel-head">
            <span>涨跌分布</span>
            <strong>${sourceTimeText()}</strong>
          </div>
          <div class="breadth-bars">
            <div><span>上涨</span><i style="width:${((summary.up / Math.max(summary.total, 1)) * 100).toFixed(1)}%"></i><b>${summary.up}</b></div>
            <div><span>下跌</span><i class="down-bar" style="width:${((summary.down / Math.max(summary.total, 1)) * 100).toFixed(1)}%"></i><b>${summary.down}</b></div>
            <div><span>持平</span><i class="flat-bar" style="width:${((summary.flat / Math.max(summary.total, 1)) * 100).toFixed(1)}%"></i><b>${summary.flat}</b></div>
          </div>
          <div class="radar-alert-strip">
            <span>高溢价 ${summary.highPremium.length}</span>
            <span>平均溢价 ${summary.avgPremium.toFixed(2)}%</span>
            <span>成交活跃 ${summary.active.length}</span>
          </div>
        </section>
        <section class="radar-panel radar-types">
          <div class="radar-panel-head">
            <span>类型成交</span>
            <strong>${groups.length} 类</strong>
          </div>
          ${groups.map((group) => `
            <div class="type-bar">
              <span>${group.type}</span>
              <i style="width:${Math.max(6, (group.turnover / maxGroupTurnover) * 100).toFixed(1)}%"></i>
              <strong>${formatYi(group.turnover)}</strong>
              <em class="${clsForChange(group.avgChange)}">${formatChange(group.avgChange)}</em>
            </div>
          `).join("")}
        </section>
      </div>
      <div class="radar-columns">
        <section class="radar-panel">
          <div class="radar-panel-head">
            <span>风险队列</span>
            <strong>${summary.highPremium.length} 只高溢价</strong>
          </div>
          ${riskRows(6).map((row) => `
            <button class="radar-row" type="button" data-security-code="${row.code}">
              <span>${row.code}</span>
              <strong>${row.name}</strong>
              <em>${Number(row.premium).toFixed(2)}%</em>
              <b>${premiumStatus(row)}</b>
            </button>
          `).join("")}
        </section>
        <section class="radar-panel">
          <div class="radar-panel-head">
            <span>成交活跃</span>
            <strong>${formatYi(summary.totalTurnover)}</strong>
          </div>
          ${activeRows(6).map((row) => `
            <button class="radar-row" type="button" data-security-code="${row.code}">
              <span>${row.code}</span>
              <strong>${row.name}</strong>
              <em>${row.turnover}</em>
              <b class="${clsForChange(Number(row.change))}">${formatChange(Number(row.change))}</b>
            </button>
          `).join("")}
        </section>
      </div>
      <section class="radar-panel">
        <div class="radar-panel-head">
          <span>市场异动</span>
          <strong>${heatRows.length} 条</strong>
        </div>
        <div class="radar-heat-list">
          ${heatRows.map((row) => `
            <button type="button" data-security-code="${row.code}">
              <span>${row.type}</span>
              <strong>${row.name}</strong>
              <em class="${clsForChange(Number(row.change))}">${formatChange(Number(row.change))}</em>
              <b>成交 ${row.turnover}</b>
              <small>溢价 ${Number(row.premium).toFixed(2)}%</small>
            </button>
          `).join("")}
        </div>
      </section>
    `;
  }

  if (key === "risk") {
    const marketOptions = ["全部", "美股", "港股", "亚太", "其他"];
    const premiumRows = safeRows(etfRows)
      .filter((row) => riskSettings.market === "全部" || marketRegion(row) === riskSettings.market)
      .map((row) => ({ row, signal: premiumSignal(row) }))
      .filter((item) => item.signal.rank >= 2)
      .sort((a, b) => b.signal.rank - a.signal.rank || Number(b.row.premium) - Number(a.row.premium))
      .slice(0, 12);
    const p1Rows = premiumRows.filter((item) => item.signal.rank >= 3);
    const p2Rows = premiumRows.filter((item) => item.signal.rank === 2);
    const leadItem = premiumRows[0];
    const lead = leadItem?.row;
    return `
      ${renderSettingsPanel("溢价阈值", `
        <div class="settings-grid">
          ${renderStepper("risk", "p1", "P1 手动阈值", riskSettings.p1, "%", 1, 3, 30)}
          ${renderStepper("risk", "p2", "P2 手动阈值", riskSettings.p2, "%", 1, 1, Math.max(riskSettings.p1 - 1, 1))}
        </div>
        ${renderSegment("risk", "market", "市场范围", marketOptions, riskSettings.market)}
        <div class="settings-toggle-row">
          ${renderToggle("risk", "useType", "按 ETF 类型自动阈值", riskSettings.useType)}
        </div>
      `)}
      ${renderToolRuleCard("溢价预警口径", [
        "公式：估算溢价率 = 最新价 / IOPV 或净值 - 1",
        "跨境ETF：3%关注 / 5%预警 / 8%高风险",
        "权益/商品ETF：1%关注 / 2%预警 / 3%高风险",
        "债券/货币ETF：0.3%关注 / 0.8%预警 / 1.5%高风险",
        "动作：提醒、同类替代、跨境联动和自选盯盘"
      ])}
      <div class="scene-metrics">
        <div><span>最高溢价</span><strong>${lead ? `${Number(lead.premium).toFixed(2)}%` : "--"}</strong><small>${lead?.name || "--"}</small></div>
        <div><span>P1 / P2</span><strong>${p1Rows.length} / ${p2Rows.length}</strong><small>${riskSettings.useType ? "按类型自动阈值" : `P1 ≥${riskSettings.p1}%，P2 ≥${riskSettings.p2}%`}</small></div>
        <div><span>替代池</span><strong>${premiumRows.reduce((sum, item) => sum + sameThemeAlternatives(item.row).length, 0)} 个</strong><small>同类低溢价候选</small></div>
      </div>
      ${lead ? `
        <section class="pro-hero-card">
          <div>
            <span>${leadItem.signal.label} · ${marketRegion(lead)}</span>
            <strong>${lead.name}</strong>
            <p>${leadItem.signal.reason} ${leadItem.signal.next}</p>
          </div>
          <dl>
            <div><dt>最新价</dt><dd>${lead.price}</dd></div>
            <div><dt>净值</dt><dd>${Number(lead.nav || 0).toFixed(4)}</dd></div>
            <div><dt>IOPV</dt><dd>${Number(lead.iopv || 0).toFixed(4)}</dd></div>
            <div><dt>标准</dt><dd>${leadItem.signal.thresholdText}</dd></div>
          </dl>
          <button type="button" data-security-code="${lead.code}">查看个券</button>
        </section>
      ` : ""}
      <div class="risk-board">
        ${premiumRows.length ? premiumRows.map(({ row, signal }) => {
          const peers = sameThemeAlternatives(row);
          const decision = linkageDecisionFor(row);
          const profile = fundProfile(row);
          return `
            <article class="${signal.className}">
              <div>
                <span>${signal.label}</span>
                <b>${marketRegion(row)}</b>
              </div>
              <strong>${row.name}</strong>
              <p>${row.code} · 最新价 ${row.price} · 溢价 ${Number(row.premium).toFixed(2)}% · 成交 ${row.turnover}</p>
              <small>净值 ${Number(row.nav || 0).toFixed(4)} · IOPV ${Number(row.iopv || 0).toFixed(4)} · ${profile.cross.status} · ${profile.cross.quota}</small>
              <small>流动性 ${profile.liquidityScore} · 费率 ${formatFee(profile.expense)} · 跟踪误差 ${formatFee(profile.trackingError)}</small>
              <small class="signal-standard">${signal.thresholdText}</small>
              <em>${signal.reason} ${signal.next}</em>
              ${renderEtfLinks(peers)}
              <div class="card-actions">
                <button type="button" data-security-code="${row.code}">查看个券</button>
                <button type="button" data-workbench-command="溢价提醒" data-done-label="已提醒">设提醒</button>
                <button type="button" data-feature-key="arbitrage">看联动</button>
              </div>
            </article>
          `;
        }).join("") : renderEmptyState("当前阈值下暂无命中", "降低 P2 阈值或切换市场范围后再看。")}
      </div>
    `;
  }

  if (key === "ranking") return renderRankingScene();
  if (key === "calendar") return renderCalendarScene();
  if (key === "compare") return renderCompareScene();
  if (key === "global") return renderGlobalScene();
  if (key === "block") return renderBlockScene();
  if (key === "flow") return renderFlowScene();
  if (key === "arbitrage") return renderArbitrageScene();
  if (key === "institution") return renderWatchlistScene();
  if (key === "delivery") return renderScreenerScene();
  if (key === "brief") return renderBriefScene();

  if (key === "security") {
    const query = securitySearchQuery.trim().toLowerCase();
    const allTypes = etfTypeOptions();
    if (!allTypes.includes(securityTypeFilter)) securityTypeFilter = "全部";
    const universe = etfRows
      .filter((row) => securityTypeFilter === "全部" || row.type === securityTypeFilter)
      .filter((row) => {
        if (!query) return true;
        return [row.code, row.name, row.index, row.type, marketRegion(row)].some((value) => String(value || "").toLowerCase().includes(query));
      })
      .sort((a, b) => {
        const selectedBiasA = a.code === selectedSecurityCode ? 1 : 0;
        const selectedBiasB = b.code === selectedSecurityCode ? 1 : 0;
        return selectedBiasB - selectedBiasA || Number(b.turnoverValue) - Number(a.turnoverValue) || Math.abs(Number(b.premium)) - Math.abs(Number(a.premium));
      });
    const target = universe.find((row) => row.code === selectedSecurityCode) || universe[0] || null;
    const peers = target ? buildSecurityPeers(target) : [];
    const visibleRows = universe;
    return `
      <section class="security-search-panel">
        <div class="compare-section-head">
          <span>ETF池搜索</span>
          <strong>${universe.length} / ${etfRows.length} 只</strong>
        </div>
        <div class="security-search-box">
          <input type="search" value="${escapeAttr(securitySearchQuery)}" data-security-search-input placeholder="输入代码、名称或跟踪指数" />
          <button type="button" data-security-search-submit>搜索</button>
          ${securitySearchQuery ? `<button type="button" data-security-search-clear>清空</button>` : ""}
        </div>
        <div class="security-type-tabs" aria-label="ETF类型筛选">
          ${allTypes.map((type) => `<button class="${type === securityTypeFilter ? "active" : ""}" type="button" data-security-type="${type}">${type}</button>`).join("")}
        </div>
      </section>
      <section class="security-universe-panel">
        <div class="compare-section-head">
          <span>${query || securityTypeFilter !== "全部" ? "匹配结果" : "ETF池列表"}</span>
          <strong>${visibleRows.length}</strong>
        </div>
        <div class="security-universe-list">
          ${visibleRows.length ? visibleRows.map((row) => `
            <button class="${row.code === target.code ? "active" : ""}" type="button" data-security-select="${row.code}">
              <span class="security-universe-main"><b>${row.code}</b><strong>${row.name}</strong></span>
              <em class="security-universe-type">${row.type} · ${row.index}</em>
              <span class="security-universe-stats">
                <i class="${clsForChange(Number(row.change))}"><b>涨跌幅</b>${formatChange(Number(row.change))}</i>
                <small><b>成交额</b>${row.turnover}</small>
                <small><b>溢价率</b>${Number(row.premium).toFixed(2)}%</small>
              </span>
            </button>
          `).join("") : renderEmptyState("没有匹配的 ETF", "换一个代码、名称、指数或类型再搜索。")}
        </div>
      </section>
      ${target ? (() => {
        const profile = fundProfile(target);
        const premiumRange = profile.premiumHistory;
        const topHoldingWeight = profile.holdings.slice(0, 5).reduce((sum, item) => sum + item.weight, 0);
        return `
      <section class="security-detail-card">
        <div class="security-hero-row">
          <div>
            <span>${target.code} · ${profile.type} · ${profile.index}</span>
            <h4>${target.name}</h4>
            <p>${profile.issuer} · ${profile.liquidityGrade} · ${premiumStatus(target)}</p>
          </div>
          <strong class="${clsForChange(Number(target.change))}">${formatChange(Number(target.change))}</strong>
        </div>
        <div class="security-metrics">
          <div><small>最新价</small><strong>${target.price}</strong></div>
          <div><small>规模</small><strong>${target.asset}</strong></div>
          <div><small>成交额</small><strong>${target.turnover}</strong></div>
          <div><small>净值 / IOPV</small><strong>${Number(target.nav || 0).toFixed(4)} / ${Number(target.iopv || 0).toFixed(4)}</strong></div>
          <div><small>溢价率</small><strong>${Number(target.premium).toFixed(2)}%</strong></div>
          <div><small>流动性评分</small><strong>${profile.liquidityScore}</strong></div>
        </div>
      </section>
      <section class="security-info-grid">
        <article>
          <span>产品档案</span>
          <strong>${profile.issuer}</strong>
          <p>跟踪 ${profile.index}，总费率 ${formatFee(profile.expense)}，管理费 ${formatFee(profile.managementFee)}，托管费 ${formatFee(profile.custodyFee)}。</p>
        </article>
        <article>
          <span>跟踪质量</span>
          <strong>${formatFee(profile.trackingError)}</strong>
          <p>结合类型、溢价和成交强度生成跟踪误差观察值；成交/规模 ${turnoverIntensityText(target)}。</p>
        </article>
        <article>
          <span>份额变化</span>
          <strong>${profile.shareChange.text}</strong>
          <p>近5日 ${profile.shareChange.fiveDay >= 0 ? "+" : ""}${profile.shareChange.fiveDay.toFixed(2)}亿份，成交份额 ${target.volume}。</p>
        </article>
        <article>
          <span>公告重点</span>
          <strong>${profile.cross.status}</strong>
          <p>${profile.announcement}</p>
        </article>
      </section>
      <section class="security-section-card">
        <div class="compare-section-head">
          <span>成分股 / 持仓穿透</span>
          <strong>前5合计 ${topHoldingWeight.toFixed(1)}%</strong>
        </div>
        <div class="holding-list">
          ${profile.holdings.slice(0, 6).map((holding) => `
            <div>
              <span>${holding.name}</span>
              <i><b style="width:${Math.min(100, holding.weight * 4).toFixed(1)}%"></b></i>
              <strong>${holding.weight.toFixed(1)}%</strong>
            </div>
          `).join("")}
        </div>
      </section>
      <section class="security-section-card">
        <div class="compare-section-head">
          <span>历史溢价区间</span>
          <strong>${premiumRange.low.toFixed(2)}% - ${premiumRange.high.toFixed(2)}%</strong>
        </div>
        <div class="premium-range">
          <span>低 ${premiumRange.low.toFixed(2)}%</span>
          <i><b style="left:${clamp(((premiumRange.current - premiumRange.low) / Math.max(premiumRange.high - premiumRange.low, 0.1)) * 100, 0, 100).toFixed(1)}%"></b></i>
          <span>高 ${premiumRange.high.toFixed(2)}%</span>
        </div>
        <p>${Number(target.premium) >= 8 ? "当前处在高溢价区间，建议同时查看跨境联动、申赎状态和替代 ETF。" : "当前溢价处于常规观察区间，可重点比较成交额、费率和持仓重合度。"}</p>
      </section>
      <section class="security-section-card">
        <div class="compare-section-head">
          <span>同类ETF横向比较</span>
          <strong>${peers.length} 只</strong>
        </div>
        <div class="compare-board security-peer-board">
          <div class="compare-header">
            <span>同类ETF</span><span>涨跌幅</span><span>规模</span><span>费率</span><span>跟踪误差</span><span>重合度</span>
          </div>
          ${peers.map((row) => {
            const peerProfile = fundProfile(row);
            return `
            <button class="compare-row" type="button" data-security-code="${row.code}">
              <span><b>${row.code}</b><strong>${row.name}</strong></span>
              <em data-label="涨跌幅" class="${clsForChange(Number(row.change))}">${formatChange(Number(row.change))}</em>
              <em data-label="规模">${row.asset}</em>
              <em data-label="费率">${formatFee(peerProfile.expense)}</em>
              <em data-label="跟踪误差">${formatFee(peerProfile.trackingError)}</em>
              <em data-label="重合度">${holdingOverlap(row, target).toFixed(0)}%</em>
            </button>
          `;
          }).join("") || renderEmptyState("暂无同类 ETF", "可以切换类型或搜索指数名称查看其他样本。")}
        </div>
      </section>
      <section class="security-section-card">
        <div class="compare-section-head">
          <span>分红与公告</span>
          <strong>${profile.dividend}</strong>
        </div>
        <div class="security-announcement-list">
          <div><b>申赎状态</b><span>${profile.cross.status}</span></div>
          <div><b>QDII额度</b><span>${profile.cross.quota}</span></div>
          <div><b>公告关注</b><span>${profile.announcement}</span></div>
        </div>
      </section>
        `;
      })() : ""}
    `;
  }

  return `
    <div class="todo-explain-card">
      <strong>ETF工具</strong>
      <p>请选择上方功能入口，查看对应的 ETF 数据、预警和可操作列表。</p>
    </div>
  `;
}

function renderRankingScene() {
  const boards = [
    ["规模榜", topRows(etfRows, "assetValue", 6), (row) => row.asset],
    ["成交榜", activeRows(6), (row) => row.turnover],
    ["涨幅榜", gainRows(6), (row) => formatChange(Number(row.change))],
    ["溢价榜", riskRows(6), (row) => `${Number(row.premium).toFixed(2)}%`]
  ];
  return `
    <div class="scene-toolbar"><em>${sourceTimeText()}</em></div>
    <div class="ranking-grid">
      ${boards
        .map(
          ([title, rows, valueFn]) => `
          <section>
            <h4>${title}</h4>
            ${rows
              .map(
                (row, index) => `
                <button class="ranking-row" type="button" data-security-code="${row.code}">
                  <span>${index + 1}</span>
                  <strong>${row.name}</strong>
                  <em>${valueFn(row)}</em>
                </button>
              `
              )
              .join("")}
          </section>
        `
        )
        .join("")}
    </div>
  `;
}

function renderCalendarScene() {
  const events = buildCalendarEvents();
  const filters = ["全部", "重要", "交易提醒", "发行上市", "分红除权", "指数调仓", "跨境假期", "QDII额度", "净值披露", "基金公告"];
  if (!filters.includes(calendarFilter)) calendarFilter = "全部";
  const visible = calendarFilter === "全部" ? events : calendarFilter === "重要" ? events.filter((event) => event.importance === "高") : events.filter((event) => event.type === calendarFilter);
  const highCount = events.filter((event) => event.importance === "高").length;
  const nextEvent = events[0];
  const dayGroups = visible.reduce((groups, event) => {
    const day = event.time.slice(0, 10);
    const group = groups.find((item) => item.day === day);
    if (group) {
      group.items.push(event);
    } else {
      groups.push({ day, items: [event] });
    }
    return groups;
  }, []);
  return `
    <div class="scene-metrics">
      <div><span>未来预告</span><strong>${events.length} 项</strong><small>ETF 专项事件</small></div>
      <div><span>高重要性</span><strong>${highCount} 项</strong><small>${events.find((event) => event.importance === "高")?.time || "--"}</small></div>
      <div><span>下一项</span><strong>${nextEvent?.type || "--"}</strong><small>${nextEvent ? `${calendarClock(nextEvent.time)} ${nextEvent.title}` : "--"}</small></div>
    </div>
    <div class="module-tabs" aria-label="日历事件类型">
      ${filters.map((filter) => `<button class="${filter === calendarFilter ? "active" : ""}" type="button" data-calendar-filter="${filter}">${filter}</button>`).join("")}
    </div>
    <div class="calendar-list calendar-agenda">
      ${dayGroups
        .map((group) => `
          <section class="calendar-day-group">
            <div class="calendar-day-head">
              <strong>${calendarDayLabel(group.day)}</strong>
              <span>${group.items.length}项</span>
            </div>
            ${group.items
              .map(
                (event) => `
                <article data-calendar-type="${event.type}">
                  <time>
                    <strong>${calendarClock(event.time)}</strong>
                    <span class="importance ${event.importance === "高" ? "high" : event.importance === "中" ? "medium" : "low"}">${event.importance}</span>
                  </time>
                  <div>
                    <span>${event.type}</span>
                    <strong>${event.title}</strong>
                    <p>${event.detail}</p>
                    ${event.rows.length ? renderEtfLinks(event.rows) : ""}
                    <small><b>影响</b>${event.impact}</small>
                    <small><b>来源</b>${event.source}</small>
                  </div>
                  <button type="button" data-workbench-command="日历提醒" data-done-label="已提醒">提醒</button>
                </article>
              `
              )
              .join("")}
          </section>
        `)
        .join("")}
    </div>
  `;
}

function renderCompareScene() {
  const groups = compareGroups();
  const activeGroup = groups.find((group) => group.key === compareGroup) || groups[0];
  const rows = activeGroup.rows.slice(0, 12);
  normalizeCompareState(activeGroup.rows);
  const base = activeGroup.rows.find((row) => row.code === compareBaseCode) || activeGroup.rows[0];
  const selected = [base, ...compareSelectedCodes.map((code) => activeGroup.rows.find((row) => row.code === code)).filter(Boolean)].filter(Boolean);
  const maxAsset = activeGroup.rows[0];
  const lowestPremium = [...activeGroup.rows].sort((a, b) => Number(a.premium) - Number(b.premium))[0];
  const mostActive = [...activeGroup.rows].sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0];
  const maxSelectedAsset = Math.max(...selected.map((row) => Number(row.assetValue)), 1);
  const maxSelectedTurnover = Math.max(...selected.map((row) => Number(row.turnoverValue)), 1);
  const compareMetrics = [
    { label: "跟踪指数", value: (row) => fundProfile(row).index },
    { label: "基金公司", value: (row) => fundProfile(row).issuer },
    { label: "涨跌幅", value: (row) => formatChange(Number(row.change)), className: (row) => clsForChange(Number(row.change)) },
    { label: "规模", value: (row) => row.asset },
    { label: "成交额", value: (row) => row.turnover },
    { label: "溢价率", value: (row) => `${Number(row.premium).toFixed(2)}%`, className: (row) => Number(row.premium) >= 5 ? "up" : Number(row.premium) < 0 ? "down" : "" },
    { label: "净值/IOPV", value: (row) => `${Number(row.nav || 0).toFixed(4)} / ${Number(row.iopv || 0).toFixed(4)}` },
    { label: "总费率", value: (row) => formatFee(fundProfile(row).expense) },
    { label: "跟踪误差", value: (row) => formatFee(fundProfile(row).trackingError) },
    { label: "持仓重合度", value: (row) => `${holdingOverlap(row, base).toFixed(0)}%` },
    { label: "流动性评分", value: (row) => `${fundProfile(row).liquidityScore} · ${fundProfile(row).liquidityGrade}` },
    { label: "份额变化", value: (row) => fundProfile(row).shareChange.text }
  ];
  return `
    <div class="module-tabs" aria-label="ETF对比品类">
      ${groups.map((group) => `<button class="${group.key === activeGroup.key ? "active" : ""}" type="button" data-compare-group="${group.key}">${group.label}<span>${group.rows.length}</span></button>`).join("")}
    </div>
    <div class="scene-metrics">
      <div><span>基准</span><strong>${base?.name || "--"}</strong><small>${base ? `${base.code} · ${base.asset}` : "--"}</small></div>
      <div><span>对比对象</span><strong>${Math.max(selected.length - 1, 0)} 只</strong><small>${selected.slice(1).map((row) => row.code).join(" / ") || "--"}</small></div>
      <div><span>同类样本</span><strong>${activeGroup.rows.length} 只</strong><small>最高成交：${mostActive?.name || "--"}</small></div>
    </div>
    <section class="compare-builder-panel">
      <div class="compare-section-head">
        <span>选择对比</span>
        <strong>${activeGroup.label} · ${selected.length} 只已选</strong>
      </div>
      <div class="compare-chip-row">
        ${selected.map((row, index) => `
          <span class="${index === 0 ? "is-base" : ""}">
            ${index === 0 ? "基准" : "对比"} · ${row.code}
            ${index > 0 ? `<button type="button" data-compare-remove="${row.code}">移除</button>` : ""}
          </span>
        `).join("")}
      </div>
      <div class="compare-candidate-strip" aria-label="同类标的池">
        ${rows.map((row) => {
          const isBase = row.code === base?.code;
          const isSelected = compareSelectedCodes.includes(row.code);
          return `
            <article class="${isBase ? "is-base" : isSelected ? "is-selected" : ""}">
              <div>
                <b>${row.code}</b>
                <strong>${row.name}</strong>
                <small>${formatChange(Number(row.change))} · 成交 ${row.turnover} · 溢价 ${Number(row.premium).toFixed(2)}%</small>
              </div>
              <div>
                <button type="button" data-compare-base="${row.code}" ${isBase ? "disabled" : ""}>${isBase ? "基准" : "设为基准"}</button>
                <button type="button" data-compare-toggle="${row.code}" ${isBase ? "disabled" : ""}>${isBase ? "已选" : isSelected ? "移除" : "加入对比"}</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
    <section class="compare-result-panel compare-result-full">
      <div class="compare-section-head">
        <span>详细对比</span>
        <strong>以 ${base?.code || "--"} 为基准</strong>
      </div>
      <div class="compare-selected-cards">
        ${selected.map((row, index) => {
          const profile = fundProfile(row);
          return `
            <button class="${index === 0 ? "is-base" : ""}" type="button" data-security-code="${row.code}">
              <span>${index === 0 ? "基准" : "对比"}</span>
              <strong>${row.code} ${row.name}</strong>
              <em>${profile.issuer} · ${profile.index}</em>
              <small>费率 ${formatFee(profile.expense)} · 跟踪误差 ${formatFee(profile.trackingError)} · 流动性 ${profile.liquidityScore}</small>
            </button>
          `;
        }).join("")}
      </div>
      <div class="compare-matrix-table" aria-label="ETF指标矩阵" style="--compare-cols:${selected.length}">
        <div class="compare-matrix-head">
          <span>指标</span>
          ${selected.map((row, index) => `<button type="button" class="${index === 0 ? "is-base" : ""}" data-security-code="${row.code}">${row.code}</button>`).join("")}
        </div>
        ${compareMetrics.map((metric) => `
          <div class="compare-matrix-row">
            <span>${metric.label}</span>
            ${selected.map((row) => `<em class="${metric.className ? metric.className(row) : ""}">${metric.value(row)}</em>`).join("")}
          </div>
        `).join("")}
      </div>
    </section>
    <section class="compare-insight-panel">
      <div class="compare-section-head">
        <span>同类结论</span>
        <strong>${activeGroup.rows.length} 只样本</strong>
      </div>
      <div class="compare-insight-grid">
        <button type="button" data-security-code="${maxAsset?.code || ""}">
          <span>规模最大</span><strong>${maxAsset?.name || "--"}</strong><em>${maxAsset?.asset || "--"}</em>
        </button>
        <button type="button" data-security-code="${mostActive?.code || ""}">
          <span>成交最高</span><strong>${mostActive?.name || "--"}</strong><em>${mostActive?.turnover || "--"}</em>
        </button>
        <button type="button" data-security-code="${lowestPremium?.code || ""}">
          <span>溢价最低</span><strong>${lowestPremium?.name || "--"}</strong><em>${lowestPremium ? Number(lowestPremium.premium).toFixed(2) : "--"}%</em>
        </button>
      </div>
    </section>
  `;
}

function renderGlobalScene() {
  const filters = ["全部", "美股", "港股", "亚太", "高溢价"];
  const allRows = etfRows.filter((row) => row.type === "跨境").sort((a, b) => Number(b.premium) - Number(a.premium));
  const rows = (globalFilter === "全部"
    ? allRows
    : globalFilter === "高溢价"
      ? allRows.filter((row) => Number(row.premium) >= 5)
      : allRows.filter((row) => marketRegion(row) === globalFilter)
  ).slice(0, 12);
  const highPremium = allRows.filter((row) => Number(row.premium) >= 8);
  const topTurnover = [...allRows].sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0];
  return `
    <div class="scene-metrics">
      <div><span>跨境样本</span><strong>${allRows.length} 只</strong><small>${sourceTimeText()}</small></div>
      <div><span>高溢价</span><strong>${highPremium.length} 只</strong><small>${highPremium[0]?.name || "--"}</small></div>
      <div><span>最高成交</span><strong>${topTurnover?.turnover || "--"}</strong><small>${topTurnover?.name || "--"}</small></div>
    </div>
    <div class="module-tabs" aria-label="跨境ETF筛选">
      ${filters.map((filter) => `<button class="${filter === globalFilter ? "active" : ""}" type="button" data-global-filter="${filter}">${filter}</button>`).join("")}
    </div>
    <div class="global-grid">
      ${rows.map((row) => `
        <article>
          <div>
            <span>${marketRegion(row)}</span>
            <b>${premiumStatus(row)}</b>
          </div>
          <strong>${row.name}</strong>
          <p>${row.code} · ${row.index}</p>
          <dl>
            <div><dt>涨跌幅</dt><dd class="${clsForChange(Number(row.change))}">${formatChange(Number(row.change))}</dd></div>
            <div><dt>溢价率</dt><dd>${Number(row.premium).toFixed(2)}%</dd></div>
            <div><dt>净值/IOPV</dt><dd>${Number(row.nav || 0).toFixed(4)} / ${Number(row.iopv || 0).toFixed(4)}</dd></div>
            <div><dt>成交额</dt><dd>${row.turnover}</dd></div>
          </dl>
          <button type="button" data-security-code="${row.code}">查看个券</button>
        </article>
      `).join("")}
    </div>
  `;
}

function renderBlockScene() {
  const typeOptions = etfTypeOptions();
  const scopeRows = safeRows(etfRows).filter((row) => blockSettings.type === "全部" || row.type === blockSettings.type);
  const byTurnover = scopeRows
    .filter((row) => Number(row.turnoverValue) >= blockSettings.minTurnover)
    .sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))
    .slice(0, 10);
  const byIntensity = scopeRows
    .filter((row) => turnoverIntensity(row) * 100 >= blockSettings.minIntensity)
    .sort((a, b) => turnoverIntensity(b) - turnoverIntensity(a))
    .slice(0, 10);
  const rows = [...byTurnover, ...byIntensity]
    .filter((row, index, arr) => arr.findIndex((item) => item.code === row.code) === index)
    .sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue) || turnoverIntensity(b) - turnoverIntensity(a))
    .slice(0, 12);
  const lead = byTurnover[0];
  const highestRatio = byIntensity[0];
  return `
    ${renderSettingsPanel("成交条件", `
      <div class="settings-grid">
        ${renderStepper("block", "minTurnover", "成交额", blockSettings.minTurnover, "亿", 5, 0, 300)}
        ${renderStepper("block", "minIntensity", "成交/规模", blockSettings.minIntensity, "%", 1, 0, 100)}
      </div>
      ${renderSegment("block", "type", "ETF 类型", typeOptions, blockSettings.type)}
    `)}
    ${renderToolRuleCard("大额成交口径", [
      "成交额：二级市场成交金额，不等同于申购资金流入",
      "成交份额：当日交易份额，辅助判断是否只是价格波动",
      "成交/规模：成交额除以基金规模，用于识别小规模 ETF 高换手",
      "触发动作：成交复核、同类比较、加入自选提醒"
    ])}
    <div class="scene-metrics">
      <div><span>成交最高</span><strong>${lead?.turnover || "--"}</strong><small>${lead?.name || "--"}</small></div>
      <div><span>强度最高</span><strong>${highestRatio ? turnoverIntensityText(highestRatio) : "--"}</strong><small>${highestRatio?.name || "--"}</small></div>
      <div><span>命中结果</span><strong>${rows.length} 只</strong><small>成交额 + 成交/规模占比</small></div>
    </div>
    <section class="pro-hero-card">
      <div>
        <span>成交扫描</span>
        <strong>${leadLineForRow(lead)}</strong>
        <p>这里不把成交额直接等同于“资金流入”，只展示真实成交额、成交份额和成交/规模占比，用于识别交易活跃度。</p>
      </div>
      <dl>
        <div><dt>样本成交</dt><dd>${formatYi(sumBy(etfRows, "turnoverValue"))}</dd></div>
        <div><dt>成交份额</dt><dd>${lead?.volume || "--"}</dd></div>
        <div><dt>占规模</dt><dd>${lead ? turnoverIntensityText(lead) : "--"}</dd></div>
        <div><dt>状态</dt><dd>${lead ? blockSignal(lead).label : "--"}</dd></div>
      </dl>
      <button type="button" data-security-code="${lead?.code || ""}">查看最高成交</button>
    </section>
    <div class="block-board">
      ${rows.length ? rows.map((row) => {
        const signal = blockSignal(row);
        return `
          <article class="${signal.className}">
            <span>${signal.label}</span>
            <strong>${row.name}</strong>
            <p>${row.code} · 成交额 ${row.turnover} · 成交份额 ${row.volume}</p>
            <div>
              <em>规模 ${row.asset}</em>
              <em>强度 ${turnoverIntensityText(row)}</em>
              <em class="${clsForChange(Number(row.change))}">${formatChange(Number(row.change))}</em>
            </div>
            <small>${signal.reason}</small>
            <small class="signal-standard">${signal.next}</small>
            <div class="card-actions">
              <button type="button" data-security-code="${row.code}">查看个券</button>
              <button type="button" data-feature-key="compare">同类对比</button>
              <button type="button" data-workbench-command="成交提醒" data-done-label="已提醒">设提醒</button>
            </div>
          </article>
        `;
      }).join("") : renderEmptyState("当前条件下暂无大额成交", "降低成交额或成交/规模阈值，或切换 ETF 类型。")}
    </div>
  `;
}

function blockTag(row) {
  const ratio = turnoverIntensity(row);
  if (Number(row.turnoverValue) >= 100 || ratio >= 0.2) return "超级活跃";
  if (Number(row.turnoverValue) >= 30 || ratio >= 0.1) return "大额成交";
  if (ratio >= 0.05) return "放量";
  return "观察";
}

function renderFlowScene() {
  const groups = typeMomentumRows().filter((group) => flowSettings.type === "全部" || group.type === flowSettings.type);
  const hotRows = safeRows(etfRows)
    .filter((row) => flowSettings.type === "全部" || row.type === flowSettings.type)
    .filter((row) => turnoverIntensity(row) * 100 >= flowSettings.minIntensity || Math.abs(parseFlowYi(row.flow)) >= flowSettings.minFlow)
    .sort((a, b) => Math.abs(parseFlowYi(b.flow)) - Math.abs(parseFlowYi(a.flow)) || turnoverIntensity(b) - turnoverIntensity(a) || Number(b.turnoverValue) - Number(a.turnoverValue))
    .slice(0, 12);
  const leader = hotRows[0];
  const maxTurnover = Math.max(...groups.map((group) => group.turnover), 1);
  return `
    ${renderSettingsPanel("资金监控条件", `
      <div class="settings-grid">
        ${renderStepper("flow", "minIntensity", "成交/规模", flowSettings.minIntensity, "%", 1, 0, 100)}
        ${renderStepper("flow", "minFlow", "净流入绝对值", flowSettings.minFlow, "亿", 0.1, 0, 10)}
      </div>
      ${renderSegment("flow", "type", "ETF 类型", etfTypeOptions(), flowSettings.type)}
    `)}
    ${renderToolRuleCard("资金流口径", [
      "净流入/流出：来自份额与资金流快照，不用成交额直接替代",
      "成交/规模：衡量换手强度，识别交易拥挤和套利换手",
      "类型聚合：按宽基、跨境、债券、商品、主题等方向汇总成交热度",
      "动作：加入自选、打开相关 ETF、生成主题资金观察"
    ])}
    <div class="scene-metrics">
      <div><span>成交集中方向</span><strong>${groups[0]?.type || "--"}</strong><small>${formatYi(groups[0]?.turnover || 0)}</small></div>
      <div><span>资金信号</span><strong>${leader ? flowSignal(leader).label : "--"}</strong><small>${leader?.name || "--"}</small></div>
      <div><span>净流阈值</span><strong>${flowSettings.minFlow} 亿</strong><small>结合成交/规模 ${flowSettings.minIntensity}%</small></div>
    </div>
    <div class="flow-grid">
      ${groups.map((group) => `
        <article>
          <span>${group.type}</span>
          <strong>${formatYi(group.turnover)}</strong>
          <p>${group.count} 只 ETF · 均涨跌 ${formatChange(group.avgChange)} · ${group.leader ? flowSignal(group.leader).label : "常规成交"}</p>
          <div><i style="width:${Math.min(100, (group.turnover / maxTurnover) * 100).toFixed(1)}%"></i></div>
          ${group.leader ? `<button type="button" data-security-code="${group.leader.code}">${group.leader.code} · ${group.leader.turnover}</button>` : ""}
        </article>
      `).join("")}
    </div>
    <div class="compare-board compact">
      <div class="compare-header">
        <span>资金监控</span><span>类型</span><span>净流入/流出</span><span>成交/规模</span><span>资金状态</span><span>下一步</span>
      </div>
      ${hotRows.length ? hotRows.map((row) => {
        const signal = flowSignal(row);
        return `
        <button class="compare-row" type="button" data-security-code="${row.code}">
          <span><b>${row.code}</b><strong>${row.name}</strong></span>
          <em data-label="类型">${row.type}</em>
          <em data-label="净流入/流出">${row.flow}</em>
          <em data-label="成交/规模">${turnoverIntensityText(row)}</em>
          <em data-label="资金状态" class="${signal.className}">${signal.label}</em>
          <em data-label="下一步">${signal.next}</em>
        </button>
      `;
      }).join("") : renderEmptyState("当前条件下暂无资金信号", "降低净流入/流出或成交/规模阈值，或切换 ETF 类型。")}
    </div>
  `;
}

function renderArbitrageScene() {
  const regionOptions = ["全部", "美股", "港股", "亚太", "其他"];
  const crossRows = etfRows
    .filter((row) => row.type === "跨境")
    .filter((row) => arbitrageSettings.region === "全部" || marketRegion(row) === arbitrageSettings.region)
    .filter((row) => Math.abs(Number(row.premium)) >= arbitrageSettings.minPremium)
    .filter((row) => !arbitrageSettings.quotaOnly || crossStatusFor(row).quota !== "额度正常")
    .sort((a, b) => Number(b.premium) - Number(a.premium));
  const tasks = crossRows.slice(0, 6).map((row) => ({
    row,
    signal: linkageSignalFor(row),
    decision: linkageDecisionFor(row),
    alternatives: linkageAlternativesFor(row)
  }));
  const p1 = crossRows.filter((row) => premiumSignal(row).rank >= 3);
  const alternativePool = crossRows.filter((row) => Number(row.premium) < 8).slice(0, 6);
  const leadTask = tasks[0];
  const coveredMarkets = [...new Set(crossRows.map(marketRegion).filter((item) => item !== "其他"))].slice(0, 4);
  const quotaTight = crossRows.filter((row) => crossStatusFor(row).quota !== "额度正常");
  return `
    ${renderSettingsPanel("跨境联动条件", `
      <div class="settings-grid">
        ${renderStepper("arbitrage", "minPremium", "溢价绝对值", arbitrageSettings.minPremium, "%", 1, 0, 30)}
      </div>
      ${renderSegment("arbitrage", "region", "海外市场", regionOptions, arbitrageSettings.region)}
      <div class="settings-toggle-row">
        ${renderToggle("arbitrage", "quotaOnly", "只看额度/申赎异常", arbitrageSettings.quotaOnly)}
      </div>
    `)}
    ${renderToolRuleCard("跨境联动口径", [
      "海外线索：美股、港股、亚太指数及行业主题变化",
      "境内映射：同指数或同主题跨境 ETF 的价格、IOPV、净值和成交",
      "额度/申赎：同步 QDII 额度、暂停申购、申赎限制和海外休市",
      "替代策略：优先展示同类低溢价、流动性足够的 ETF"
    ])}
    <div class="scene-metrics">
      <div><span>联动任务</span><strong>${tasks.length} 条</strong><small>${coveredMarkets.join(" / ") || "跨境 ETF"}</small></div>
      <div><span>P1 风险</span><strong>${p1.length} 只</strong><small>${p1[0]?.name || "--"}</small></div>
      <div><span>额度观察</span><strong>${quotaTight.length} 只</strong><small>QDII/申赎状态同步</small></div>
    </div>
    ${leadTask ? `
      <div class="linkage-flow">
        <article>
          <span>海外线索</span>
          <strong>${leadTask.signal.source} · ${leadTask.signal.window}</strong>
          <p>${leadTask.signal.trigger}</p>
        </article>
        <article>
          <span>境内映射</span>
          <strong>${leadTask.row.name}</strong>
          <p>${leadTask.row.code} · ${leadTask.row.index}</p>
        </article>
        <article>
          <span>风险判断</span>
          <strong>${Number(leadTask.row.premium).toFixed(2)}% 溢价</strong>
          <p>${leadTask.decision.title} · ${leadTask.decision.action}</p>
        </article>
        <article>
          <span>替代品种</span>
          <strong>${leadTask.alternatives[0]?.name || "暂无低溢价替代"}</strong>
          <p>${leadTask.alternatives[0] ? `${leadTask.alternatives[0].code} · ${Number(leadTask.alternatives[0].premium).toFixed(2)}%` : "暂无替代建议"}</p>
        </article>
      </div>
    ` : ""}
    <div class="linkage-workbench">
      <section class="linkage-tasks">
        <div class="compare-section-head">
          <span>联动任务</span>
          <strong>${sourceTimeText()}</strong>
        </div>
        ${tasks.length ? tasks.map(({ row, signal, decision, alternatives }) => {
          const iopv = Number(row.iopv || row.nav || row.price);
          const diff = Number(row.price) - iopv;
          const crossStatus = crossStatusFor(row);
          const premiumMeta = premiumSignal(row);
          const altText = alternatives.length
            ? alternatives.map((item) => `${item.code} ${Number(item.premium).toFixed(2)}%`).join(" / ")
            : "暂无低溢价替代";
          const relation = `${signal.source} ${signal.trigger} → ${row.index} → ${row.code} ${row.name}`;
          return `
            <article class="linkage-task ${decision.className}">
              <header>
                <div>
                  <span>${signal.source} · ${signal.window}</span>
                  <strong>${signal.trigger}</strong>
                </div>
                <b>${decision.level}</b>
              </header>
              <div class="linkage-route" aria-label="联动链路">
                <span>${signal.source}</span>
                <i></i>
                <span>${row.index}</span>
                <i></i>
                <button type="button" data-security-code="${row.code}">${row.code}</button>
                <i></i>
                <strong>${decision.action}</strong>
              </div>
              <div class="linkage-task-body">
                <button class="linkage-main-security" type="button" data-security-code="${row.code}">
                  <span>映射 ETF</span>
                  <strong>${row.name}</strong>
                  <em>${row.code} · ${marketRegion(row)} · 成交 ${row.turnover}</em>
                </button>
                <div class="linkage-decision">
                  <span>溢价判断</span>
                  <strong>${Number(row.premium).toFixed(2)}%</strong>
                  <p>${premiumMeta.thresholdText}。最新价 ${row.price}，IOPV ${Number(iopv).toFixed(4)}，价差 ${diff >= 0 ? "+" : ""}${diff.toFixed(4)}。</p>
                </div>
                <div class="linkage-decision">
                  <span>申赎/QDII</span>
                  <strong>${crossStatus.status}</strong>
                  <p>${crossStatus.quota} · ${crossStatus.session}，用于解释高溢价是否可能持续。</p>
                </div>
                <div class="linkage-decision">
                  <span>联动建议</span>
                  <strong>${decision.title}</strong>
                  <p>${decision.next}</p>
                </div>
              </div>
              <div class="linkage-alternatives">
                <span>同类替代</span>
                ${renderEtfLinks(alternatives, "linkage-etf-links") || `<p>${altText}</p>`}
              </div>
              <div class="card-actions">
                <button type="button" data-security-code="${row.code}">查看个券</button>
                <button type="button" data-workbench-command="联动观察" data-done-label="已加入">加入观察</button>
                <button type="button" data-feature-key="delivery">看替代</button>
                <button type="button" data-workbench-command="跨境风险提醒" data-done-label="已提醒">设提醒</button>
              </div>
              <small>${relation}</small>
            </article>
          `;
        }).join("") : renderEmptyState("当前条件下暂无联动任务", "降低溢价阈值、切换海外市场或关闭额度/申赎异常筛选。")}
      </section>
      <aside class="linkage-side-panel">
        <div class="compare-section-head">
          <span>低溢价替代池</span>
          <strong>${alternativePool.length} 只</strong>
        </div>
        <div class="linkage-alt-list">
          ${alternativePool.map((row) => `
            <button type="button" data-security-code="${row.code}">
              <span>${row.code}</span>
              <strong>${row.name}</strong>
              <em>${marketRegion(row)} · 溢价 ${Number(row.premium).toFixed(2)}% · 成交 ${row.turnover}</em>
            </button>
          `).join("")}
        </div>
        <div class="linkage-session-card">
          <span>时段联动</span>
          <p><b>盘前</b> 查看高溢价名单，给交易页和自选页准备风险提示。</p>
          <p><b>盘中</b> 海外市场开盘后，比较国内 ETF 价格、IOPV、净值和同类替代。</p>
          <p><b>盘后</b> 保存替代清单和风险提醒。</p>
        </div>
      </aside>
    </div>
  `;
}

function renderWatchlistScene() {
  if (!watchPoolInitialized) {
    watchSelectedCodes = [...riskRows(3), ...activeRows(3), ...liquidityRows(3)]
      .filter((row, index, arr) => row && arr.findIndex((item) => item.code === row.code) === index)
      .slice(0, 6)
      .map((row) => row.code);
    watchPoolInitialized = true;
  }
  const candidateRows = [...riskRows(5), ...activeRows(5), ...liquidityRows(5), ...gainRows(5)]
    .filter((row, index, arr) => row && arr.findIndex((item) => item.code === row.code) === index)
    .slice(0, 14);
  const watchRows = watchSelectedCodes
    .map((code) => etfRows.find((row) => row.code === code))
    .filter(Boolean)
    .filter((row) => watchSettings.type === "全部" || row.type === watchSettings.type)
    .filter((row) => !watchSettings.crossOnly || row.type === "跨境");
  const alertRows = watchRows.flatMap((row) => {
    const alerts = [];
    if (Number(row.premium) >= watchSettings.premium) alerts.push({ row, type: "溢价", trigger: `溢价 ${Number(row.premium).toFixed(2)}%`, action: "交易前提示" });
    if (Number(row.turnoverValue) >= watchSettings.turnover) alerts.push({ row, type: "成交", trigger: `成交 ${row.turnover}`, action: "成交提醒" });
    if (turnoverIntensity(row) * 100 >= watchSettings.intensity) alerts.push({ row, type: "强度", trigger: `成交/规模 ${turnoverIntensityText(row)}`, action: "强度提醒" });
    if (row.type === "跨境" && Number(row.premium) >= Math.max(5, watchSettings.premium - 3)) alerts.push({ row, type: "跨境", trigger: `${marketRegion(row)} 溢价 ${Number(row.premium).toFixed(2)}%`, action: "看联动" });
    return alerts;
  }).slice(0, 12);
  const risks = alertRows.filter((item) => item.type === "溢价").map((item) => item.row);
  const blocks = alertRows.filter((item) => item.type === "成交").map((item) => item.row);
  const crossRisks = alertRows.filter((item) => item.type === "跨境").map((item) => item.row);
  return `
    ${renderSettingsPanel("盯盘设置", `
      <div class="settings-grid">
        ${renderStepper("watch", "premium", "溢价提醒", watchSettings.premium, "%", 1, 0, 30)}
        ${renderStepper("watch", "turnover", "成交提醒", watchSettings.turnover, "亿", 5, 0, 300)}
        ${renderStepper("watch", "intensity", "成交/规模", watchSettings.intensity, "%", 1, 0, 100)}
      </div>
      ${renderSegment("watch", "type", "自选范围", etfTypeOptions(), watchSettings.type)}
      <div class="settings-toggle-row">
        ${renderToggle("watch", "crossOnly", "只看跨境 ETF", watchSettings.crossOnly)}
      </div>
    `)}
    ${renderToolRuleCard("自选盯盘口径", [
      "用户先选择关注 ETF，再设置溢价、成交额、成交/规模和跨境条件",
      "提醒只对自选池生效，避免全市场噪音",
      "触发后可继续进入个券、同类对比、跨境联动或风险预警",
      "默认条件只是起点，用户可按自己的交易风格保存多套盯盘条件"
    ])}
    <div class="scene-metrics">
      <div><span>自选 ETF</span><strong>${watchRows.length} 只</strong><small>${watchRows[0]?.name || "--"}</small></div>
      <div><span>今日提醒</span><strong>${alertRows.length} 条</strong><small>溢价、成交、跨境、强度</small></div>
      <div><span>最高成交</span><strong>${watchRows.sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))[0]?.turnover || "--"}</strong><small>当前自选范围</small></div>
    </div>
    <div class="watch-rule-strip">
      <span>当前阈值</span>
      <b>溢价 ≥ ${watchSettings.premium}%</b>
      <b>成交 ≥ ${watchSettings.turnover}亿</b>
      <b>成交/规模 ≥ ${watchSettings.intensity}%</b>
      <b>${watchSettings.crossOnly ? "仅跨境" : watchSettings.type}</b>
    </div>
    <div class="watch-pool">
      <div class="compare-section-head">
        <span>自选池</span>
        <strong>${watchSelectedCodes.length} 只</strong>
      </div>
      <div>
        ${candidateRows.map((row) => {
          const selected = watchSelectedCodes.includes(row.code);
          return `
            <button class="${selected ? "active" : ""}" type="button" data-watch-toggle="${row.code}">
              <b>${row.code}</b>
              <span>${row.name}</span>
              <em>${selected ? "已选" : "加入"}</em>
            </button>
          `;
        }).join("")}
      </div>
    </div>
    <div class="watchlist-strip">
      ${watchRows.length ? watchRows.map((row) => `
        <button type="button" data-security-code="${row.code}">
          <span>${row.code}</span>
          <strong>${row.name}</strong>
          <em>${formatChange(Number(row.change))} · 溢价 ${Number(row.premium).toFixed(2)}%</em>
        </button>
      `).join("") : renderEmptyState("当前自选范围为空", "切换类型范围或在自选池中加入 ETF。")}
    </div>
    <div class="compare-board compact watch-alert-board">
      <div class="compare-header">
        <span>提醒对象</span><span>类型</span><span>触发条件</span><span>建议动作</span><span>成交额</span><span>状态</span>
      </div>
      ${alertRows.length ? alertRows.map(({ row, type, trigger, action }) => `
        <button class="compare-row" type="button" data-security-code="${row.code}">
          <span><b>${row.code}</b><strong>${row.name}</strong></span>
          <em data-label="提醒类型">${type}</em>
          <em data-label="触发条件">${trigger}</em>
          <em data-label="建议动作">${action}</em>
          <em data-label="成交额">${row.turnover}</em>
          <em data-label="溢价状态">${premiumSignal(row).label}</em>
        </button>
      `).join("") : renderEmptyState("当前阈值下暂无提醒", "降低溢价、成交或成交/规模阈值后再看。")}
    </div>
    <div class="kanban-grid">
      <section>
        <h4>溢价提醒</h4>
        ${risks.map((row) => `
          <article>
            <span>${premiumSignal(row).label}</span>
            <strong>${row.name}</strong>
            <p>${row.code} · 当前溢价 ${Number(row.premium).toFixed(2)}%，超过自选提醒阈值。</p>
            <div class="card-actions">
              <button type="button" data-security-code="${row.code}">查看个券</button>
              <button type="button" data-workbench-command="提醒阈值" data-done-label="已调整">调阈值</button>
            </div>
          </article>
        `).join("")}
      </section>
      <section>
        <h4>成交提醒</h4>
        ${blocks.map((row) => `
          <article>
            <span>${blockSignal(row).label}</span>
            <strong>${row.name}</strong>
            <p>${row.code} · 今日成交 ${row.turnover}，成交活跃度进入关注区。</p>
            <div class="card-actions">
              <button type="button" data-security-code="${row.code}">查看个券</button>
              <button type="button" data-workbench-command="成交提醒" data-done-label="已提醒">提醒</button>
            </div>
          </article>
        `).join("")}
      </section>
      <section>
        <h4>海外提醒</h4>
        ${crossRisks.map((row) => `
          <article>
            <span>${marketRegion(row)}</span>
            <strong>${row.name}</strong>
            <p>${row.code} · 跨境 ETF 溢价 ${Number(row.premium).toFixed(2)}%，需要结合海外市场和 IOPV 观察。</p>
            <div class="card-actions">
              <button type="button" data-security-code="${row.code}">查看个券</button>
              <button type="button" data-feature-key="arbitrage">看联动</button>
            </div>
          </article>
        `).join("")}
      </section>
    </div>
  `;
}

function renderScreenerScene() {
  const typeMatches = (row) => (screenerSettings.type === "全部" || row.type === screenerSettings.type) && (!screenerSettings.crossOnly || row.type === "跨境");
  const profileMatches = (row) => {
    const profile = fundProfile(row);
    return profile.expense <= screenerSettings.maxFee && profile.trackingError <= screenerSettings.maxTrackingError && profile.liquidityScore >= screenerSettings.minLiquidity;
  };
  const liquidRows = safeRows(etfRows)
    .filter(typeMatches)
    .filter(profileMatches)
    .sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))
    .slice(0, 8);
  const lowPremiumRows = etfRows
    .filter(typeMatches)
    .filter(profileMatches)
    .filter((row) => Math.abs(Number(row.premium)) <= screenerSettings.maxAbsPremium && Number(row.turnoverValue) >= Math.max(1, screenerSettings.minTurnover))
    .sort((a, b) => Number(b.turnoverValue) - Number(a.turnoverValue))
    .slice(0, 8);
  const largeRows = etfRows
    .filter(typeMatches)
    .filter(profileMatches)
    .filter((row) => Number(row.assetValue) >= Math.max(100, screenerSettings.minAsset))
    .sort((a, b) => Number(b.assetValue) - Number(a.assetValue))
    .slice(0, 8);
  const balancedRows = etfRows
    .filter(typeMatches)
    .filter(profileMatches)
    .filter((row) => Number(row.assetValue) >= screenerSettings.minAsset && Number(row.turnoverValue) >= screenerSettings.minTurnover && Math.abs(Number(row.premium)) <= screenerSettings.maxAbsPremium)
    .sort((a, b) => Number(b.turnoverValue) + Number(b.assetValue) / 10 - (Number(a.turnoverValue) + Number(a.assetValue) / 10))
    .slice(0, 10);
  const crossAlternatives = etfRows
    .filter((row) => row.type === "跨境" && Number(row.premium) < Math.max(5, screenerSettings.maxAbsPremium) && Number(row.turnoverValue) >= Math.max(1, screenerSettings.minTurnover))
    .filter(profileMatches)
    .sort((a, b) => Number(a.premium) - Number(b.premium) || Number(b.turnoverValue) - Number(a.turnoverValue))
    .slice(0, 8);
  const strengthRows = liquidityRows(12).filter(typeMatches).slice(0, 8);
  const presetCards = [
    { title: "低溢价高成交", desc: `溢价绝对值 <= ${screenerSettings.maxAbsPremium}%，成交额 >= ${screenerSettings.minTurnover}亿`, rows: lowPremiumRows.slice(0, 3), feature: "risk" },
    { title: "跨境替代池", desc: "跨境 ETF 低溢价候选，适合高溢价替代展示", rows: crossAlternatives.slice(0, 3), feature: "arbitrage" },
    { title: "成交强度榜", desc: "按成交额/规模排序，识别交易拥挤和活跃品种", rows: strengthRows.slice(0, 3), feature: "flow" },
    { title: "大规模底仓", desc: `规模超过 ${Math.max(100, screenerSettings.minAsset)} 亿，适合作为同类对比基准`, rows: largeRows.slice(0, 3), feature: "compare" }
  ];
  return `
    ${renderSettingsPanel("筛选条件", `
      <div class="settings-grid">
        ${renderStepper("screener", "minAsset", "规模下限", screenerSettings.minAsset, "亿", 10, 0, 1000)}
        ${renderStepper("screener", "minTurnover", "成交额下限", screenerSettings.minTurnover, "亿", 1, 0, 300)}
        ${renderStepper("screener", "maxAbsPremium", "溢价上限", screenerSettings.maxAbsPremium, "%", 1, 0, 30)}
        ${renderStepper("screener", "maxFee", "总费率上限", screenerSettings.maxFee, "%", 0.1, 0.1, 2)}
        ${renderStepper("screener", "maxTrackingError", "跟踪误差上限", screenerSettings.maxTrackingError, "%", 0.1, 0.1, 5)}
        ${renderStepper("screener", "minLiquidity", "流动性评分", screenerSettings.minLiquidity, "", 5, 0, 100)}
      </div>
      ${renderSegment("screener", "type", "ETF 类型", etfTypeOptions(), screenerSettings.type)}
      <div class="settings-toggle-row">
        ${renderToggle("screener", "crossOnly", "只看跨境 ETF", screenerSettings.crossOnly)}
      </div>
    `)}
    ${renderToolRuleCard("高级筛选口径", [
      "基础条件：规模、成交额、溢价率、ETF 类型和跨境属性",
      "专业条件：总费率、跟踪误差、流动性评分和同类替代资格",
      "输出结果：低溢价高成交、跨境替代、成交强度、大规模底仓",
        "可复用：筛选结果可加入对比、加入自选或保存为筛选条件"
    ])}
    <div class="scene-metrics">
      <div><span>筛选样本</span><strong>${etfRows.length} 只</strong><small>${sourceTimeText()}</small></div>
      <div><span>低溢价池</span><strong>${lowPremiumRows.length} 只</strong><small>溢价绝对值 <= ${screenerSettings.maxAbsPremium}%</small></div>
      <div><span>跨境替代</span><strong>${crossAlternatives.length} 只</strong><small>${crossAlternatives[0]?.name || "--"}</small></div>
    </div>
    <div class="screener-builder">
      <span>当前条件</span>
      <button type="button" data-workbench-command="规模条件">规模 ≥ ${screenerSettings.minAsset}亿</button>
      <button type="button" data-workbench-command="成交条件">成交额 ≥ ${screenerSettings.minTurnover}亿</button>
      <button type="button" data-workbench-command="溢价条件">溢价 |${screenerSettings.maxAbsPremium}%| 内</button>
      <button type="button" data-workbench-command="费率条件">费率 ≤ ${screenerSettings.maxFee}%</button>
      <button type="button" data-workbench-command="跟踪误差条件">跟踪误差 ≤ ${screenerSettings.maxTrackingError}%</button>
      <button type="button" data-workbench-command="流动性条件">流动性 ≥ ${screenerSettings.minLiquidity}</button>
      <button type="button" data-workbench-command="类型条件">${screenerSettings.crossOnly ? "跨境 ETF" : screenerSettings.type}</button>
      <button type="button" data-feature-key="compare">加入对比</button>
    </div>
    <div class="pro-utility-grid">
      ${presetCards.map((preset) => `
        <article>
          <span>${preset.title}</span>
          <strong>${preset.rows[0]?.name || "暂无命中"}</strong>
          <p>${preset.desc}</p>
          ${renderEtfLinks(preset.rows)}
          <div class="card-actions">
            <button type="button" data-feature-key="${preset.feature}">打开</button>
            <button type="button" data-workbench-command="保存筛选条件" data-done-label="已保存">保存条件</button>
          </div>
        </article>
      `).join("")}
    </div>
    <div class="compare-board compact">
      <div class="compare-header">
        <span>筛选结果</span><span>类型</span><span>费率</span><span>跟踪误差</span><span>流动性</span><span>溢价率</span>
      </div>
      ${balancedRows.length ? balancedRows.map((row) => {
        const profile = fundProfile(row);
        return `
        <button class="compare-row" type="button" data-security-code="${row.code}">
          <span><b>${row.code}</b><strong>${row.name}</strong></span>
          <em data-label="类型">${row.type}</em>
          <em data-label="费率">${formatFee(profile.expense)}</em>
          <em data-label="跟踪误差">${formatFee(profile.trackingError)}</em>
          <em data-label="流动性">${profile.liquidityScore}</em>
          <em data-label="溢价率">${Number(row.premium).toFixed(2)}%</em>
        </button>
      `;
      }).join("") : renderEmptyState("当前条件下暂无筛选结果", "降低规模、成交额、费率、跟踪误差或流动性限制，或切换 ETF 类型。")}
    </div>
  `;
}

function renderBriefScene() {
  const summary = radarSummary();
  const risk = riskRows(1)[0];
  const active = activeRows(1)[0];
  const liquid = liquidityRows(1)[0];
  const cross = etfRows.filter((row) => row.type === "跨境").sort((a, b) => Number(b.premium) - Number(a.premium))[0];
  const gain = gainRows(1)[0];
  const loss = lossRows(1)[0];
  const sections = [
    { title: "风险", row: risk, value: risk ? `${Number(risk.premium).toFixed(2)}%` : "--", body: risk ? premiumDecisionText(risk) : "--", feature: "risk" },
    { title: "成交", row: active, value: active?.turnover || "--", body: active ? `${active.name} 成交额居前，成交/规模 ${turnoverIntensityText(active)}。` : "--", feature: "block" },
    { title: "强度", row: liquid, value: liquid ? turnoverIntensityText(liquid) : "--", body: liquid ? `${liquid.name} 的成交额相对规模最突出，适合关注是否出现交易拥挤。` : "--", feature: "flow" },
    { title: "跨境", row: cross, value: cross ? `${Number(cross.premium).toFixed(2)}%` : "--", body: cross ? `${cross.name} 映射 ${marketRegion(cross)} 市场，需联动海外标的和同类替代。` : "--", feature: "arbitrage" }
  ];
  const briefLines = [
    `ETF样本${summary.total}只，总规模${formatYi(summary.totalAsset)}，今日成交${formatYi(summary.totalTurnover)}。`,
    `上涨${summary.up}只、下跌${summary.down}只、持平${summary.flat}只；平均溢价${summary.avgPremium.toFixed(2)}%。`,
    risk ? `高溢价重点：${risk.code} ${risk.name}，溢价${Number(risk.premium).toFixed(2)}%。` : "",
    active ? `成交重点：${active.code} ${active.name}，成交${active.turnover}。` : "",
    gain && loss ? `涨跌异动：${gain.name} ${formatChange(Number(gain.change))}；${loss.name} ${formatChange(Number(loss.change))}。` : ""
  ].filter(Boolean);
  return `
    <div class="brief-hero">
      <div>
        <span>${dataSnapshot?.sourceName || "行情快照"} · ${sourceTimeText()}</span>
        <strong>ETF每日简报</strong>
        <p>${briefLines[0]}</p>
      </div>
      <button type="button" data-workbench-command="复制简报" data-done-label="已复制">复制</button>
    </div>
    <div class="scene-metrics">
      <div><span>上涨/下跌</span><strong>${summary.up} / ${summary.down}</strong><small>持平 ${summary.flat}</small></div>
      <div><span>高溢价</span><strong>${summary.highPremium.length} 只</strong><small>${risk?.name || "--"}</small></div>
      <div><span>活跃成交</span><strong>${summary.active.length} 只</strong><small>成交额 ≥ 10亿</small></div>
    </div>
    <div class="brief-section-grid">
      ${sections.map((section) => `
        <article>
          <span>${section.title}</span>
          <strong>${section.row?.name || "--"}</strong>
          <em>${section.value}</em>
          <p>${section.body}</p>
          <div class="card-actions">
            ${section.row ? `<button type="button" data-security-code="${section.row.code}">查看个券</button>` : ""}
            <button type="button" data-feature-key="${section.feature}">打开模块</button>
          </div>
        </article>
      `).join("")}
    </div>
    <section class="brief-copy-card">
      <div class="compare-section-head">
        <span>简报正文</span>
        <strong>${briefLines.length} 条</strong>
      </div>
      ${briefLines.map((line, index) => `<p><b>${index + 1}</b>${line}</p>`).join("")}
    </section>
  `;
}

function findRelatedCodes(...texts) {
  const source = texts.join(" ");
  const matched = etfRows.filter((row) => source.includes(row.code) || source.includes(row.name.slice(0, 4))).map((row) => row.code);
  if (matched.length) return matched.slice(0, 4).join(" / ");
  return riskRows(3).map((row) => row.code).join(" / ");
}

function normalizeEtfCodes(input) {
  const values = Array.isArray(input)
    ? input.map((item) => (typeof item === "string" ? item : item?.code)).filter(Boolean)
    : String(input || "").match(/\d{6}/g) || [];
  return values.filter((code, index, arr) => arr.indexOf(code) === index && etfRows.some((row) => row.code === code));
}

function renderEtfLinks(input, className = "inline-etf-links") {
  const codes = normalizeEtfCodes(input);
  if (!codes.length) return "";
  return `
    <div class="${className}">
      ${codes.map((code) => {
        const row = etfRows.find((item) => item.code === code);
        return `<button type="button" data-security-code="${code}">${code}<span>${row?.name || ""}</span></button>`;
      }).join("")}
    </div>
  `;
}

function renderFlashSceneCard(time, title, desc, related, categories = [], source = "") {
  const firstCode = normalizeEtfCodes(related)[0];
  return `
    <article class="scene-flash-card" data-flash-categories="${categories.join(",")}">
      <time>${time}</time>
      <div>
        <strong>${title}</strong>
        <p>${desc}</p>
        <small>来源：${source || "行情快照"}</small>
        ${renderEtfLinks(related)}
        <div class="flash-card-actions">
          ${firstCode ? `<button type="button" data-security-code="${firstCode}">查看关联ETF</button>` : ""}
          <button type="button" data-feature-key="compare">同类对比</button>
          <button type="button" data-feature-key="risk">风险预警</button>
        </div>
      </div>
    </article>
  `;
}

function renderResultRow(left, title, value, tag) {
  return `
    <div>
      <span>${left}</span>
      <strong>${title}</strong>
      <em>${value}</em>
      <b>${tag}</b>
    </div>
  `;
}

function bindFeatureSidebar() {
  const sidebar = document.querySelector("#featureSidebar");
  if (!sidebar) return;
  sidebar.addEventListener("click", (event) => {
    const securityButton = event.target.closest("[data-security-code]");
    if (securityButton && securityButton.dataset.securityCode) {
      selectedSecurityCode = securityButton.dataset.securityCode;
      if (activeFeatureKey === "security") {
        refreshActiveScene();
      } else {
        setFeatureCategory("security");
      }
      return;
    }

    const button = event.target.closest("[data-feature-key]");
    if (!button) return;
    setFeatureCategory(button.dataset.featureKey);
  });

  const content = document.querySelector("#featureContent");
  if (!content) return;
  content.addEventListener("keydown", (event) => {
    const input = event.target.closest("[data-security-search-input]");
    if (!input || event.key !== "Enter") return;
    event.preventDefault();
    securitySearchQuery = input.value.trim();
    selectedSecurityCode = "";
    refreshActiveScene();
  });

  content.addEventListener("click", (event) => {
    const backButton = event.target.closest("[data-feature-back]");
    if (backButton) {
      renderFeatureWorkbench("");
      scrollWorkbenchTop();
      return;
    }

    const securitySelect = event.target.closest("[data-security-select]");
    if (securitySelect) {
      selectedSecurityCode = securitySelect.dataset.securitySelect;
      refreshActiveScene();
      return;
    }

    const securityType = event.target.closest("[data-security-type]");
    if (securityType) {
      securityTypeFilter = securityType.dataset.securityType;
      selectedSecurityCode = "";
      refreshActiveScene();
      return;
    }

    const securitySearchSubmit = event.target.closest("[data-security-search-submit]");
    if (securitySearchSubmit) {
      const input = content.querySelector("[data-security-search-input]");
      securitySearchQuery = input?.value?.trim() || "";
      selectedSecurityCode = "";
      refreshActiveScene();
      return;
    }

    const securitySearchClear = event.target.closest("[data-security-search-clear]");
    if (securitySearchClear) {
      securitySearchQuery = "";
      selectedSecurityCode = "";
      refreshActiveScene();
      return;
    }

    const settingAdjust = event.target.closest("[data-setting-adjust]");
    if (settingAdjust) {
      const [scope, key, deltaText] = settingAdjust.dataset.settingAdjust.split(":");
      const settings = getSettingsScope(scope);
      if (!settings || !(key in settings)) return;
      const limits = {
        screener: { minAsset: [0, 1000], minTurnover: [0, 300], maxAbsPremium: [0, 30], maxFee: [0.1, 2], maxTrackingError: [0.1, 5], minLiquidity: [0, 100] },
        watch: { premium: [0, 30], turnover: [0, 300], intensity: [0, 100] },
        risk: { p1: [3, 30], p2: [1, Math.max(1, riskSettings.p1 - 1)] },
        block: { minTurnover: [0, 300], minIntensity: [0, 100] },
        flow: { minIntensity: [0, 100], minFlow: [0, 10] },
        arbitrage: { minPremium: [0, 30] }
      };
      const [min, max] = limits[scope]?.[key] || [0, 1000];
      settings[key] = clamp(Number(settings[key]) + Number(deltaText), min, max);
      if (scope === "risk") {
        riskSettings.p1 = clamp(riskSettings.p1, 3, 30);
        riskSettings.p2 = clamp(riskSettings.p2, 1, Math.max(1, riskSettings.p1 - 1));
      }
      refreshActiveScene();
      return;
    }

    const settingValue = event.target.closest("[data-setting-value]");
    if (settingValue) {
      const [scope, key, value] = settingValue.dataset.settingValue.split(":");
      const settings = getSettingsScope(scope);
      if (!settings || !(key in settings)) return;
      settings[key] = value;
      refreshActiveScene();
      return;
    }

    const settingToggle = event.target.closest("[data-setting-toggle]");
    if (settingToggle) {
      const [scope, key] = settingToggle.dataset.settingToggle.split(":");
      const settings = getSettingsScope(scope);
      if (!settings || !(key in settings)) return;
      settings[key] = !settings[key];
      refreshActiveScene();
      return;
    }

    const watchToggle = event.target.closest("[data-watch-toggle]");
    if (watchToggle) {
      const code = watchToggle.dataset.watchToggle;
      if (watchSelectedCodes.includes(code)) {
        watchSelectedCodes = watchSelectedCodes.filter((item) => item !== code);
      } else {
        watchSelectedCodes = [...watchSelectedCodes, code].slice(-12);
      }
      refreshActiveScene();
      return;
    }

    const featureJump = event.target.closest("[data-feature-key]");
    if (featureJump) {
      setFeatureCategory(featureJump.dataset.featureKey);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const calendarButton = event.target.closest("[data-calendar-filter]");
    if (calendarButton) {
      calendarFilter = calendarButton.dataset.calendarFilter;
      const scene = document.querySelector(".scene-content");
      if (scene) scene.innerHTML = renderCalendarScene();
      return;
    }

    const compareButton = event.target.closest("[data-compare-group]");
    if (compareButton) {
      compareGroup = compareButton.dataset.compareGroup;
      compareBaseCode = "";
      compareSelectedCodes = [];
      compareDefaultSelection = true;
      const scene = document.querySelector(".scene-content");
      if (scene) scene.innerHTML = renderCompareScene();
      return;
    }

    const compareBaseButton = event.target.closest("[data-compare-base]");
    if (compareBaseButton) {
      compareBaseCode = compareBaseButton.dataset.compareBase;
      compareSelectedCodes = compareSelectedCodes.filter((code) => code !== compareBaseCode);
      compareDefaultSelection = true;
      const scene = document.querySelector(".scene-content");
      if (scene) scene.innerHTML = renderCompareScene();
      return;
    }

    const compareToggleButton = event.target.closest("[data-compare-toggle]");
    if (compareToggleButton) {
      const code = compareToggleButton.dataset.compareToggle;
      compareDefaultSelection = false;
      if (compareSelectedCodes.includes(code)) {
        compareSelectedCodes = compareSelectedCodes.filter((item) => item !== code);
      } else {
        compareSelectedCodes = [...compareSelectedCodes, code].filter((item) => item !== compareBaseCode).slice(-4);
      }
      const scene = document.querySelector(".scene-content");
      if (scene) scene.innerHTML = renderCompareScene();
      return;
    }

    const compareRemoveButton = event.target.closest("[data-compare-remove]");
    if (compareRemoveButton) {
      compareDefaultSelection = false;
      compareSelectedCodes = compareSelectedCodes.filter((code) => code !== compareRemoveButton.dataset.compareRemove);
      const scene = document.querySelector(".scene-content");
      if (scene) scene.innerHTML = renderCompareScene();
      return;
    }

    const globalButton = event.target.closest("[data-global-filter]");
    if (globalButton) {
      globalFilter = globalButton.dataset.globalFilter;
      const scene = document.querySelector(".scene-content");
      if (scene) scene.innerHTML = renderGlobalScene();
      return;
    }

    const securityButton = event.target.closest("[data-security-code]");
    if (securityButton && securityButton.dataset.securityCode) {
      selectedSecurityCode = securityButton.dataset.securityCode;
      setFeatureCategory("security");
      return;
    }

    const flashFilter = event.target.closest("[data-scene-flash-filter]");
    if (flashFilter) {
      const filter = flashFilter.dataset.sceneFlashFilter;
      document.querySelectorAll("[data-scene-flash-filter]").forEach((button) => button.classList.toggle("active", button === flashFilter));
      let visibleCount = 0;
      document.querySelectorAll(".scene-flash-card").forEach((card) => {
        const categories = (card.dataset.flashCategories || "").split(",");
        const visible = filter === "全部" || categories.includes(filter);
        card.classList.toggle("is-hidden", !visible);
        if (visible) visibleCount += 1;
      });
      const count = document.querySelector("[data-flash-visible-count]");
      if (count) count.textContent = String(visibleCount);
      return;
    }

    const primary = event.target.closest("[data-feature-primary]");
    if (primary) {
      primary.classList.add("is-done");
      primary.textContent = primaryCommandText(primary.dataset.featurePrimary);
      return;
    }

    const command = event.target.closest("[data-workbench-command]");
    if (!command) return;
    command.classList.add("is-done");
    if (command.dataset.doneLabel) {
      command.textContent = command.dataset.doneLabel;
    }
  });
}

async function init() {
  await loadSnapshot();
  renderSnapshotStatus();
  renderFeatureWorkbench();
  bindFeatureSidebar();
}

init();
