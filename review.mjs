import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const snapshot = JSON.parse(readFileSync(new URL("./assets/fashion-results.json", import.meta.url), "utf8"));
const correctWaste = recalls => recalls.reduce((total, recall) => total + recall * 50, 0);
const results = {
  fashion: { correct: Math.round(snapshot.accuracy * snapshot.testCount), total: snapshot.testCount },
  waste: { frozenCorrect: correctWaste([0.88, 0.70]), fineTunedCorrect: correctWaste([0.86, 0.80]), total: 100 },
  matchPrediction: { modelCorrect: 36 + 63, majorityCorrect: 105, total: 200 }
};
assert.equal(results.fashion.correct, 6768);
assert.equal(results.waste.fineTunedCorrect - results.waste.frozenCorrect, 4);
assert.ok(results.matchPrediction.modelCorrect < results.matchPrediction.majorityCorrect);
console.log(JSON.stringify(results, null, 2));
