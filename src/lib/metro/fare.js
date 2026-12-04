// DMRC fare slabs in force since 25 Aug 2025 (unchanged through 2026).
// Fare depends on the shortest-route distance between entry and exit stations.

export const FARE_SLABS = [
  { upToKm: 2, normal: 11, sunday: 11 },
  { upToKm: 5, normal: 21, sunday: 11 },
  { upToKm: 12, normal: 32, sunday: 21 },
  { upToKm: 21, normal: 43, sunday: 32 },
  { upToKm: 32, normal: 54, sunday: 43 },
  { upToKm: Infinity, normal: 64, sunday: 54 },
];

/** ₹ amount with paise only when needed: 43 -> "43", 38.7 -> "38.70". */
export function rupees(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

export function dmrcTokenFare(km, sundayOrHoliday = false) {
  const slab = FARE_SLABS.find(s => km <= s.upToKm);
  return sundayOrHoliday ? slab.sunday : slab.normal;
}

/** Smart card / NCMC: 10% off always, a further 10% off in off-peak hours. */
export function smartCardFare(tokenFare, offPeak) {
  const pct = offPeak ? 0.2 : 0.1;
  return Math.round(tokenFare * (1 - pct) * 100) / 100;
}

/**
 * Fare for a journey made of legs. DMRC legs that follow each other without leaving the paid area
 * are charged as one trip. Airport Express, Noida Metro (Aqua) and Rapid Metro need separate tickets.
 */
export function journeyFare(legs, { sundayOrHoliday = false, offPeak = false } = {}) {
  const parts = [];
  let dmrcKm = 0;
  const flush = () => {
    if (dmrcKm > 0) {
      const token = dmrcTokenFare(dmrcKm, sundayOrHoliday);
      parts.push({ system: 'DMRC', label: 'Delhi Metro', km: Math.round(dmrcKm * 10) / 10, token, smartCard: smartCardFare(token, offPeak) });
    }
    dmrcKm = 0;
  };
  for (const leg of legs) {
    if (leg.type !== 'ride') continue;
    if (leg.system === 'DMRC') dmrcKm += leg.km;
    else {
      flush();
      const label = leg.system === 'DMRC-AE' ? 'Airport Express' : leg.system === 'NMRC' ? 'Noida Metro (Aqua Line)' : 'Rapid Metro Gurugram';
      parts.push({ system: leg.system, label, km: Math.round(leg.km * 10) / 10, token: null, smartCard: null });
    }
  }
  flush();
  const known = parts.filter(p => p.token != null);
  return {
    parts,
    token: known.reduce((a, p) => a + p.token, 0),
    smartCard: Math.round(known.reduce((a, p) => a + p.smartCard, 0) * 100) / 100,
    complete: known.length === parts.length,
    sundayOrHoliday,
    offPeak,
  };
}
