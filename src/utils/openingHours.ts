import type { OpeningHours } from '@/types';

const DAYS_OF_WEEK = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

const DAY_LABELS: Record<string, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export interface FormattedOpeningHours {
  day: string;
  hours: string;
}

/**
 * Format opening hours into a displayable array
 * @param openingHours - Restaurant opening hours object
 * @returns Array of formatted day-hour pairs, or empty array if no opening hours
 */
export function formatOpeningHours(
  openingHours: OpeningHours | undefined | null
): FormattedOpeningHours[] {
  if (!openingHours) return [];

  return DAYS_OF_WEEK.map(day => {
    const hours = openingHours[day];
    if (!hours) return null;

    if (hours.closed) {
      return { day: DAY_LABELS[day], hours: 'Closed' };
    }

    if (!hours.open || !hours.close) {
      return null;
    }

    return {
      day: DAY_LABELS[day],
      hours: `${hours.open} - ${hours.close}`,
    };
  }).filter((item): item is FormattedOpeningHours => item !== null);
}
