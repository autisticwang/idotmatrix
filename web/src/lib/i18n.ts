export type Locale = "en" | "zh-CN";

const KEY = "deskdot.locale";

const DICT = {
  en: {
    "tab.panel": "Panel",
    "tab.apps": "Apps",
    "tab.presets": "Presets",
    "tab.settings": "Settings",
    "library.search": "Search apps",
    "library.all": "All",
    "library.favourites": "★ Favourites",
    "library.apps": "Apps",
    "library.nowShowing": "Now showing",
    "library.live": "Live",
    "library.show": "Show on the panel now",
    "settings.language": "Language",
    "settings.languageHint": "Switch the studio interface between English and Simplified Chinese.",
    "quick.controls": "Quick controls",
    "quick.brightness": "Panel brightness",
    "quick.power": "Panel power",
    "quick.find": "Find",
    "quick.message": "Message",
    "quick.settings": "Settings",
    "quick.appIcon": "App icon",
    "connection.details": "Connection details",
    "connection.off": "Panel off",
    "category.time": "Time",
    "category.data": "Live data",
    "category.media": "Media",
    "category.creative": "Create",
    "category.ambient": "Ambient",
    "category.productivity": "Focus & agents",
    "category.pets": "Pets & characters",
    "category.games": "Games",
    "category.casino": "Casino",
    "category.device": "Panel",
  },
  "zh-CN": {
    "tab.panel": "面板",
    "tab.apps": "应用",
    "tab.presets": "预设",
    "tab.settings": "设置",
    "library.search": "搜索应用",
    "library.all": "全部",
    "library.favourites": "★ 收藏",
    "library.apps": "应用",
    "library.nowShowing": "正在显示",
    "library.live": "运行中",
    "library.show": "立即显示在面板上",
    "settings.language": "语言",
    "settings.languageHint": "切换工作台界面：English 或简体中文。",
    "quick.controls": "快捷控制",
    "quick.brightness": "面板亮度",
    "quick.power": "面板电源",
    "quick.find": "查找",
    "quick.message": "消息",
    "quick.settings": "设置",
    "quick.appIcon": "应用图标",
    "connection.details": "连接详情",
    "connection.off": "面板已关闭",
    "category.time": "时间",
    "category.data": "实时数据",
    "category.media": "媒体",
    "category.creative": "创作",
    "category.ambient": "氛围",
    "category.productivity": "专注与代理",
    "category.pets": "宠物与角色",
    "category.games": "游戏",
    "category.casino": "赌场",
    "category.device": "面板",
  },
} as const;

export type I18nKey = keyof (typeof DICT)["en"];

export function getLocale(): Locale {
  const stored = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;
  if (stored === "zh-CN" || stored === "en") return stored;
  const language = typeof navigator !== "undefined" ? navigator.language : "en";
  return language.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
}

export function setLocale(locale: Locale) {
  localStorage.setItem(KEY, locale);
  document.documentElement.lang = locale;
  document.documentElement.dataset.locale = locale;
}

export function t(key: I18nKey): string {
  const locale = getLocale();
  return DICT[locale][key] ?? DICT.en[key];
}
