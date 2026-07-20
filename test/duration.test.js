import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDuration } from "../src/duration.js";

test("parses single units", () => {
  assert.equal(parseDuration("45s"), 45_000);
  assert.equal(parseDuration("10m"), 600_000);
  assert.equal(parseDuration("2h"), 7_200_000);
});

test("parses combined units", () => {
  assert.equal(parseDuration("1h30m"), 5_400_000);
  assert.equal(parseDuration("1h30m15s"), 5_415_000);
});

test("parses standalone decimals", () => {
  assert.equal(parseDuration("1.5h"), 5_400_000);
  assert.equal(parseDuration("0.5m"), 30_000);
  assert.equal(parseDuration("2.5s"), 2_500);
});

test("parses combined decimals", () => {
  assert.equal(parseDuration("1.5h30m"), 7_200_000);
  assert.equal(parseDuration("1h1.5m"), 3_690_000);
  assert.equal(parseDuration("1.5h0.5m"), 5_430_000);
});

test("rejects bad input", () => {
  assert.throws(() => parseDuration(""), TypeError);
  assert.throws(() => parseDuration("nope"), RangeError);
  assert.throws(() => parseDuration("5x"), RangeError);
});
