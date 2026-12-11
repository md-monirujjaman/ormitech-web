import assert from "node:assert/strict";
import test from "node:test";
import { dataDeletionDocument, privacyDocument, termsDocument } from "./legalPolicies.js";

const text = doc =>
  doc.sections
    .flatMap(section => section.blocks.flatMap(block => block.p ?? block.ul ?? block.ol ?? (block.note ? [block.note] : [])))
    .join("\n");

test("the terms are governed by Bangladesh law and courts, with nothing left to fill in", () => {
  const terms = text(termsDocument);
  assert.match(terms, /governed by the laws of Bangladesh/);
  assert.match(terms, /courts of Bangladesh/);
  assert.doesNotMatch(terms, /governing law and the courts/);
});

test("deleting a workspace is described as a 30-day grace period that can be cancelled, then permanent", () => {
  for (const doc of [privacyDocument, dataDeletionDocument]) {
    const body = text(doc);
    assert.match(body, /30[- ]day/, doc.title);
    assert.match(body, /cancel/i, doc.title);
    assert.match(body, /permanently delete/i, doc.title);
    assert.doesNotMatch(body, /(locks it|signs everyone out)[^.]*does not erase/i, `${doc.title} still says deletion keeps the data`);
    assert.doesNotMatch(body, /administrator can restore/i, doc.title);
  }
});

test("retained records and backups are stated honestly, with the unverified facts left for the owner", () => {
  const body = text(privacyDocument);
  assert.match(body, /Billing and financial records/);
  assert.match(body, /backups/i);
  assert.match(body, /\[\[Owner required: backup retention period\]\]/);
  assert.doesNotMatch(body, /backups? (are|is) (deleted|erased|purged) (immediately|within \d+)/i);
});

test("the public name is OrmiTech IT", () => {
  assert.match(text(privacyDocument), /OrmiTech IT/);
  assert.match(text(termsDocument), /OrmiTech IT/);
});

test("deletion does not claim user accounts are permanently deleted", () => {
  for (const doc of [privacyDocument, dataDeletionDocument]) {
    const body = text(doc);
    assert.doesNotMatch(body, /sign-in accounts/i, doc.title);
    assert.match(body, /closed and anonymised/i, doc.title);
  }
});
