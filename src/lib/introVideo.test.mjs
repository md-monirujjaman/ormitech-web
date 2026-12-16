import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { INTRO_ATTR, INTRO_BOOT_SCRIPT, INTRO_SEEN_KEY, isIntroPath, looksLikeCrawler, shouldShowIntro } from "./introVideo.mjs";

const CHROME = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const base = { pathname: "/", userAgent: CHROME };

test("the intro shows on a first visit to the home page", () => {
  assert.equal(shouldShowIntro(base), true);
  assert.equal(shouldShowIntro({ ...base, pathname: "/bn/" }), true);
});

test("it does not show again in the same tab (reload)", () => {
  assert.equal(shouldShowIntro({ ...base, seen: true }), false);
});

test("it only belongs to the home page", () => {
  for (const pathname of ["/pricing", "/blog/some-post", "/p/shop", "/privacy"]) assert.equal(isIntroPath(pathname), false);
  assert.equal(shouldShowIntro({ ...base, pathname: "/pricing" }), false);
});

test("crawlers, audit tools and automation never see it", () => {
  for (const ua of [
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 (compatible; bingbot/2.0)",
    "Mozilla/5.0 (Linux; Android 11; moto g power) Chrome/109 Mobile Safari/537.36 Chrome-Lighthouse",
    "facebookexternalhit/1.1",
    "Mozilla/5.0 HeadlessChrome/126.0"
  ]) {
    assert.equal(looksLikeCrawler(ua, false), true, ua);
    assert.equal(shouldShowIntro({ ...base, userAgent: ua }), false, ua);
  }
  assert.equal(shouldShowIntro({ ...base, webdriver: true }), false);
  assert.equal(looksLikeCrawler(CHROME, false), false);
});

test("reduced motion and data saving skip it", () => {
  assert.equal(shouldShowIntro({ ...base, reducedMotion: true }), false);
  assert.equal(shouldShowIntro({ ...base, saveData: true }), false);
});

// The head script must make the same decision as shouldShowIntro.
function runBoot({ pathname = "/", userAgent = CHROME, seen = false, webdriver = false, reduced = false, saveData = false } = {}) {
  const attrs = {};
  const sandbox = {
    document: { documentElement: { setAttribute: (k, v) => (attrs[k] = v) } },
    location: { pathname },
    sessionStorage: { getItem: key => (seen && key === INTRO_SEEN_KEY ? "1" : null) },
    navigator: { userAgent, webdriver, connection: { saveData } },
    window: { matchMedia: () => ({ matches: reduced }) },
    matchMedia: () => ({ matches: reduced })
  };
  sandbox.window.matchMedia = sandbox.matchMedia;
  vm.runInNewContext(INTRO_BOOT_SCRIPT, sandbox);
  return attrs[INTRO_ATTR] === "1";
}

test("the head script marks the page only when the intro will play", () => {
  assert.equal(runBoot(), true);
  assert.equal(runBoot({ pathname: "/bn/" }), true);
  assert.equal(runBoot({ seen: true }), false);
  assert.equal(runBoot({ pathname: "/pricing" }), false);
  assert.equal(runBoot({ userAgent: "Googlebot/2.1" }), false);
  assert.equal(runBoot({ webdriver: true }), false);
  assert.equal(runBoot({ reduced: true }), false);
  assert.equal(runBoot({ saveData: true }), false);
});

test("the head script never throws, even if storage is blocked", () => {
  const sandbox = {
    document: { documentElement: { setAttribute() {} } },
    location: { pathname: "/" },
    get sessionStorage() {
      throw new Error("blocked");
    },
    navigator: { userAgent: CHROME },
    window: {}
  };
  assert.doesNotThrow(() => vm.runInNewContext(INTRO_BOOT_SCRIPT, sandbox));
});
