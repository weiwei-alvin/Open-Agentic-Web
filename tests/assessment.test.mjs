import test from "node:test";
import assert from "node:assert/strict";

import {
  ASSESSMENT_DIMENSIONS,
  compareCaseDecisions,
  identifyShortfalls,
  scoreCaseDecision,
  validateDimensionLevels,
} from "../assessment/assessment.js";

const baseline = {
  evidenceUse: 2,
  diagnosisQuality: 2,
  theoryResearchLink: 1,
  strategyAppropriateness: 2,
  verificationDesign: 1,
  reflectionAdjustment: 2,
};

const revised = {
  evidenceUse: 3,
  diagnosisQuality: 3,
  theoryResearchLink: 3,
  strategyAppropriateness: 3,
  verificationDesign: 2,
  reflectionAdjustment: 3,
};

const transfer = {
  evidenceUse: 3,
  diagnosisQuality: 2,
  theoryResearchLink: 2,
  strategyAppropriateness: 3,
  verificationDesign: 2,
  reflectionAdjustment: 2,
};

test("rubric dimensions use the provisional RS-001 weights totalling 100", () => {
  assert.deepEqual(
    ASSESSMENT_DIMENSIONS.map(({ id, weight }) => [id, weight]),
    [
      ["evidenceUse", 20],
      ["diagnosisQuality", 20],
      ["theoryResearchLink", 15],
      ["strategyAppropriateness", 20],
      ["verificationDesign", 15],
      ["reflectionAdjustment", 10],
    ],
  );
  assert.equal(
    ASSESSMENT_DIMENSIONS.reduce((sum, dimension) => sum + dimension.weight, 0),
    100,
  );
});

test("scoreCaseDecision reports dimension scores, shortfalls, and next focus", () => {
  const result = scoreCaseDecision(baseline);

  assert.equal(result.kind, "case-decision-score");
  assert.match(result.label, /case-decision/i);
  assert.match(result.label, /not a teacher rank/i);
  assert.equal(result.weightedScore, 23.33);
  assert.deepEqual(
    result.dimensionScores.map(({ id, level, normalizedScore, weightedPoints, shortfall }) => [
      id,
      level,
      normalizedScore,
      weightedPoints,
      shortfall,
    ]),
    [
      ["evidenceUse", 2, 33.33, 6.67, 66.67],
      ["diagnosisQuality", 2, 33.33, 6.67, 66.67],
      ["theoryResearchLink", 1, 0, 0, 100],
      ["strategyAppropriateness", 2, 33.33, 6.67, 66.67],
      ["verificationDesign", 1, 0, 0, 100],
      ["reflectionAdjustment", 2, 33.33, 3.33, 66.67],
    ],
  );
  assert.deepEqual(
    result.weakestDimensions.map(({ id }) => id),
    ["theoryResearchLink", "verificationDesign"],
  );
  assert.deepEqual(
    result.nextFocus.map(({ id, shortfall }) => [id, shortfall]),
    [
      ["theoryResearchLink", 100],
      ["verificationDesign", 100],
    ],
  );
});

test("compareCaseDecisions calculates DQG, ITG, and dimension-level progress", () => {
  const result = compareCaseDecisions({ baseline, revised, transfer });

  assert.equal(result.kind, "case-decision-progress");
  assert.match(result.label, /research/i);
  assert.match(result.label, /not a teacher rank/i);
  assert.equal(result.decisionQualityGain, 38.33);
  assert.equal(result.independentTransferGain, 23.33);
  assert.deepEqual(result.scores, {
    baseline: 23.33,
    revised: 61.67,
    transfer: 46.67,
  });
  assert.deepEqual(
    result.dimensionProgress.map(
      ({ id, baselineLevel, revisedLevel, transferLevel, revisedGain, transferGain }) => [
        id,
        baselineLevel,
        revisedLevel,
        transferLevel,
        revisedGain,
        transferGain,
      ],
    ),
    [
      ["evidenceUse", 2, 3, 3, 33.33, 33.33],
      ["diagnosisQuality", 2, 3, 2, 33.33, 0],
      ["theoryResearchLink", 1, 3, 2, 66.67, 33.33],
      ["strategyAppropriateness", 2, 3, 3, 33.33, 33.33],
      ["verificationDesign", 1, 2, 2, 33.33, 33.33],
      ["reflectionAdjustment", 2, 3, 2, 33.33, 0],
    ],
  );
  assert.deepEqual(
    result.currentShortfalls.map(({ id }) => id),
    [
      "diagnosisQuality",
      "theoryResearchLink",
      "verificationDesign",
      "reflectionAdjustment",
      "evidenceUse",
      "strategyAppropriateness",
    ],
  );
  assert.deepEqual(
    result.nextFocus.map(({ id }) => id),
    ["diagnosisQuality", "theoryResearchLink"],
  );
});

test("identifyShortfalls can limit the number of focus dimensions", () => {
  assert.deepEqual(
    identifyShortfalls(revised, { limit: 1 }).map(({ id, level, shortfall }) => [
      id,
      level,
      shortfall,
    ]),
    [["verificationDesign", 2, 66.67]],
  );
});

test("validation rejects missing, unknown, fractional, and out-of-range levels", () => {
  assert.throws(
    () => validateDimensionLevels({ ...baseline, evidenceUse: undefined }),
    /evidenceUse.*integer from 1 to 4/i,
  );
  assert.throws(
    () => validateDimensionLevels({ ...baseline, teacherRank: 1 }),
    /unknown assessment dimension: teacherRank/i,
  );
  assert.throws(
    () => scoreCaseDecision({ ...baseline, diagnosisQuality: 2.5 }),
    /diagnosisQuality.*integer from 1 to 4/i,
  );
  assert.throws(
    () => scoreCaseDecision({ ...baseline, verificationDesign: 5 }),
    /verificationDesign.*integer from 1 to 4/i,
  );
  assert.throws(() => compareCaseDecisions({ baseline, revised }), /transfer/i);
  assert.throws(() => identifyShortfalls(baseline, { limit: 0 }), /limit/i);
});

test("outputs contain no ranking, certification, or performance fields", () => {
  const outputs = [
    scoreCaseDecision(baseline),
    compareCaseDecisions({ baseline, revised, transfer }),
    identifyShortfalls(baseline),
  ];
  const serialized = JSON.stringify(outputs);

  assert.doesNotMatch(serialized, /"(rank|ranking|percentile|certification|performanceRating)"/i);
  assert.match(serialized, /not a teacher rank/i);
});
