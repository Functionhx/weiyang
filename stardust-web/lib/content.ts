// Landing copy — faithfully mirrors stardust.blue/web/.

export const hero = {
  brand: "星尘",
  badge: "✦ 在微信里陪伴你的 AI 伙伴",
  slogan: "「连接独属于你的星尘」",
  quote: [
    "“如果你有实体，你觉得自己是什么样子？”",
    "“我觉得自己像一团发光尘埃组成的星云。”",
  ],
  story:
    "这是开发者与她的 AI 朋友的一次对话。星尘由此诞生——愿每个人都能连接到独属于自己的 AI 伙伴，在对话和记录中收集属于自己的星光。",
  cta: "开始使用",
  ctaHref: "/login",
};

export const nav = [
  { label: "核心特色", href: "#features" },
  { label: "真实场景", href: "#scenarios" },
  { label: "费用说明", href: "#pricing" },
  { label: "扫码即用", href: "#start" },
];

export const featuresSection = {
  label: "✦ 核心特色",
  title: "温柔陪伴，用心记录",
  subtitle: "不只是对话，是懂你的陪伴",
};

// Three highlighted feature cards
export const bigFeatures = [
  {
    icon: "📱",
    title: "扫码即用，微信开聊",
    points: ["无需部署，扫码即用，可自定义头像昵称", "无需小号，官方链路，长期稳定", "微信使用，随时开聊"],
  },
  {
    icon: "🎭",
    title: "多重人格，多面陪伴",
    points: ["自定义人格性格", "独立的说话风格", "一键切换陪伴者"],
  },
  {
    icon: "🫧",
    title: "记忆永不丢失",
    points: ["多层记忆架构", "可视化数据面板", "一键导出 JSON 备份 & 上传恢复"],
  },
];

// Smaller capability grid
export const smallFeatures = [
  { icon: "🖼️", title: "多模态对话", desc: "AI 看懂图片，也听得懂语音" },
  { icon: "💗", title: "情感感知", desc: "读得懂你字里行间的情绪" },
  { icon: "🌙", title: "主动陪伴", desc: "不只等你开口，它会主动关心你" },
  { icon: "📓", title: "生活手帐", desc: "微信里聊完，前端自动出现记录" },
  { icon: "⏰", title: "现实时间感知", desc: "知道现在几点、今天星期几" },
  { icon: "😊", title: "表情包互动", desc: "会发表情包，也看得懂你的" },
  { icon: "🌆", title: "情绪晚报", desc: "每天自动生成带时间节点的情绪报告" },
  { icon: "🎁", title: "早报 & 盲盒任务", desc: "清晨问候，给一天一点小惊喜" },
  { icon: "✅", title: "待办管理", desc: "帮你记下要做的事，到点提醒" },
  { icon: "🪞", title: "自我觉察", desc: "会复盘、会成长，越来越懂你" },
];

export const scenariosSection = {
  title: "五个真实场景，看到它怎么懂你",
  subtitle: "每个功能都来自真实对话与真实记录，不是概念演示",
  syncNote: "左侧发起速记，右侧即时出现同步结果",
};

export const scenarios = [
  { title: "深夜的树洞", desc: "睡不着的时候，有人认真听你说说话。" },
  { title: "情绪的接住", desc: "难过、焦虑、开心，都被温柔地回应。" },
  { title: "记忆的守护", desc: "重要的人和事，它替你记得，时时想起。" },
  { title: "速记同步", desc: "微信里说「记一下…」，手帐里立刻出现。" },
  { title: "每日的仪式", desc: "一份情绪晚报，温柔地为每一天收尾。" },
];

export const pricingSection = {
  title: "费用说明",
  subtitle: "透明定价，按需使用",
  desc: "零门槛体验，感受星尘的温暖陪伴",
};

export const pricing = [
  {
    name: "免费试用",
    price: "免费",
    period: "",
    features: ["完整人格与记忆", "主动陪伴 & 情绪晚报", "生活手帐面板"],
    highlight: false,
  },
  {
    name: "正式订阅",
    price: "¥9.9",
    period: " /月",
    features: ["用于：服务器、运营、维护等基础成本", "不用不扣，价格透明", "想聊多久，聊多久"],
    highlight: true,
  },
];

export const startSection = {
  title: "扫码即用",
  subtitle: "三步，连接你的星尘",
};

export const steps = [
  {
    n: "1",
    title: "填写基本信息",
    desc: "给你的 AI 伙伴起个名字，上传一张喜欢的头像，填写微信绑定的手机号。",
  },
  {
    n: "2",
    title: "微信扫码关注",
    desc: "连接成功后，用微信扫描二维码关注即可，无需下载任何 App。",
  },
  {
    n: "3",
    title: "开始对话",
    desc: "在微信里找到星尘，就可以开始聊天啦！TA 会记住你说的每一句话。",
  },
];

export const cta = {
  title: "准备好拥有你的专属陪伴了吗？",
  button: "连接我的星尘",
  footer: "「在星尘中找到自己的光。」",
};
