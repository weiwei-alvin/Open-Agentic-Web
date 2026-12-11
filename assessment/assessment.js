/**
 * RS-001 P0 case-decision assessment helpers.
 *
 * These pure helpers score a teacher's written decision on a research case.
 * They do not rank teachers and must not be used for certification,
 * employment, performance management, or a claim about overall teacher quality.
 */

export const ASSESSMENT_DIMENSIONS = Object.freeze([
  Object.freeze({ id: "evidenceUse", label: "Evidence use", weight: 20 }),
  Object.freeze({ id: "diagnosisQuality", label: "Diagnosis quality", weight: 20 }),
  Object.freeze({
    id: "theoryResearchLink",
    label: "Theory and research link",
    weight: 15,
  }),
  Object.freeze({
    id: "strategyAppropriateness",
    label: "Strategy appropriateness",
    weight: 20,
  }),
  Object.freeze({
    id: "verificationDesign",
    label: "Verification design",
    weight: 15,
  }),
  Object.freeze({
    id: "reflectionAdjustment",
    label: "Reflection and adjustment",
    weight: 10,
  }),
]);

const DIMENSION_IDS = new Set(ASSESSMENT_DIMENSIONS.map(({ id }) => id));
const SCORE_LABEL =
  "Research case-decision score — not a teacher rank, certification, or performance rating";
const PROGRESS_LABEL =
  "Research case-decision change — not a teacher rank, certification, or performance rating";

function round2(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function normalizedScore(level) {
  return round2(((level - 1) / 3) * 100);
}

export function validateDimensionLevels(levels) {
  if (!levels || typeof levels !== "object" || Array.isArray(levels)) {
    throw new TypeError("Dimension levels must be an object keyed by assessment dimension.");
  }

  for (const key of Object.keys(levels)) {
    if (!DIMENSION_IDS.has(key)) {
      throw new TypeError(`Unknown assessment dimension: ${key}`);
    }
  }

  const validated = {};
  for (const { id } of ASSESSMENT_DIMENSIONS) {
    const level = levels[id];
    if (!Number.isInteger(level) || level < 1 || level > 4) {
      throw new RangeError(`${id} must be an integer from 1 to 4.`);
    }
    validated[id] = level;
  }
  return Object.freeze(validated);
}

function dimensionScores(levels) {
  const validated = validateDimensionLevels(levels);
  return ASSESSMENT_DIMENSIONS.map((dimension) => {
    const level = validated[dimension.id];
    const normalized = normalizedScore(level);
    return {
      id: dimension.id,
      label: dimension.label,
      weight: dimension.weight,
      level,
      normalizedScore: normalized,
      weightedPoints: round2(((level - 1) / 3) * dimension.weight),
      shortfall: round2(100 - normalized),
    };
  });
}

function sortedShortfalls(scores) {
  return [...scores]
    .filter(({ shortfall }) => shortfall > 0)
    .sort((a, b) => {
      if (b.shortfall !== a.shortfall) return b.shortfall - a.shortfall;
      if (b.weight !== a.weight) return b.weight - a.weight;
      return ASSESSMENT_DIMENSIONS.findIndex(({ id }) => id === a.id) -
        ASSESSMENT_DIMENSIONS.findIndex(({ id }) => id === b.id);
    })
    .map(({ id, label, level, normalizedScore: normalized, shortfall }) => ({
      id,
      label,
      level,
      normalizedScore: normalized,
      shortfall,
      nextFocusReason:
        level <= 2
          ? "Foundational shortfall in this case decision; prioritise guided practice and evidence review."
          : "Near the top rubric level in this case decision; refine consistency and transfer.",
    }));
}

export function identifyShortfalls(levels, { limit = 2 } = {}) {
  if (!Number.isInteger(limit) || limit < 1 || limit > ASSESSMENT_DIMENSIONS.length) {
    throw new RangeError(
      `limit must be an integer from 1 to ${ASSESSMENT_DIMENSIONS.length}.`,
    );
  }
  return sortedShortfalls(dimensionScores(levels)).slice(0, limit);
}

export function scoreCaseDecision(levels) {
  const scores = dimensionScores(levels);
  const weakestLevel = Math.min(...scores.map(({ level }) => level));
  const shortfalls = sortedShortfalls(scores);

  return {
    kind: "case-decision-score",
    label: SCORE_LABEL,
    weightedScore: round2(
      scores.reduce(
        (sum, { level, weight }) => sum + ((level - 1) / 3) * weight,
        0,
      ),
    ),
    dimensionScores: scores,
    weakestDimensions: scores
      .filter(({ level }) => level === weakestLevel)
      .map(({ id, label, level, normalizedScore: normalized, shortfall }) => ({
        id,
        label,
        level,
        normalizedScore: normalized,
        shortfall,
      })),
    shortfalls,
    nextFocus: shortfalls.slice(0, 2),
  };
}

function exactWeightedScore(levels) {
  const validated = validateDimensionLevels(levels);
  return ASSESSMENT_DIMENSIONS.reduce(
    (sum, { id, weight }) => sum + ((validated[id] - 1) / 3) * weight,
    0,
  );
}

export function compareCaseDecisions({ baseline, revised, transfer } = {}) {
  if (!baseline || !revised || !transfer) {
    throw new TypeError(
      "compareCaseDecisions requires baseline, revised, and transfer dimension levels.",
    );
  }

  const baselineResult = scoreCaseDecision(baseline);
  const revisedResult = scoreCaseDecision(revised);
  const transferResult = scoreCaseDecision(transfer);

  const dimensionProgress = ASSESSMENT_DIMENSIONS.map((dimension, index) => {
    const baselineScore = baselineResult.dimensionScores[index];
    const revisedScore = revisedResult.dimensionScores[index];
    const transferScore = transferResult.dimensionScores[index];
    return {
      id: dimension.id,
      label: dimension.label,
      weight: dimension.weight,
      baselineLevel: baselineScore.level,
      revisedLevel: revisedScore.level,
      transferLevel: transferScore.level,
      baselineScore: baselineScore.normalizedScore,
      revisedScore: revisedScore.normalizedScore,
      transferScore: transferScore.normalizedScore,
      revisedGain: round2(((revisedScore.level - baselineScore.level) / 3) * 100),
      transferGain: round2(((transferScore.level - baselineScore.level) / 3) * 100),
      currentShortfall: transferScore.shortfall,
    };
  });

  return {
    kind: "case-decision-progress",
    label: PROGRESS_LABEL,
    scores: {
      baseline: baselineResult.weightedScore,
      revised: revisedResult.weightedScore,
      transfer: transferResult.weightedScore,
    },
    decisionQualityGain: round2(
      exactWeightedScore(revised) - exactWeightedScore(baseline),
    ),
    independentTransferGain: round2(
      exactWeightedScore(transfer) - exactWeightedScore(baseline),
    ),
    dimensionProgress,
    currentShortfalls: transferResult.shortfalls,
    nextFocus: transferResult.nextFocus,
  };
}
