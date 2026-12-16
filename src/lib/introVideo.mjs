// The first-visit intro video. The decision "should this visitor see it?" lives here, in plain functions, so it can be tested; the same rule is
// also compiled into a tiny script for <head> (INTRO_BOOT_SCRIPT) that runs before the first paint.

// sessionStorage is per browser tab: a new tab or a new browser window has none, so the intro shows; a reload keeps it, so the intro does not.
export const INTRO_SEEN_KEY = "ormitech-intro-seen";
// Set on <html> before first paint while the intro is going to play. The page behind it is hidden meanwhile so it does not flash.
export const INTRO_ATTR = "data-intro";
// The intro belongs to the front door only. A visitor who lands deep in the site (a blog post from Google, a pricing link) is not delayed.
export const INTRO_PATHS = ["/", "/bn"];
// Search-engine crawlers, social link previews and speed-test tools never see the intro; they read the page itself.
export const CRAWLER_PATTERN = "bot|crawl|spider|slurp|lighthouse|pagespeed|gtmetrix|pingdom|facebookexternalhit|embedly|headless|prerender";

export function normalizePath(pathname) {
  const path = String(pathname || "/").replace(/\/+$/, "");
  return path === "" ? "/" : path;
}

export function isIntroPath(pathname) {
  return INTRO_PATHS.includes(normalizePath(pathname));
}

export function looksLikeCrawler(userAgent, webdriver) {
  return Boolean(webdriver) || new RegExp(CRAWLER_PATTERN, "i").test(String(userAgent || ""));
}

export function shouldShowIntro({ pathname, userAgent, webdriver = false, reducedMotion = false, saveData = false, seen = false }) {
  if (seen) return false;
  if (!isIntroPath(pathname)) return false;
  if (looksLikeCrawler(userAgent, webdriver)) return false;
  if (reducedMotion || saveData) return false;
  return true;
}

// Runs in <head> before the page paints. It only ever adds the data-intro attribute; if anything throws, the page simply shows as normal.
export const INTRO_BOOT_SCRIPT = `(function(){try{
var d=document.documentElement,p=location.pathname.replace(/\\/+$/,"")||"/";
if(${JSON.stringify(INTRO_PATHS)}.indexOf(p)<0)return;
if(sessionStorage.getItem(${JSON.stringify(INTRO_SEEN_KEY)}))return;
if(navigator.webdriver||new RegExp(${JSON.stringify(CRAWLER_PATTERN)},"i").test(navigator.userAgent||""))return;
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var c=navigator.connection;if(c&&c.saveData)return;
d.setAttribute(${JSON.stringify(INTRO_ATTR)},"1");
}catch(e){}})();`;
