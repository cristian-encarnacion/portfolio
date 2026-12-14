const MONTH_INDEX: Record<string, number> = {
  ene: 0,
  feb: 1,
  mar: 2,
  abr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  ago: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dic: 11,
};

export function parsePeriodStart(period: string): number {
  const match = period.match(/([A-Za-zÁÉÍÓÚáéíóúñÑ]+)\.?\s+(\d{4})/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  const monthKey = match[1].slice(0, 3).toLowerCase();
  const month = MONTH_INDEX[monthKey] ?? 0;
  const year = Number(match[2]);
  return year * 12 + month;
}

export function isCurrentPeriod(period: string): boolean {
  return period.includes('Presente');
}

export function computeYearsOfExperience(periods: readonly string[], now = new Date()): number {
  if (periods.length === 0) return 0;
  const earliestStart = Math.min(...periods.map(parsePeriodStart));
  if (!Number.isFinite(earliestStart) || earliestStart === Number.MAX_SAFE_INTEGER) return 0;
  const nowMonths = now.getFullYear() * 12 + now.getMonth();
  return Math.max(0, Math.floor((nowMonths - earliestStart) / 12));
}
