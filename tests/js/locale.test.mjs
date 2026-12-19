// node --test tests/js/locale.test.mjs — the studio's English / Simplified Chinese preference
import assert from "node:assert/strict";
import test from "node:test";

const values = new Map();
globalThis.localStorage = {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
};
Object.defineProperty(globalThis, "navigator", {
  configurable: true,
  value: { language: "zh-CN" },
});
globalThis.document = { documentElement: { lang: "", dataset: {} } };

const i18n = await import("../../web/src/lib/i18n.ts");

test("Chinese is the default for a Chinese browser", () => {
  assert.equal(i18n.getLocale(), "zh-CN");
});

test("persisted English wins and switching updates document language", () => {
  i18n.setLocale("en");
  assert.equal(i18n.getLocale(), "en");
  assert.equal(document.documentElement.lang, "en");
  assert.equal(i18n.t("tab.apps"), "Apps");
});

test("Simplified Chinese navigation labels are localised", () => {
  i18n.setLocale("zh-CN");
  assert.equal(i18n.t("tab.panel"), "面板");
  assert.equal(i18n.t("tab.apps"), "应用");
  assert.equal(i18n.t("tab.settings"), "设置");
  assert.equal(i18n.t("library.search"), "搜索应用");
});
