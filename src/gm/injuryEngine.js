export function checkInjury(match) {
  const risk = match.stipulation.injuryRisk;

  if (Math.random() < risk) {
    const injured =
      Math.random() < 0.5 ? match.a : match.b;

    return {
      wrestlerId: injured.id,
      weeksOut: Math.floor(1 + Math.random() * 3),
    };
  }

  return null;
}
