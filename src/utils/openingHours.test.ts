import { describe, it, expect } from 'vitest';
import { formatOpeningHours } from './openingHours';
import type { OpeningHours } from '@/types';

describe('formatOpeningHours', () => {
  it('returns empty array for null opening hours', () => {
    expect(formatOpeningHours(null)).toEqual([]);
  });

  it('returns empty array for undefined opening hours', () => {
    expect(formatOpeningHours(undefined)).toEqual([]);
  });

  it('returns empty array for empty opening hours object', () => {
    expect(formatOpeningHours({})).toEqual([]);
  });

  it('formats single day opening hours', () => {
    const openingHours: OpeningHours = {
      monday: { open: '10:00', close: '22:00' },
    };

    const result = formatOpeningHours(openingHours);
    expect(result).toEqual([{ day: 'Monday', hours: '10:00 - 22:00' }]);
  });

  it('formats multiple days opening hours', () => {
    const openingHours: OpeningHours = {
      monday: { open: '10:00', close: '22:00' },
      tuesday: { open: '10:00', close: '22:00' },
      friday: { open: '10:00', close: '23:00' },
    };

    const result = formatOpeningHours(openingHours);
    expect(result).toEqual([
      { day: 'Monday', hours: '10:00 - 22:00' },
      { day: 'Tuesday', hours: '10:00 - 22:00' },
      { day: 'Friday', hours: '10:00 - 23:00' },
    ]);
  });

  it('handles closed days', () => {
    const openingHours: OpeningHours = {
      monday: { open: '10:00', close: '22:00' },
      tuesday: { closed: true },
      wednesday: { open: '10:00', close: '22:00' },
    };

    const result = formatOpeningHours(openingHours);
    expect(result).toEqual([
      { day: 'Monday', hours: '10:00 - 22:00' },
      { day: 'Tuesday', hours: 'Closed' },
      { day: 'Wednesday', hours: '10:00 - 22:00' },
    ]);
  });

  it('skips days without hours defined', () => {
    const openingHours: OpeningHours = {
      monday: { open: '10:00', close: '22:00' },
      // tuesday not defined
      wednesday: { open: '10:00', close: '22:00' },
    };

    const result = formatOpeningHours(openingHours);
    expect(result).toEqual([
      { day: 'Monday', hours: '10:00 - 22:00' },
      { day: 'Wednesday', hours: '10:00 - 22:00' },
    ]);
  });

  it('formats all days of the week', () => {
    const openingHours: OpeningHours = {
      monday: { open: '10:00', close: '22:00' },
      tuesday: { open: '10:00', close: '22:00' },
      wednesday: { open: '10:00', close: '22:00' },
      thursday: { open: '10:00', close: '22:00' },
      friday: { open: '10:00', close: '23:00' },
      saturday: { open: '11:00', close: '23:00' },
      sunday: { open: '11:00', close: '21:00' },
    };

    const result = formatOpeningHours(openingHours);
    expect(result).toHaveLength(7);
    expect(result[0]).toEqual({ day: 'Monday', hours: '10:00 - 22:00' });
    expect(result[6]).toEqual({ day: 'Sunday', hours: '11:00 - 21:00' });
  });

  it('maintains day order (Monday to Sunday)', () => {
    const openingHours: OpeningHours = {
      friday: { open: '10:00', close: '22:00' },
      monday: { open: '10:00', close: '22:00' },
      sunday: { open: '10:00', close: '22:00' },
    };

    const result = formatOpeningHours(openingHours);
    expect(result[0].day).toBe('Monday');
    expect(result[1].day).toBe('Friday');
    expect(result[2].day).toBe('Sunday');
  });

  it('handles different time formats correctly', () => {
    const openingHours: OpeningHours = {
      monday: { open: '09:30', close: '21:45' },
    };

    const result = formatOpeningHours(openingHours);
    expect(result[0].hours).toBe('09:30 - 21:45');
  });
});
