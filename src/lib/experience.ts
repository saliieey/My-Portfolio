export interface ExperiencePeriod {
  start: string; // YYYY-MM-DD (UTC)
  end: string | null; // null means ongoing (Present)
}

export interface ExperienceMetrics {
  activeDays: number;
  years: number;
  label: string; // e.g. "3+ Years"
  lower: string; // e.g. "3+ years"
  short: string; // e.g. "3+ yrs"
}

// Verified career timeline matching WORK_EXPERIENCE in portfolioData.ts
export const EXPERIENCE_PERIODS: ExperiencePeriod[] = [
  { start: "2023-07-01", end: "2024-01-31" }, // Luminar Technolab Pvt Ltd
  { start: "2024-08-01", end: "2025-11-30" }, // NicorAI Intelligent System Pvt Ltd
  { start: "2025-12-01", end: "2026-07-31" }, // Maelstrom Global Pvt Ltd
  { start: "2026-08-01", end: null },         // Freelance Full-Stack Developer (Present)
];

const MS_PER_DAY = 86_400_000;
const DAYS_PER_MONTH = 365.25 / 12;

function toUtcMidnightMs(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function calculateExperience(now: Date = new Date()): ExperienceMetrics {
  const todayUtcMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

  const activeDays = EXPERIENCE_PERIODS.reduce((total, period) => {
    const startMs = toUtcMidnightMs(period.start);
    const endMs = period.end ? toUtcMidnightMs(period.end) : todayUtcMs;
    if (endMs < startMs) return total;
    return total + Math.floor((endMs - startMs) / MS_PER_DAY) + 1;
  }, 0);

  const totalMonths = activeDays / DAYS_PER_MONTH;
  // Steps cleanly every half-year (3 -> 3.5 -> 4 -> ...) with a 1-month rounding window
  const years = Math.max(0.5, Math.floor((totalMonths + 1) / 6) * 0.5);
  const formatted = Number.isInteger(years) ? String(years) : years.toFixed(1);

  return {
    activeDays,
    years,
    label: `${formatted}+ Years`,
    lower: `${formatted}+ years`,
    short: `${formatted}+ yrs`,
  };
}

// Static SSR-safe baseline matching current verified tenure (no runtime Date call during prerender)
export const DEFAULT_EXPERIENCE: ExperienceMetrics = {
  activeDays: 1095,
  years: 3,
  label: "3+ Years",
  lower: "3+ years",
  short: "3+ yrs",
};
