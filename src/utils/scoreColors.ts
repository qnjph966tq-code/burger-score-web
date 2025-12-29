const SCORE_COLORS = {
  DEFAULT: '#ecf0f1', // Default gray
  PALE_RED: '#fee2e2', // 1-2 range
  PALE_ORANGE: '#fed7aa', // 2-3 range
  PALE_YELLOW: '#fef3c7', // 3-4 range
  PALE_GREEN: '#d1fae5', // 4-5 range
} as const;

/**
 * Get background color based on score value
 * @param score - Score value (number or string)
 * @returns Background color hex code
 */
export function getScoreBackgroundColor(score: number | string): string {
  const scoreNum = typeof score === 'number' ? score : parseFloat(score);

  if (isNaN(scoreNum)) {
    return SCORE_COLORS.DEFAULT;
  }

  if (scoreNum >= 1 && scoreNum < 2) {
    return SCORE_COLORS.PALE_RED;
  } else if (scoreNum >= 2 && scoreNum < 3) {
    return SCORE_COLORS.PALE_ORANGE;
  } else if (scoreNum >= 3 && scoreNum < 4) {
    return SCORE_COLORS.PALE_YELLOW;
  } else if (scoreNum >= 4 && scoreNum <= 5) {
    return SCORE_COLORS.PALE_GREEN;
  }

  return SCORE_COLORS.DEFAULT;
}
