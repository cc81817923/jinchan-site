const toast = document.getElementById("toast");
const year = document.getElementById("year");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (year) year.textContent = String(new Date().getFullYear());

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

const I18N = {
  en: {
    "brand.sub": "Golden Toad",
    "nav.about": "About",
    "nav.tokenomics": "Tokenomics",
    "nav.roadmap": "Roadmap",
    "nav.community": "Community",
    "cta.copyCa": "Copy CA",
    "cta.buy": "Buy",

    "hero.kicker": "BSC meme coin • Culture-coded • Built to spread",
    "hero.h1": "Fortune, verified.\nThe Golden Toad goes global.",
    "hero.lead": "JINCHAN is a BSC meme coin inspired by the Chinese 金蟾 — prosperity, protection, and unstoppable vibes.",
    "hero.buyDex": "Buy on PancakeSwap",
    "hero.viewChart": "View Chart",
    "hero.join": "Join the Pond",

    "stats.chain.label": "Chain",
    "stats.chain.value": "BNB Chain (BSC)",
    "stats.tax.label": "Tax",
    "stats.tax.value": "0% / 0% (placeholder)",
    "stats.lp.label": "LP",
    "stats.lp.value": "Locked (placeholder)",

    "notice.disclaimer": "Disclaimer: Meme token. High risk. No promises, no financial advice.",

    "art.label": "Emblem",
    "art.value": "Golden Toad / 金蟾",

    "strip.supply.label": "Total Supply",
    "strip.ticker.label": "Ticker",
    "strip.contract.label": "Contract",
    "strip.status.label": "Status",
    "strip.status.value": "Launching",

    "about.title": "About",
    "about.desc": "金蟾 is an old symbol of prosperity. JINCHAN turns that energy into a modern meme coin for BSC—clean design, loud community.",
    "about.c1.t": "Culture-coded",
    "about.c1.p": "Authentic inspiration, minimal expression. No “tourist” aesthetics.",
    "about.c2.t": "Meme-native",
    "about.c2.p": "Built for shareability: short copy, strong icon, instant recognition.",
    "about.c3.t": "BSC speed",
    "about.c3.p": "Low fees, fast swaps, on-chain chaos (the fun kind).",

    "tok.title": "Tokenomics",
    "tok.desc": "Simple enough to screenshot. Replace placeholders when final.",
    "tok.liq.label": "Liquidity",
    "tok.liq.hint": "Locked / burned (placeholder)",
    "tok.com.label": "Community",
    "tok.com.hint": "Airdrops / quests / rewards (placeholder)",
    "tok.team.label": "Team",
    "tok.team.hint": "Vested (placeholder)",
    "tok.fine": "Always verify the contract on BscScan. Beware of clones.",

    "rm.title": "Roadmap",
    "rm.desc": "Ship fast. Keep it fun. Stay clean.",
    "rm.p1.t": "Phase 01",
    "rm.p1.pill": "Set the vibe",
    "rm.p1.i1": "Brand + website + socials",
    "rm.p1.i2": "Meme kits for sharing",
    "rm.p1.i3": "Launch prep on BSC",
    "rm.p2.t": "Phase 02",
    "rm.p2.pill": "Launch",
    "rm.p2.i1": "PancakeSwap listing",
    "rm.p2.i2": "Liquidity lock proof",
    "rm.p2.i3": "Community campaigns",
    "rm.p3.t": "Phase 03",
    "rm.p3.pill": "Spread",
    "rm.p3.i1": "Creator collabs",
    "rm.p3.i2": "Meme contests",
    "rm.p3.i3": "Listings (placeholder)",

    "com.title": "Community",
    "com.desc": "If you’re reading this, you’re early. Pull up.",
    "com.x.t": "X (Twitter)",
    "com.x.p": "News, memes, and updates",
    "com.tg.t": "Telegram",
    "com.tg.p": "Fast chat, faster chaos",
    "com.ds.t": "Discord",
    "com.ds.p": "Organized community base",

    "footer.sub": "Golden Toad — BSC meme coin",
    "footer.copy": "© {year} JINCHAN. All rights reserved.",
    "footer.risk": "Meme token. High risk. Do your own research.",

    "toast.copied": "Copied",
    "toast.copyFailed": "Copy failed"
  },
  zh: {
    "brand.sub": "金蟾",
    "nav.about": "介绍",
    "nav.tokenomics": "代币经济",
    "nav.roadmap": "路线图",
    "nav.community": "社区",
    "cta.copyCa": "复制合约",
    "cta.buy": "购买",

    "hero.kicker": "BSC Meme 币 • 文化基因 • 为传播而生",
    "hero.h1": "财运已验证。\n金蟾走向全球。",
    "hero.lead": "JINCHAN 是一枚基于 BNB Chain（BSC）的 Meme 币，灵感来自中国传统文化形象金蟾：招财、护持、气场拉满。",
    "hero.buyDex": "去 PancakeSwap 购买",
    "hero.viewChart": "查看行情",
    "hero.join": "加入蟾池",

    "stats.chain.label": "链",
    "stats.chain.value": "BNB Chain（BSC）",
    "stats.tax.label": "税费",
    "stats.tax.value": "0% / 0%（占位）",
    "stats.lp.label": "LP",
    "stats.lp.value": "已锁定（占位）",

    "notice.disclaimer": "免责声明：Meme 代币风险极高，不构成任何投资建议。",

    "art.label": "标识",
    "art.value": "金蟾 / Golden Toad",

    "strip.supply.label": "总供应量",
    "strip.ticker.label": "代号",
    "strip.contract.label": "合约地址",
    "strip.status.label": "状态",
    "strip.status.value": "准备发射",

    "about.title": "介绍",
    "about.desc": "金蟾寓意招财与守护。JINCHAN 把这份文化能量翻译成 BSC 上更全球化的 Meme 语言：视觉克制、社区张扬。",
    "about.c1.t": "文化基因",
    "about.c1.p": "保留神韵，不做“游客风”。",
    "about.c2.t": "Meme 原生",
    "about.c2.p": "强识别图形 + 短文案，适合传播与二创。",
    "about.c3.t": "BSC 速度",
    "about.c3.p": "低手续费、快交换、链上快乐（适度）。",

    "tok.title": "代币经济",
    "tok.desc": "足够简单，适合截图转发。最终数据可替换占位内容。",
    "tok.liq.label": "流动性",
    "tok.liq.hint": "锁定 / 销毁（占位）",
    "tok.com.label": "社区",
    "tok.com.hint": "空投 / 任务 / 奖励（占位）",
    "tok.team.label": "团队",
    "tok.team.hint": "线性解锁（占位）",
    "tok.fine": "请务必以 BscScan 上的合约为准，谨防仿盘。",

    "rm.title": "路线图",
    "rm.desc": "快交付、好玩、干净利落。",
    "rm.p1.t": "阶段 01",
    "rm.p1.pill": "定调",
    "rm.p1.i1": "品牌 + 官网 + 社交媒体",
    "rm.p1.i2": "表情包素材包（便于传播）",
    "rm.p1.i3": "BSC 上线准备",
    "rm.p2.t": "阶段 02",
    "rm.p2.pill": "发射",
    "rm.p2.i1": "PancakeSwap 上线",
    "rm.p2.i2": "流动性锁定证明",
    "rm.p2.i3": "社区活动与传播",
    "rm.p3.t": "阶段 03",
    "rm.p3.pill": "扩散",
    "rm.p3.i1": "内容创作者合作",
    "rm.p3.i2": "Meme 大赛",
    "rm.p3.i3": "上所（占位）",

    "com.title": "社区",
    "com.desc": "你看到这里，说明你来得很早。进来坐坐。",
    "com.x.t": "X（Twitter）",
    "com.x.p": "公告、梗图与更新",
    "com.tg.t": "Telegram",
    "com.tg.p": "聊天快，节奏更快",
    "com.ds.t": "Discord",
    "com.ds.p": "更有组织的社区基地",

    "footer.sub": "金蟾 — BSC Meme 币",
    "footer.copy": "© {year} JINCHAN。保留所有权利。",
    "footer.risk": "Meme 代币风险极高，请自行研究。",

    "toast.copied": "已复制",
    "toast.copyFailed": "复制失败"
  }
};

function setLanguage(lang) {
  const safe = (lang === "zh" || lang === "en") ? lang : "en";
  document.documentElement.lang = safe;

  const dict = I18N[safe];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key || !dict[key]) return;

    const text = dict[key].replace("{year}", String(new Date().getFullYear()));
    el.textContent = text;
  });

  document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === safe;
    btn.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("lang", safe);
}

function detectInitialLang() {
  const saved = localStorage.getItem("lang");
  if (saved === "zh" || saved === "en") return saved;
  const navLang = (navigator.language || "en").toLowerCase();
  return navLang.startsWith("zh") ? "zh" : "en";
}

setLanguage(detectInitialLang());

document.addEventListener("click", async (e) => {
  const langBtn = e.target.closest(".lang-switch [data-lang]");
  if (langBtn) {
    setLanguage(langBtn.getAttribute("data-lang"));
    return;
  }

  const btn = e.target.closest("[data-copy]");
  if (!btn) return;

  const text = btn.getAttribute("data-copy") || "";
  const currentLang = document.documentElement.lang === "zh" ? "zh" : "en";

  try {
    await navigator.clipboard.writeText(text);
    showToast(I18N[currentLang]["toast.copied"]);
  } catch {
    showToast(I18N[currentLang]["toast.copyFailed"]);
  }
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));

    // Simple mobile behavior: toggle inline block nav
    nav.style.display = expanded ? "none" : "flex";
    nav.style.flexDirection = "column";
    nav.style.gap = "8px";
    nav.style.position = "absolute";
    nav.style.right = "24px";
    nav.style.top = "64px";
    nav.style.padding = "12px";
    nav.style.borderRadius = "14px";
    nav.style.border = "1px solid rgba(255,255,255,.10)";
    nav.style.background = "rgba(7,7,10,.75)";
    nav.style.backdropFilter = "blur(12px)";
  });
}

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;

  const text = btn.getAttribute("data-copy") || "";
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied");
  } catch {
    showToast("Copy failed");
  }
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));

    // Simple mobile behavior: toggle inline block nav
    nav.style.display = expanded ? "none" : "flex";
    nav.style.flexDirection = "column";
    nav.style.gap = "8px";
    nav.style.position = "absolute";
    nav.style.right = "24px";
    nav.style.top = "64px";
    nav.style.padding = "12px";
    nav.style.borderRadius = "14px";
    nav.style.border = "1px solid rgba(255,255,255,.10)";
    nav.style.background = "rgba(7,7,10,.75)";
    nav.style.backdropFilter = "blur(12px)";
  });
}
