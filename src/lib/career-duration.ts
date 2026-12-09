export function completedExperienceYears(
  startDates: readonly string[],
  today = new Date(),
): number | undefined {
  const start = startDates.filter((date) => /^\d{4}-(0[1-9]|1[0-2])$/.test(date)).sort()[0];
  if (!start) return undefined;
  const [year, month] = start.split("-").map(Number);
  const months = (today.getUTCFullYear() - year) * 12 + today.getUTCMonth() + 1 - month;
  return months >= 0 ? Math.floor(months / 12) : undefined;
}
