import test from "node:test";
import assert from "node:assert/strict";
import { CHAT_TRACK_PATH, shouldBlockChatTracking } from "../chatTrackingGuard.mjs";

const url = `https://api.ormitechit.com${CHAT_TRACK_PATH}`;

test("blocks the widget analytics call without analytics consent", () => {
  assert.equal(shouldBlockChatTracking(url, { method: "POST" }, false), true);
  assert.equal(shouldBlockChatTracking(new URL(url), undefined, false), true);
  assert.equal(shouldBlockChatTracking({ url: `${url}/` }, undefined, false), true);
});

test("lets it through once analytics is allowed", () => {
  assert.equal(shouldBlockChatTracking(url, { method: "POST" }, true), false);
});

test("never blocks the chat itself or other requests", () => {
  assert.equal(shouldBlockChatTracking("https://api.ormitechit.com/api/v1/public/chat/config/wk_x", undefined, false), false);
  assert.equal(shouldBlockChatTracking("https://api.ormitechit.com/api/v1/public/chat/visitor/messages", undefined, false), false);
  assert.equal(shouldBlockChatTracking("/api/contact", undefined, false), false);
  assert.equal(shouldBlockChatTracking(undefined, undefined, false), false);
});
