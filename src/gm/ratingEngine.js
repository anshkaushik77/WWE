/**
 * CORE RATING PHILOSOPHY
 * - Star power matters most
 * - Main Event carries the show
 * - Stipulations amplify, not replace talent
 * - Fatigue + injuries are real punishments
 * - Consistency > randomness
 */

/* ---------- MATCH RATING ---------- */
export function calculateMatchRating(match) {
  const { a, b, stipulation } = match;

  /* BASE STAR POWER */
  const starPower =
    (a.star * 0.55) +
    (b.star * 0.55);

  /* STIPULATION IMPACT */
  const stipulationBoost =
    starPower * (stipulation.ratingBonus - 1);

  /* FATIGUE PENALTY */
  const fatiguePenalty =
    (a.fatigue + b.fatigue) * 0.15;

  /* INJURY PENALTY */
  const injuryPenalty =
    (a.injury ? 1.2 : 0) +
    (b.injury ? 1.2 : 0);

  /* FINAL MATCH SCORE */
  const rawRating =
    starPower +
    stipulationBoost -
    fatiguePenalty -
    injuryPenalty;

  /* HARD FLOOR & CEILING */
  return Math.max(1, Math.min(rawRating, 10));
}

/* ---------- SHOW RATING ---------- */
export function calculateShowRating(show) {
  const opener = calculateMatchRating(show.opener);
  const mid = calculateMatchRating(show.mid);
  const main = calculateMatchRating(show.main);

  /* STRUCTURE WEIGHTS */
  const weightedRating =
    opener * 0.25 +
    mid * 0.30 +
    main * 0.45;

  /* SHOW FLOW BONUS */
  const flowBonus =
    opener >= 5 && mid >= 6 && main >= 7
      ? 0.5
      : 0;

  /* MAIN EVENT EXPECTATION */
  const mainEventPenalty =
    main < 6 ? 0.75 : 0;

  const finalRating =
    weightedRating +
    flowBonus -
    mainEventPenalty;

  return Math.max(1, Math.min(finalRating, 10));
}
