export const EXPERIENCE_START_DATE = new Date(2023, 10, 2);

export function calculateExperience(now = new Date()) {
  let totalMonths =
    (now.getFullYear() - EXPERIENCE_START_DATE.getFullYear()) * 12 +
    (now.getMonth() - EXPERIENCE_START_DATE.getMonth());

  if (now.getDate() < EXPERIENCE_START_DATE.getDate()) {
    totalMonths--;
  }

  totalMonths = Math.max(0, totalMonths);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return {
    totalMonths,
    decimal: (totalMonths / 12).toFixed(1),
    shortLabel: `${years} yr${years === 1 ? '' : 's'}${months ? ` ${months} mo${months === 1 ? '' : 's'}` : ''}`,
  };
}
