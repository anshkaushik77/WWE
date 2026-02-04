export function aiDecideBid({
  gm,
  wrestler,
  currentHighest,
  timeLeft,
  aiBudget,
}) {
  // aggression curve increases as time runs out
  let aggression = 1;

  if (gm.id === "paul-heyman") aggression = 1.35;
  if (gm.id === "triple-h") aggression = 1.25;
  if (gm.id === "stephanie") aggression = 1.3;
  if (gm.id === "adam-pearce") aggression = 1.15;
  if (gm.id === "nick-aldis") aggression = 1.2;

  // desperation boost near end
  if (timeLeft <= 3) aggression += 0.25;

  const maxBid = Math.min(
    wrestler.cost * aggression,
    aiBudget
  );

  const increment = 10000 + Math.floor(Math.random() * 15000);
  const nextBid = currentHighest + increment;

  if (nextBid <= maxBid) {
    return nextBid;
  }

  return null; // AI backs out
}
