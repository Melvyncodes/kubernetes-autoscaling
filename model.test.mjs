import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { recommend } from "./model.mjs";
const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const { spec } = read("./autoscaler.json");
const count = (pods, load) => recommend(pods, load, spec).count;
test("scale up and round fractional demand upward", () => {
  assert.equal(count(4,90),6); assert.equal(count(3,85),5);
});
test("tolerance includes both endpoints", () => {
  for (const load of [54,60,66]) assert.equal(count(4,load),4);
  assert.equal(count(4,67),5);
});
test("floor, ceiling and invalid input", () => {
  assert.equal(count(6,0),2); assert.equal(count(8,200),8);
  assert.throws(() => count(0,90)); assert.throws(() => count(4,NaN));
});
test("policy targets a matching workload with CPU requests", () => {
  const d = read("./deployment.json");
  assert.equal(spec.scaleTargetRef.name,d.metadata.name);
  assert.equal(spec.scaleTargetRef.kind,d.kind);
  assert.deepEqual(d.spec.selector.matchLabels,d.spec.template.metadata.labels);
  assert.equal(d.spec.template.spec.containers[0].resources.requests.cpu,"100m");
});
